import { NextRequest, NextResponse } from "next/server";
import { diagnose as mockDiagnose } from "@/lib/mock-diagnosis";

export const runtime = "nodejs";

/**
 * Реальный анализ поломки через Anthropic Claude API.
 *
 * Требует переменную окружения ANTHROPIC_API_KEY (см. .env.example).
 * Если ключ не задан — тихо откатываемся на детерминированную
 * заглушку из lib/mock-diagnosis.ts, чтобы сайт не ломался без ключа.
 *
 * Принимает JSON:
 *   { method: "photo", photoDataUrl: "data:image/...;base64,..." }
 *   { method: "voice" | "text", text: "..." }
 */

type Body = {
  method: "photo" | "voice" | "text";
  text?: string;
  photoDataUrl?: string;
};

const SYSTEM_PROMPT = `Ты — эксперт-диагност бытовых поломок (сантехника, электрика,
кондиционеры, бытовая техника, мебель) для сервиса вызова мастеров в Узбекистане.
По фото или описанию проблемы определи, что сломано, и дай практичную оценку.
Отвечай СТРОГО в виде JSON без пояснений и без markdown-обрамления, в формате:
{
  "confident": boolean,
  "title": string,      // краткое название проблемы, по-русски
  "estimatePrice": string, // ориентировочная цена в сумах, например "150 000 сум"
  "parts": string[],    // нужные детали/материалы, по-русски, 2-4 штуки
  "confidence": number  // 0-100, насколько ты уверен в диагнозе
}
Если по описанию невозможно точно определить поломку (слишком мало данных,
неясное фото, общий текст) — верни confident:false и confidence ниже 70,
остальные поля можно опустить. Никогда не выдумывай точную цену на глаз —
давай реалистичный разумный диапазон, округлённый до десятков тысяч сум.`;

export async function POST(req: NextRequest) {
  let body: Body;
  try {
    body = await req.json();
  } catch {
    return NextResponse.json({ error: "invalid_json" }, { status: 400 });
  }

  const apiKey = process.env.ANTHROPIC_API_KEY;

  // Нет ключа — работаем на детерминированной заглушке, чтобы UI не падал.
  if (!apiKey) {
    const seed = body.method === "photo" ? body.photoDataUrl ?? "" : body.text ?? "";
    return NextResponse.json({ ...mockDiagnose(seed), source: "mock" });
  }

  try {
    const userContent: any[] = [];

    if (body.method === "photo" && body.photoDataUrl) {
      const match = body.photoDataUrl.match(/^data:(image\/\w+);base64,(.+)$/);
      if (!match) {
        return NextResponse.json({ error: "invalid_photo" }, { status: 400 });
      }
      const [, mediaType, base64Data] = match;
      userContent.push({
        type: "image",
        source: { type: "base64", media_type: mediaType, data: base64Data },
      });
      userContent.push({
        type: "text",
        text: "Определи поломку по этому фото и верни JSON согласно формату из системного промпта.",
      });
    } else {
      const description = (body.text ?? "").trim();
      if (!description) {
        return NextResponse.json({ error: "empty_input" }, { status: 400 });
      }
      userContent.push({
        type: "text",
        text: `Описание проблемы от клиента: "${description}". Верни JSON согласно формату из системного промпта.`,
      });
    }

    const response = await fetch("https://api.anthropic.com/v1/messages", {
      method: "POST",
      headers: {
        "Content-Type": "application/json",
        "x-api-key": apiKey,
        "anthropic-version": "2023-06-01",
      },
      body: JSON.stringify({
        model: "claude-sonnet-4-6",
        max_tokens: 500,
        system: SYSTEM_PROMPT,
        messages: [{ role: "user", content: userContent }],
      }),
    });

    if (!response.ok) {
      const errText = await response.text();
      console.error("Anthropic API error:", response.status, errText);
      const seed = body.method === "photo" ? body.photoDataUrl ?? "" : body.text ?? "";
      return NextResponse.json({ ...mockDiagnose(seed), source: "mock_fallback" });
    }

    const data = await response.json();
    const textBlock = data.content?.find((b: any) => b.type === "text");
    const raw = (textBlock?.text ?? "").trim();
    const cleaned = raw.replace(/^```json\s*|```$/g, "").trim();

    let parsed;
    try {
      parsed = JSON.parse(cleaned);
    } catch {
      console.error("Failed to parse AI response as JSON:", raw);
      const seed = body.method === "photo" ? body.photoDataUrl ?? "" : body.text ?? "";
      return NextResponse.json({ ...mockDiagnose(seed), source: "mock_fallback" });
    }

    return NextResponse.json({
      confident: !!parsed.confident,
      title: parsed.title,
      estimatePrice: parsed.estimatePrice,
      parts: parsed.parts,
      confidence: typeof parsed.confidence === "number" ? parsed.confidence : 0,
      source: "ai",
    });
  } catch (err) {
    console.error("Diagnose route error:", err);
    const seed = body.method === "photo" ? body.photoDataUrl ?? "" : body.text ?? "";
    return NextResponse.json({ ...mockDiagnose(seed), source: "mock_fallback" });
  }
}
