"use client";

import { useState } from "react";
import { ChevronDown, HelpCircle } from "lucide-react";
import { useLanguage } from "@/lib/i18n";

type Item = { q: Record<"ru" | "uz" | "en", string>; a: Record<"ru" | "uz" | "en", string> };

const ITEMS: Item[] = [
  {
    q: {
      ru: "Как работает AI-диагностика?",
      uz: "AI-diagnostika qanday ishlaydi?",
      en: "How does the AI diagnosis work?",
    },
    a: {
      ru: "Сфотографируйте поломку, опишите её голосом или текстом — модель ИИ анализирует данные, определяет вероятную причину и называет примерную цену ремонта за секунды.",
      uz: "Nosozlikni suratga oling yoki ovoz/matn bilan tasvirlang — AI model ma'lumotlarni tahlil qiladi, sababini aniqlaydi va bir necha soniyada taxminiy narxni aytadi.",
      en: "Photograph the issue or describe it by voice or text — the AI model analyzes it, identifies the likely cause and gives an estimated repair price within seconds.",
    },
  },
  {
    q: {
      ru: "Сколько стоит вызов мастера?",
      uz: "Usta chaqirish qancha turadi?",
      en: "How much does calling a master cost?",
    },
    a: {
      ru: "Цена зависит от вида поломки и указывается заранее, до подтверждения заявки — никаких скрытых доплат после приезда мастера.",
      uz: "Narx nosozlik turiga bog'liq va ariza tasdiqlanishidan oldin ko'rsatiladi — usta kelganidan keyin yashirin to'lovlar yo'q.",
      en: "The price depends on the issue and is shown upfront, before you confirm the request — no hidden fees once the master arrives.",
    },
  },
  {
    q: {
      ru: "Мастера проверенные?",
      uz: "Ustalar tekshirilganmi?",
      en: "Are the masters verified?",
    },
    a: {
      ru: "Да, каждый мастер проходит проверку документов, портфолио и отзывов перед тем как попасть в каталог сервиса.",
      uz: "Ha, har bir usta xizmat katalogiga qo'shilishdan oldin hujjatlar, portfolio va sharhlar bo'yicha tekshiruvdan o'tadi.",
      en: "Yes, every master's documents, portfolio and reviews are verified before they're listed on the platform.",
    },
  },
  {
    q: {
      ru: "В каких городах работает сервис?",
      uz: "Xizmat qaysi shaharlarda ishlaydi?",
      en: "Which cities does the service cover?",
    },
    a: {
      ru: "Сейчас сервис доступен в 12 городах Узбекистана, список постоянно расширяется — начните с поиска мастера в своём городе.",
      uz: "Hozircha xizmat O'zbekistonning 12 ta shahrida mavjud, ro'yxat doimiy kengaymoqda — o'z shahringizdan ustani izlab ko'ring.",
      en: "The service currently covers 12 cities in Uzbekistan, with more being added — start by searching for a master in your city.",
    },
  },
  {
    q: {
      ru: "Есть ли гарантия на работы?",
      uz: "Ishlarga kafolat bormi?",
      en: "Is there a warranty on the work?",
    },
    a: {
      ru: "Да, на все виды работ действует гарантия — если проблема повторится, мастер вернётся и всё исправит бесплатно.",
      uz: "Ha, barcha ish turlariga kafolat beriladi — muammo qaytalansa, usta bepul qaytib kelib tuzatadi.",
      en: "Yes, every job comes with a warranty — if the issue comes back, the master returns and fixes it for free.",
    },
  },
  {
    q: {
      ru: "Как стать мастером на платформе?",
      uz: "Platformada usta bo'lish uchun nima qilish kerak?",
      en: "How do I become a master on the platform?",
    },
    a: {
      ru: "Нажмите «Войти», выберите роль «Мастер», подтвердите номер телефона и заполните короткую анкету со специализацией и опытом.",
      uz: "«Kirish» tugmasini bosing, «Usta» rolini tanlang, telefon raqamingizni tasdiqlang va mutaxassislik hamda tajriba haqida qisqa anketani to'ldiring.",
      en: "Tap “Sign in”, choose the “Master” role, confirm your phone number and fill in a short form about your specialty and experience.",
    },
  },
];

export function FAQ() {
  const { lang, t } = useLanguage();
  const [openIndex, setOpenIndex] = useState<number | null>(0);

  return (
    <section id="faq" className="scroll-mt-6">
      <div className="text-center max-w-2xl mx-auto mb-8">
        <span className="inline-flex items-center gap-1.5 text-xs font-semibold uppercase tracking-wide text-primary mb-2">
          <HelpCircle size={14} />
          {t("faq", "kicker")}
        </span>
        <h2 className="font-display font-semibold text-2xl md:text-3xl text-ink">{t("faq", "title")}</h2>
        <p className="mt-2 text-sm text-ink-faint">{t("faq", "subtitle")}</p>
      </div>

      <div className="max-w-3xl mx-auto rounded-card bg-surface border border-line divide-y divide-line overflow-hidden">
        {ITEMS.map((item, i) => {
          const isOpen = openIndex === i;
          return (
            <div key={item.q.ru}>
              <button
                onClick={() => setOpenIndex(isOpen ? null : i)}
                className="w-full flex items-center justify-between gap-4 px-5 md:px-7 py-5 text-left hover:bg-bg-soft/60 transition-colors"
              >
                <span className="font-semibold text-ink text-sm md:text-base">{item.q[lang]}</span>
                <ChevronDown
                  size={18}
                  className={`shrink-0 text-primary transition-transform duration-300 ${isOpen ? "rotate-180" : ""}`}
                />
              </button>
              <div
                className="grid transition-all duration-300 ease-out"
                style={{ gridTemplateRows: isOpen ? "1fr" : "0fr" }}
              >
                <div className="overflow-hidden">
                  <p className="px-5 md:px-7 pb-5 text-sm text-ink-soft leading-relaxed max-w-2xl">{item.a[lang]}</p>
                </div>
              </div>
            </div>
          );
        })}
      </div>
    </section>
  );
}
