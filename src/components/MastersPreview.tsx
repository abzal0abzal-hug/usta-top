"use client";

import Link from "next/link";
import { Star, MapPin, BadgeCheck, ArrowRight } from "lucide-react";
import { MASTERS_PREVIEW } from "@/lib/mock-masters";
import { useLanguage, pickProfession } from "@/lib/i18n";

export function MastersPreview() {
  const { t, lang } = useLanguage();
  const masters = MASTERS_PREVIEW.slice(0, 3);

  return (
    <section id="masters" className="scroll-mt-6">
      <div className="flex items-end justify-between gap-4 mb-8">
        <div>
          <span className="inline-block text-xs font-semibold uppercase tracking-wide text-primary mb-2">
            {t("masters", "kicker")}
          </span>
          <h2 className="font-display font-semibold text-2xl md:text-3xl text-ink">
            {t("masters", "title")}
          </h2>
        </div>
        <Link
          href="/masters"
          className="hidden sm:inline-flex items-center gap-1.5 text-sm font-semibold text-primary hover:text-primary-dark transition-colors shrink-0"
        >
          {t("common", "viewAll")}
          <ArrowRight size={15} />
        </Link>
      </div>

      <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-4 md:gap-5">
        {masters.map((m, i) => (
          <div
            key={m.id}
            style={{ marginTop: i === 1 ? 10 : 0 }}
            className="rounded-card bg-surface border border-line p-5 md:p-6 flex flex-col gap-3 hover-lift soft-shadow hover:border-primary/40 transition-colors"
          >
            <div className="flex items-center gap-3">
              <span className="h-11 w-11 rounded-full bg-bg-soft flex items-center justify-center text-sm font-bold text-primary shrink-0">
                {m.name.slice(0, 1)}
              </span>
              <div className="min-w-0">
                <div className="flex items-center gap-1.5">
                  <span className="font-semibold text-ink truncate">{m.name}</span>
                  {m.verified && <BadgeCheck size={15} className="text-primary shrink-0" />}
                </div>
                <div className="text-xs text-ink-faint">{pickProfession(lang, m.profession)}</div>
              </div>
            </div>
            <div className="flex items-center justify-between text-xs text-ink-soft">
              <span className="inline-flex items-center gap-1">
                <Star size={13} className="text-primary" fill="currentColor" /> {m.rating}
              </span>
              <span className="inline-flex items-center gap-1">
                <MapPin size={13} className="text-primary" /> {m.distanceKm} {t("common", "km")}
              </span>
              <span className="font-semibold text-ink">{m.price}</span>
            </div>
          </div>
        ))}
      </div>

      <Link
        href="/masters"
        className="sm:hidden mt-5 flex items-center justify-center gap-1.5 rounded-full border border-line px-4 py-2.5 text-sm font-semibold text-primary"
      >
        {t("common", "viewAllMasters")}
        <ArrowRight size={15} />
      </Link>
    </section>
  );
}
