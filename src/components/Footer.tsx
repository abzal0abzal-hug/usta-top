"use client";

import { Phone, Mail, MapPin } from "lucide-react";
import { Logo } from "./Logo";
import { useLanguage } from "@/lib/i18n";

export function Footer() {
  const { t } = useLanguage();

  return (
    <footer id="contacts" className="scroll-mt-6 page-shell relative z-10 py-10 md:py-14">
      <div className="rounded-3xl bg-surface border border-line soft-shadow-lg px-6 md:px-10 py-8 md:py-10">
        <div className="grid md:grid-cols-3 gap-8 md:gap-10">
          <div>
            <Logo size="sm" />
            <p className="mt-3 text-sm text-ink-faint leading-relaxed max-w-xs">
              {t("footer", "tagline")}
            </p>
          </div>

          <div>
            <div className="font-semibold text-ink mb-3">{t("footer", "contacts")}</div>
            <div className="space-y-2.5 text-sm text-ink-soft">
              <a href="tel:+998712001234" className="flex items-center gap-2 hover:text-ink transition-colors">
                <Phone size={15} className="text-primary" /> +998 71 200 12 34
              </a>
              <a href="mailto:hello@ustatop.uz" className="flex items-center gap-2 hover:text-ink transition-colors">
                <Mail size={15} className="text-primary" /> hello@ustatop.uz
              </a>
              <div className="flex items-center gap-2">
                <MapPin size={15} className="text-primary" /> {t("footer", "city")}
              </div>
            </div>
          </div>

          <div>
            <div className="font-semibold text-ink mb-3">UstaTop</div>
            <ul className="space-y-2 text-sm text-ink-soft">
              <li>
                <a href="#about" className="hover:text-ink transition-colors">
                  {t("nav", "about")}
                </a>
              </li>
              <li>
                <a href="#services" className="hover:text-ink transition-colors">
                  {t("nav", "services")}
                </a>
              </li>
              <li>
                <a href="#how-it-works" className="hover:text-ink transition-colors">
                  {t("nav", "how")}
                </a>
              </li>
            </ul>
          </div>
        </div>

        <div className="mt-8 pt-6 border-t border-line text-xs text-ink-faint text-center">
          © {new Date().getFullYear()} UstaTop. {t("common", "rights")}
        </div>
      </div>
    </footer>
  );
}
