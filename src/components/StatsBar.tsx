"use client";

import { Users, Smile, Clock, ShieldCheck } from "lucide-react";
import { useLanguage } from "@/lib/i18n";

export function StatsBar() {
  const { t } = useLanguage();

  const STATS = [
    { icon: Users, value: "500+", label: t("stats", "masters") },
    { icon: Smile, value: "10 000+", label: t("stats", "clients") },
    { icon: Clock, value: "30–60 мин", label: t("stats", "arrival") },
    { icon: ShieldCheck, value: t("common", "warranty"), label: t("stats", "warranty") },
  ];

  return (
    <section
      id="stats"
      className="scroll-mt-6 rounded-card bg-primary text-bg px-6 md:px-10 py-8 md:py-10 grid grid-cols-2 md:grid-cols-4 gap-6"
    >
      {STATS.map(({ icon: Icon, value, label }) => (
        <div key={label} className="flex items-center gap-3">
          <div className="h-11 w-11 rounded-xl bg-bg/15 flex items-center justify-center shrink-0">
            <Icon size={20} />
          </div>
          <div>
            <div className="font-display font-bold text-xl leading-none">{value}</div>
            <div className="text-xs text-bg/80 mt-1">{label}</div>
          </div>
        </div>
      ))}
    </section>
  );
}
