"use client";

import { Camera, Cpu, UserSearch, CheckCircle2, ArrowRight } from "lucide-react";
import { Reveal } from "./Reveal";
import { useLanguage } from "@/lib/i18n";

const STEPS = [
  { icon: Camera, titleKey: "step1Title" as const, descKey: "step1Desc" as const },
  { icon: Cpu, titleKey: "step2Title" as const, descKey: "step2Desc" as const },
  { icon: UserSearch, titleKey: "step3Title" as const, descKey: "step3Desc" as const },
  { icon: CheckCircle2, titleKey: "step4Title" as const, descKey: "step4Desc" as const },
];

export function HowItWorks() {
  const { t } = useLanguage();

  return (
    <section id="how-it-works" className="scroll-mt-6">
      <h2 className="font-display font-semibold text-2xl md:text-3xl text-ink mb-8">
        {t("howItWorks", "title")}
      </h2>
      <div className="grid sm:grid-cols-2 lg:grid-cols-4 gap-4 md:gap-5">
        {STEPS.map(({ icon: Icon, titleKey, descKey }, i) => (
          <Reveal
            key={titleKey}
            delay={i * 100}
            className="relative"
            style={{ marginTop: i % 2 === 1 ? 14 : 0 }}
          >
            <div className="group rounded-2xl bg-surface/70 border border-line/60 p-6 md:p-7 h-full hover-lift soft-shadow hover:border-primary/25 transition-all">
              <div className="flex items-center justify-between mb-5">
                <div className="h-12 w-12 rounded-xl bg-bg-soft flex items-center justify-center text-primary transition-transform duration-300 group-hover:scale-110 group-hover:-rotate-6">
                  <Icon size={22} />
                </div>
                <span className="h-8 w-8 rounded-full bg-primary text-bg text-xs font-bold flex items-center justify-center">
                  {i + 1}
                </span>
              </div>
              <div className="font-semibold text-ink text-base mb-1.5">{t("howItWorks", titleKey)}</div>
              <p className="text-sm text-ink-faint leading-relaxed">{t("howItWorks", descKey)}</p>
            </div>
            {i < STEPS.length - 1 && (
              <ArrowRight
                size={18}
                className="hidden lg:block absolute -right-3 top-1/2 -translate-y-1/2 text-primary/40 z-10"
              />
            )}
          </Reveal>
        ))}
      </div>
    </section>
  );
}
