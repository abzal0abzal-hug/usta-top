"use client";

import { useEffect, useRef, useState } from "react";
import { useRouter } from "next/navigation";
import {
  Camera,
  Mic,
  Square,
  Type,
  MapPin,
  Zap,
  ShieldCheck,
  Eye,
  BadgeCheck,
  RotateCcw,
  Sparkles,
  Droplet,
  Wrench,
  PlugZap,
  Fan,
} from "lucide-react";
import { diagnose, DiagnosisResult } from "@/lib/mock-diagnosis";
import { useAuth } from "@/lib/auth-context";
import { useLanguage } from "@/lib/i18n";

type Method = "photo" | "voice" | "text";

export function Hero() {
  const { user } = useAuth();
  const router = useRouter();
  const { t } = useLanguage();

  const goToMasterSearch = () => {
    if (user && user.role === "client") {
      router.push("/cabinet/client");
    } else {
      router.push("/auth");
    }
  };

  return (
    <section id="top" className="relative pt-8 pb-16 scroll-mt-6 overflow-visible">


      {/* Centered copy */}
      <div className="relative max-w-2xl mx-auto text-center animate-fade-up">
        <div className="inline-flex items-center gap-2 rounded-full bg-bg-soft border border-line px-4 py-1.5 text-sm font-semibold text-primary-dark mb-6">
          <Zap size={15} className="text-primary animate-pulse-glow" fill="currentColor" />
          {t("hero", "badge")}
        </div>

        <h1 className="font-display font-bold text-5xl sm:text-6xl md:text-7xl leading-[1.05] tracking-tight text-ink">
          {t("hero", "titleLine1")}
          <br />
          <span className="text-primary">{t("hero", "titleLine2")}</span>
        </h1>

        <p className="mt-6 text-lg text-ink-soft max-w-xl mx-auto leading-relaxed">
          {t("hero", "subtitle")}
        </p>

        <div className="mt-8 flex flex-wrap items-center justify-center gap-3">
          <button
            onClick={goToMasterSearch}
            className="inline-flex items-center gap-2 rounded-full bg-primary px-6 py-3.5 font-semibold text-bg hover:bg-primary-dark hover:scale-[1.03] active:scale-[0.98] transition-all duration-300"
          >
            <MapPin size={18} />
            {t("hero", "cta")}
          </button>
          <a
            href="#how-it-works"
            className="inline-flex items-center gap-2 rounded-full border border-line bg-surface px-6 py-3.5 font-semibold text-ink-soft hover:border-primary/40 hover:text-ink transition-colors"
          >
            {t("hero", "ctaSecondary")}
            <span aria-hidden>↓</span>
          </a>
        </div>

        <div className="mt-12 grid grid-cols-2 sm:grid-cols-4 gap-6 md:gap-8 justify-items-center text-center">
          <Feature icon={<Zap size={18} />} title={t("hero", "fast")} desc={t("hero", "fastDesc")} />
          <Feature icon={<ShieldCheck size={18} />} title={t("hero", "reliable")} desc={t("hero", "reliableDesc")} />
          <Feature icon={<Eye size={18} />} title={t("hero", "transparent")} desc={t("hero", "transparentDesc")} />
          <Feature icon={<BadgeCheck size={18} />} title={t("common", "warranty")} desc={t("hero", "warrantyDesc")} />
        </div>
      </div>

      {/* AI diagnosis tool — placed below the hero copy, like the reference site's engine preview */}
      <div className="relative mt-14 max-w-xl mx-auto animate-fade-up" style={{ animationDelay: "120ms" }}>
        <div className="flex items-center justify-center gap-1.5 mb-3 text-xs font-semibold uppercase tracking-wide text-primary">
          <Sparkles size={14} />
          {t("hero", "engineLabel")}
        </div>
        <DiagnosisCard onFindMaster={goToMasterSearch} />
      </div>
    </section>
  );
}

function Feature({
  icon,
  title,
  desc,
}: {
  icon: React.ReactNode;
  title: string;
  desc: string;
}) {
  return (
    <div className="group cursor-default flex flex-col items-center text-center">
      <div className="h-9 w-9 rounded-full bg-bg-soft border border-line flex items-center justify-center text-primary mb-2 transition-all duration-300 group-hover:bg-primary group-hover:text-bg group-hover:scale-110">
        {icon}
      </div>
      <div className="font-semibold text-sm text-ink">{title}</div>
      <div className="text-xs text-ink-faint leading-snug">{desc}</div>
    </div>
  );
}

const METHODS: { id: Method; label: string; icon: React.ComponentType<{ size?: number; className?: string }> }[] = [
  { id: "photo", label: "Фото", icon: Camera },
  { id: "voice", label: "Голосом", icon: Mic },
  { id: "text", label: "Текстом", icon: Type },
];

