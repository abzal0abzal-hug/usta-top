"use client";

import Link from "next/link";
import { Star, Users, Clock, ShieldCheck, MessageSquareOff, ArrowRight } from "lucide-react";
import { useLanguage } from "@/lib/i18n";

export function ReviewsPreview() {
  const { t } = useLanguage();

  const STATS = [
    { icon: Star, value: "0", label: t("reviews", "noRatings") },
    { icon: Users, value: "0", label: t("reviews", "noReviews") },
    { icon: Clock, value: "—", label: t("reviews", "avgArrival") },
    { icon: ShieldCheck, value: t("common", "warranty"), label: t("reviews", "warrantyOnWork") },
  ];

  return (
    <section id="reviews" className="scroll-mt-6">
      <div className="flex items-end justify-between gap-4 mb-8">
        <div>
          <span className="inline-block text-xs font-semibold uppercase tracking-wide text-primary mb-2">
            {t("reviews", "kicker")}
          </span>
          <h2 className="font-display font-semibold text-2xl md:text-3xl text-ink">
            {t("reviews", "title")}
          </h2>
        </div>
        <Link
          href="/reviews"
          className="hidden sm:inline-flex items-center gap-1.5 text-sm font-semibold text-primary hover:text-primary-dark transition-colors shrink-0"
        >
          {t("common", "allReviews")}
          <ArrowRight size={15} />
        </Link>
      </div>

      <div className="rounded-3xl text-bg px-6 md:px-10 py-8 md:py-10 grid grid-cols-2 md:grid-cols-4 gap-6" style={{ background: "#721E1E" }}>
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
      </div>

      <div className="mt-8 rounded-3xl bg-surface border border-line soft-shadow p-8 md:p-12 flex flex-col items-center text-center gap-3">
        <div className="h-14 w-14 rounded-full bg-bg-soft flex items-center justify-center text-ink-faint">
          <MessageSquareOff size={24} />
        </div>
        <h3 className="font-display font-semibold text-lg text-ink">{t("reviews", "emptyTitle")}</h3>
        <p className="text-sm text-ink-faint max-w-md leading-relaxed">{t("reviews", "emptyDesc")}</p>
      </div>
    </section>
  );
}
