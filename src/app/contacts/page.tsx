"use client";

import { useState } from "react";
import { Phone, Mail, MapPin, Clock, Send, CheckCircle2, ExternalLink } from "lucide-react";
import { Header } from "@/components/Header";
import { Footer } from "@/components/Footer";
import { PageBreadcrumb } from "@/components/PageBreadcrumb";
import { HeroArt } from "@/components/BrandArt";
import { Reveal } from "@/components/Reveal";

// Координаты: ул. Саёхат, 2, Ташкент (рядом с метро Буюк Ипак Йули)
const OFFICE_LAT = 41.326795;
const OFFICE_LNG = 69.338783;
const YANDEX_MAPS_URL =
  "https://yandex.kz/maps/10335/tashkent/house/sayohat_ko_chasi_2/YkAYdQRoTk0EQFprfX9zd3tqYQ==/";

const HOURS = [
  { day: "Понедельник – Пятница", time: "08:00 – 22:00" },
  { day: "Суббота", time: "09:00 – 20:00" },
  { day: "Воскресенье", time: "10:00 – 18:00" },
];

export default function ContactsPage() {
  const [sent, setSent] = useState(false);
  const [name, setName] = useState("");
  const [message, setMessage] = useState("");

  return (
    <main className="page-shell">
      <Header />

      <div className="pb-16">
        <PageBreadcrumb title="Контакты" />

        {/* Hero */}
        <Reveal as="section" className="relative mt-4 rounded-card overflow-hidden border border-line h-56 md:h-72">
          <HeroArt icon={MapPin} topic="tashkent,uzbekistan" className="absolute inset-0 h-full w-full" />
          <div className="relative h-full flex flex-col justify-end p-6 md:p-10">
            <span className="inline-block w-fit text-xs font-semibold uppercase tracking-wide text-gold mb-2">
              Мы на связи
            </span>
            <h1 className="font-display font-bold text-3xl md:text-5xl text-bg leading-tight max-w-xl">
              Свяжитесь с нами
            </h1>
          </div>
        </Reveal>

        <section className="mt-10 grid lg:grid-cols-5 gap-8">
          {/* Left: info + map */}
          <Reveal as="div" delay={80} className="lg:col-span-2 space-y-5">
            <div className="rounded-card bg-surface border border-line p-6 space-y-4">
              <ContactRow icon={<Phone size={16} />} label="Телефон" value="+998 71 200 12 34" href="tel:+998712001234" />
              <ContactRow icon={<Mail size={16} />} label="Email" value="hello@ustatop.uz" href="mailto:hello@ustatop.uz" />
              <ContactRow
                icon={<MapPin size={16} />}
                label="Адрес"
                value="ул. Саёхат, 2, рядом с метро Буюк Ипак Йули"
              />
            </div>

            <div className="rounded-card bg-surface border border-line p-6">
              <div className="flex items-center gap-2 mb-3">
                <Clock size={16} className="text-primary" />
                <span className="font-semibold text-sm text-ink">Часы работы</span>
              </div>
              <div className="space-y-2">
                {HOURS.map((h) => (
                  <div key={h.day} className="flex items-center justify-between text-sm">
                    <span className="text-ink-soft">{h.day}</span>
                    <span className="text-ink font-medium">{h.time}</span>
                  </div>
                ))}
              </div>
            </div>

            <div className="rounded-card overflow-hidden border border-line">
              <iframe
                title="Карта — ул. Саёхат, 2, Ташкент"
                src={`https://yandex.ru/map-widget/v1/?ll=${OFFICE_LNG}%2C${OFFICE_LAT}&z=16&pt=${OFFICE_LNG},${OFFICE_LAT},pm2rdm`}
                width="100%"
                height="260"
                style={{ border: 0, display: "block" }}
                loading="lazy"
              />
              <a
                href={YANDEX_MAPS_URL}
                target="_blank"
                rel="noopener noreferrer"
                className="flex items-center justify-center gap-1.5 bg-surface py-2.5 text-xs font-medium text-primary hover:bg-bg-soft transition-colors border-t border-line"
              >
                Открыть на Яндекс.Картах
                <ExternalLink size={12} />
              </a>
            </div>
          </Reveal>

          {/* Right: form */}
          <Reveal as="div" delay={140} className="lg:col-span-3">
            <div className="rounded-card bg-surface border border-line p-6 md:p-8">
              <h2 className="font-display font-semibold text-xl text-ink mb-1">Напишите нам</h2>
              <p className="text-sm text-ink-faint mb-6">
                Ответим в течение рабочего дня. Для срочного вызова мастера лучше воспользоваться
                формой диагностики на главной странице.
              </p>

              {sent ? (
                <div className="flex flex-col items-center text-center gap-3 py-10">
                  <CheckCircle2 size={40} className="text-primary" />
                  <div className="font-semibold text-ink">Сообщение отправлено</div>
                  <p className="text-sm text-ink-faint max-w-xs">
                    Спасибо, {name || "друг"}! Мы свяжемся с вами в ближайшее время.
                  </p>
                </div>
              ) : (
                <form
                  onSubmit={(e) => {
                    e.preventDefault();
                    setSent(true);
                  }}
                  className="space-y-4"
                >
                  <div>
                    <label className="block text-xs font-semibold text-ink-soft mb-1.5">Имя</label>
                    <input
                      type="text"
                      required
                      value={name}
                      onChange={(e) => setName(e.target.value)}
                      placeholder="Как к вам обращаться"
                      className="w-full rounded-xl border border-line bg-bg-soft px-4 py-3 text-sm text-ink outline-none placeholder:text-ink-faint focus:border-primary/60"
                    />
                  </div>
                  <div>
                    <label className="block text-xs font-semibold text-ink-soft mb-1.5">Телефон или email</label>
                    <input
                      type="text"
                      required
                      placeholder="+998 90 123 45 67"
                      className="w-full rounded-xl border border-line bg-bg-soft px-4 py-3 text-sm text-ink outline-none placeholder:text-ink-faint focus:border-primary/60"
                    />
                  </div>
                  <div>
                    <label className="block text-xs font-semibold text-ink-soft mb-1.5">Сообщение</label>
                    <textarea
                      required
                      rows={4}
                      value={message}
                      onChange={(e) => setMessage(e.target.value)}
                      placeholder="Расскажите, чем можем помочь"
                      className="w-full rounded-xl border border-line bg-bg-soft px-4 py-3 text-sm text-ink outline-none placeholder:text-ink-faint focus:border-primary/60 resize-none"
                    />
                  </div>
                  <button
                    type="submit"
                    className="inline-flex items-center gap-2 rounded-xl bg-accent text-bg text-sm font-semibold px-6 py-3 hover:bg-accent-dark transition-colors"
                  >
                    <Send size={15} />
                    Отправить
                  </button>
                </form>
              )}
            </div>
          </Reveal>
        </section>
      </div>

      <Footer />
    </main>
  );
}

function ContactRow({
  icon,
  label,
  value,
  href,
}: {
  icon: React.ReactNode;
  label: string;
  value: string;
  href?: string;
}) {
  const content = (
    <div className="flex items-center gap-3">
      <span className="h-10 w-10 rounded-xl bg-bg-soft flex items-center justify-center text-primary shrink-0">
        {icon}
      </span>
      <div>
        <div className="text-xs text-ink-faint">{label}</div>
        <div className="text-sm font-medium text-ink">{value}</div>
      </div>
    </div>
  );
  return href ? (
    <a href={href} className="block hover:opacity-80 transition-opacity">
      {content}
    </a>
  ) : (
    content
  );
}
