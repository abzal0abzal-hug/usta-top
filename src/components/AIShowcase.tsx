"use client";

import { Sparkles, ScanEye, Cpu, ShieldCheck } from "lucide-react";
import { useLanguage } from "@/lib/i18n";

export function AIShowcase() {
  const { t } = useLanguage();

  return (
    <section
      className="relative w-full overflow-hidden text-bg"
      style={{ background: "#721E1E" }}
    >
      <div className="absolute -top-16 -right-16 h-64 w-64 rounded-full bg-white/10 blur-3xl animate-float-slow" />
      <div className="absolute -bottom-20 -left-10 h-72 w-72 rounded-full bg-black/20 blur-3xl animate-float-slower" />
      <div
        className="absolute inset-0 opacity-10"
        style={{
          backgroundImage: "radial-gradient(currentColor 1.5px, transparent 1.5px)",
          backgroundSize: "22px 22px",
        }}
      />

      <div className="relative mx-auto max-w-3xl px-5 md:px-8 py-14 md:py-20 flex flex-col items-center text-center">
        <div className="max-w-2xl">
          <div className="inline-flex items-center gap-2 rounded-full bg-bg/10 border border-bg/20 px-4 py-1.5 text-xs font-semibold uppercase tracking-wide mb-4">
            <Sparkles size={14} className="text-white/90" />
            {t("aiShowcase", "badge")}
          </div>
          <h2 className="font-display font-bold text-2xl md:text-4xl leading-tight mb-3">
            {t("aiShowcase", "title")}
          </h2>
          <p className="text-bg/75 mx-auto max-w-lg leading-relaxed text-sm md:text-base">
            {t("aiShowcase", "body")}
          </p>
          <div className="mt-6 flex flex-wrap justify-center gap-4 text-xs font-medium">
            <span className="inline-flex items-center gap-1.5 text-bg/80">
              <ScanEye size={14} className="text-white/90" /> {t("aiShowcase", "vision")}
            </span>
            <span className="inline-flex items-center gap-1.5 text-bg/80">
              <Cpu size={14} className="text-white/90" /> {t("aiShowcase", "instant")}
            </span>
            <span className="inline-flex items-center gap-1.5 text-bg/80">
              <ShieldCheck size={14} className="text-white/90" /> {t("aiShowcase", "accuracy")}
            </span>
          </div>
        </div>

        <div className="relative mx-auto mt-10 h-40 w-40 md:h-48 md:w-48 shrink-0">
          <span className="absolute inset-0 rounded-full bg-white/20 animate-ping-soft" />
          <span className="absolute inset-3 rounded-full border border-bg/25 animate-blob-spin" />
          <span className="absolute inset-7 rounded-full border border-dashed border-bg/20" />
          <div className="absolute inset-10 rounded-full bg-bg/95 shadow-2xl flex items-center justify-center animate-pulse-glow">
            <Cpu size={40} strokeWidth={1.4} className="text-[#721E1E]" />
          </div>
        </div>
      </div>
    </section>
  );
}
