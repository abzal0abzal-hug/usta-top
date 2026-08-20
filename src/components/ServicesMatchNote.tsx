"use client";

import { useLanguage } from "@/lib/i18n";

export function ServicesMatchNote() {
  const { t } = useLanguage();
  return (
    <div className="max-w-2xl mx-auto text-center px-2">
      <p className="text-base md:text-lg text-ink-soft leading-relaxed">
        {t("services", "matchNote")}
      </p>
    </div>
  );
}