function DiagnosisCard({ onFindMaster }: { onFindMaster: () => void }) {
  const { t, lang } = useLanguage();
  const [method, setMethod] = useState<Method>("photo");

  const [photo, setPhoto] = useState<string | null>(null);
  const fileRef = useRef<HTMLInputElement>(null);

  const [text, setText] = useState("");

  const [voiceText, setVoiceText] = useState("");
  const [isRecording, setIsRecording] = useState(false);
  const [voiceSupported, setVoiceSupported] = useState(true);
  const recognitionRef = useRef<any>(null);

  const [result, setResult] = useState<DiagnosisResult | null>(null);
  const [analyzing, setAnalyzing] = useState(false);

  useEffect(() => {
    const SpeechRecognitionCtor =
      typeof window !== "undefined" &&
      ((window as any).SpeechRecognition || (window as any).webkitSpeechRecognition);
    if (!SpeechRecognitionCtor) {
      setVoiceSupported(false);
      return;
    }
    const recognition = new SpeechRecognitionCtor();
    recognition.lang = "ru-RU";
    recognition.continuous = true;
    recognition.interimResults = true;
    recognition.onresult = (event: any) => {
      let transcript = "";
      for (let i = 0; i < event.results.length; i++) {
        transcript += event.results[i][0].transcript;
      }
      setVoiceText(transcript);
    };
    recognition.onerror = () => setIsRecording(false);
    recognition.onend = () => setIsRecording(false);
    recognitionRef.current = recognition;
    return () => {
      try {
        recognition.stop();
      } catch {
        /* noop */
      }
    };
  }, []);

  const toggleRecording = () => {
    if (!recognitionRef.current) return;
    if (isRecording) {
      recognitionRef.current.stop();
      setIsRecording(false);
    } else {
      setVoiceText("");
      setResult(null);
      recognitionRef.current.start();
      setIsRecording(true);
    }
  };

  const hasInput = method === "photo" ? !!photo : method === "voice" ? voiceText.trim().length > 0 : text.trim().length > 0;

  const analyze = async () => {
    if (!hasInput) return;
    setAnalyzing(true);
    setResult(null);

    try {
      const payload =
        method === "photo"
          ? { method: "photo" as const, photoDataUrl: photo ?? "" }
          : { method, text: method === "voice" ? voiceText : text };

      const res = await fetch("/api/diagnose", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify(payload),
      });

      if (!res.ok) throw new Error("diagnose_failed");
      const data = (await res.json()) as DiagnosisResult;
      setResult(data);
    } catch {
      // Резервный вариант, если реальный AI-эндпоинт недоступен
      const seed = method === "photo" ? (photo ?? "") : method === "voice" ? voiceText : text;
      setResult(diagnose(seed));
    } finally {
      setAnalyzing(false);
    }
  };

  const reset = () => {
    setPhoto(null);
    setText("");
    setVoiceText("");
    setResult(null);
    if (fileRef.current) fileRef.current.value = "";
  };

  const switchMethod = (m: Method) => {
    setMethod(m);
    setResult(null);
    if (isRecording) {
      recognitionRef.current?.stop();
      setIsRecording(false);
    }
  };

  return (
    <div className="rounded-card bg-surface border border-line shadow-xl p-5 transition-shadow duration-300 hover:shadow-2xl">
      <div className="flex items-center gap-2 mb-3 text-primary/60 dark:text-primary/45">
        <Wrench size={15} />
        <Sparkles size={15} />
        <Droplet size={15} />
      </div>
      <div className="flex items-center gap-2 mb-1">
        <Sparkles size={16} className="text-primary" />
        <h2 className="font-display font-semibold text-base text-ink">{t("diagnosis", "title")}</h2>
      </div>
      <p className="text-xs text-ink-faint mb-4">{t("diagnosis", "subtitle")}</p>

      <div className="grid grid-cols-3 gap-2 mb-4">
        {METHODS.map(({ id, label, icon: Icon }) => (
          <button
            key={id}
            onClick={() => switchMethod(id)}
            className={`flex flex-col items-center gap-1.5 rounded-2xl border py-3 transition-all duration-300 hover:-translate-y-0.5 ${
              method === id
                ? "border-primary bg-primary/10 text-primary scale-[1.02]"
                : "border-line text-ink-soft hover:border-primary/40 hover:bg-bg-soft"
            }`}
          >
            <Icon size={18} />
            <span className="text-xs font-semibold">{t("diagnosis", id as any)}</span>
          </button>
        ))}
      </div>

      {method === "photo" && (
        <div>
          <input
            ref={fileRef}
            type="file"
            accept="image/*"
            capture="environment"
            className="hidden"
            onChange={(e) => {
              const file = e.target.files?.[0];
              if (!file) return;
              const reader = new FileReader();
              reader.onload = () => {
                setPhoto(reader.result as string);
                setResult(null);
              };
              reader.readAsDataURL(file);
            }}
          />
          {!photo ? (
            <button
              onClick={() => fileRef.current?.click()}
              className="w-full flex flex-col items-center justify-center gap-2 rounded-2xl border border-dashed border-line py-8 text-sm text-ink-soft hover:border-primary/50 hover:text-ink transition-colors"
            >
              <Camera size={22} />
              {t("diagnosis", "uploadPhoto")}
            </button>
          ) : (
            <div className="relative rounded-2xl overflow-hidden border border-line h-40">
              {/* eslint-disable-next-line @next/next/no-img-element */}
              <img src={photo} alt={t("diagnosis", "photoAlt")} className="w-full h-full object-cover" />
              <button
                onClick={reset}
                className="absolute top-2 right-2 h-8 w-8 rounded-full bg-ink/70 text-bg flex items-center justify-center"
                aria-label={t("diagnosis", "replacePhoto")}
              >
                <RotateCcw size={15} />
              </button>
            </div>
          )}
        </div>
      )}

      {method === "voice" && (
        <div>
          {!voiceSupported ? (
            <p className="text-sm text-ink-soft rounded-2xl border border-line bg-bg-soft p-4">
              {t("diagnosis", "voiceUnsupported")}
            </p>
          ) : (
            <div className="flex flex-col items-center gap-3 rounded-2xl border border-line bg-bg-soft p-5">
              <button
                onClick={toggleRecording}
                className={`h-14 w-14 rounded-full flex items-center justify-center transition-colors ${
                  isRecording ? "bg-primary text-bg animate-pulse" : "bg-primary text-bg"
                }`}
                aria-label={isRecording ? t("diagnosis", "stopRecording") : t("diagnosis", "startRecording")}
              >
                {isRecording ? <Square size={20} /> : <Mic size={22} />}
              </button>
              <span className="text-xs text-ink-faint">
                {isRecording ? t("diagnosis", "listening") : t("diagnosis", "tapToSpeak")}
              </span>
              {voiceText && (
                <p className="w-full text-sm text-ink bg-surface rounded-xl border border-line px-3 py-2">
                  {voiceText}
                </p>
              )}
            </div>
          )}
        </div>
      )}

      {method === "text" && (
        <textarea
          value={text}
          onChange={(e) => {
            setText(e.target.value);
            setResult(null);
          }}
          rows={4}
          placeholder={t("diagnosis", "textPlaceholder")}
          className="w-full rounded-2xl border border-line bg-bg-soft px-4 py-3 text-sm text-ink outline-none placeholder:text-ink-faint focus:border-primary/60 resize-none"
        />
      )}

      {!result && (
        <button
          onClick={analyze}
          disabled={!hasInput || analyzing}
          className="relative w-full mt-4 overflow-hidden rounded-xl bg-primary text-bg text-sm font-semibold py-3 hover:bg-primary-dark hover:scale-[1.01] active:scale-[0.99] transition-all duration-300 disabled:opacity-40 disabled:cursor-not-allowed disabled:hover:scale-100"
        >
          {analyzing && (
            <span className="absolute inset-0 bg-gradient-to-r from-transparent via-bg/25 to-transparent animate-shimmer" />
          )}
          <span className="relative inline-flex items-center gap-2">
            {analyzing && (
              <span className="h-3.5 w-3.5 rounded-full border-2 border-bg/40 border-t-bg animate-spin" />
            )}
            {analyzing ? t("diagnosis", "analyzing") : t("diagnosis", "analyze")}
          </span>
        </button>
      )}

      {result && (
        <div className="mt-4 space-y-3 animate-fade-up">
          {!result.confident ? (
            <div className="rounded-xl bg-bg-soft border border-line p-3 text-sm text-ink-soft">
              {t("diagnosis", "lowConfidence").replace("{pct}", String(result.confidence))}
            </div>
          ) : (
            <div className="rounded-xl bg-bg-soft border border-line p-3">
              <div className="text-sm font-bold text-ink">{t("diagnosis", "ready")}</div>
              <div className="flex items-center gap-2 text-xs text-ink-soft mt-1">
                <span className="h-1.5 w-1.5 rounded-full bg-accent" />
                {result.title}
              </div>
              <div className="text-xs text-ink-faint mt-0.5">{t("diagnosis", "estimatePrice")} {result.estimatePrice}</div>
              <ul className="text-xs text-ink-soft space-y-1 mt-2">
                {result.parts?.map((item) => (
                  <li key={item} className="flex items-center gap-1.5">
                    <span className="text-primary">✓</span> {item}
                  </li>
                ))}
              </ul>
            </div>
          )}
          <div className="flex gap-2">
            <button
              onClick={onFindMaster}
              className="flex-1 rounded-xl bg-primary text-bg text-sm font-semibold py-3"
            >
              {t("diagnosis", "findMaster")}
            </button>
            <button
              onClick={reset}
              aria-label={t("diagnosis", "reset")}
              className="h-10 w-10 shrink-0 rounded-xl border border-line flex items-center justify-center text-ink-soft hover:text-ink"
            >
              <RotateCcw size={16} />
            </button>
          </div>
        </div>
      )}
    </div>
  );
}

