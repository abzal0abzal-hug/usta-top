"use client";

import { Wrench, Users2, MapPin, ShieldCheck } from "lucide-react";
import { useLanguage } from "@/lib/i18n";

export function AboutSection() {
  const { t } = useLanguage();

  return (
    <section
      id="about"
      className="scroll-mt-6 p-2 md:p-4 grid md:grid-cols-2 gap-10 md:gap-14 items-center"
    >
      <div className="order-2 md:order-1">
        <span className="inline-block text-xs font-semibold uppercase tracking-wide text-primary mb-3">
          {t("about", "label")}
        </span>
        <h2 className="font-display font-bold text-3xl md:text-4xl text-ink leading-tight mb-4">
          {t("about", "title")}
        </h2>
        <p className="text-ink-soft leading-relaxed mb-8 text-base md:text-lg">
          {t("about", "body")}
        </p>
        <div className="grid grid-cols-2 gap-5">
          <Stat icon={<Users2 size={18} />} value="500+" label={t("about", "statMasters")} />
          <Stat icon={<MapPin size={18} />} value="12" label={t("about", "statCities")} />
          <Stat icon={<Wrench size={18} />} value="9" label={t("about", "statCategories")} />
          <Stat icon={<ShieldCheck size={18} />} value="100%" label={t("about", "statWarranty")} />
        </div>
      </div>

      <div className="order-1 md:order-2 relative h-72 md:h-[28rem] rounded-2xl bg-gradient-to-br from-bg-soft to-primary/10 border border-line overflow-hidden flex items-center justify-center">
        <div
          className="absolute inset-0 opacity-20"
          style={{
            backgroundImage: "radial-gradient(currentColor 1.5px, transparent 1.5px)",
            backgroundSize: "18px 18px",
            color: "var(--color-primary)",
          }}
        />
        <div className="relative h-28 w-28 md:h-36 md:w-36 rounded-3xl bg-surface border-2 border-primary/30 shadow-xl flex items-center justify-center animate-float-slow">
          <Wrench size={52} className="text-primary" strokeWidth={1.5} />
        </div>
        <span className="absolute bottom-5 left-5 right-5 text-center text-sm font-medium text-ink-soft bg-surface/80 backdrop-blur rounded-xl px-3 py-2 border border-line">
          {t("about", "visualCaption")}
        </span>
      </div>
    </section>
  );
}

function Stat({ icon, value, label }: { icon: React.ReactNode; value: string; label: string }) {
  return (
    <div className="flex items-start gap-2.5">
      <span className="h-9 w-9 rounded-lg bg-bg-soft flex items-center justify-center text-primary shrink-0">
        {icon}
      </span>
      <div>
        <div className="font-display font-bold text-lg text-ink leading-none">{value}</div>
        <div className="text-xs text-ink-faint mt-1 leading-snug">{label}</div>
      </div>
    </div>
  );
}
