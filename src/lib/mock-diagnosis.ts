// Демо-заглушка распознавания проблемы. Результат детерминированный,
// при уверенности ниже 70% явно возвращает "не удалось определить".
// Готово к замене на реальный вызов vision-модели без изменения UI.

export type DiagnosisResult = {
  confident: boolean;
  title?: string;
  estimatePrice?: string;
  parts?: string[];
  confidence: number;
};

const SAMPLE_RESULTS: Omit<DiagnosisResult, "confidence" | "confident">[] = [
  { title: "Протечка в трубе", estimatePrice: "150 000 сум", parts: ["Уплотнитель", "Соединитель", "Фум-лента"] },
  { title: "Не работает розетка", estimatePrice: "80 000 сум", parts: ["Розетка", "Клеммы"] },
  { title: "Кондиционер не охлаждает", estimatePrice: "250 000 сум", parts: ["Фреон", "Фильтр"] },
];

export function diagnose(seed: string): DiagnosisResult {
  const hash = Array.from(seed).reduce((acc, ch) => acc + ch.charCodeAt(0), 0);
  const confidence = 40 + (hash % 61); // 40–100, deterministic
  if (confidence < 70) {
    return { confident: false, confidence };
  }
  const pick = SAMPLE_RESULTS[hash % SAMPLE_RESULTS.length];
  return { confident: true, confidence, ...pick };
}
