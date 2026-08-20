"use client";

import { useEffect, useState, useCallback } from "react";
import { useRouter } from "next/navigation";
import {
  Droplet,
  Zap,
  Wind,
  WashingMachine,
  Refrigerator,
  Tv,
  Sofa,
  MoreHorizontal,
  ChevronLeft,
  ChevronRight,
} from "lucide-react";
import { useAuth } from "@/lib/auth-context";
import { useLanguage } from "@/lib/i18n";

const SERVICES = [
  {
    id: "plumbing",
    icon: Droplet,
    labelKey: "plumbing" as const,
    descRu: "Краны, трубы, засоры, установка сантехники",
    descUz: "Kranlar, quvurlar, tiqilishlar, santexnika o'rnatish",
    descEn: "Taps, pipes, clogs, plumbing installation",
  },
  {
    id: "electrics",
    icon: Zap,
    labelKey: "electrics" as const,
    descRu: "Проводка, розетки, щитки, освещение",
    descUz: "Simlar, rozetkalar, qalqonlar, yoritish",
    descEn: "Wiring, outlets, panels, lighting",
  },
  {
    id: "hvac",
    icon: Wind,
    labelKey: "hvac" as const,
    descRu: "Установка, чистка и ремонт кондиционеров",
    descUz: "Konditsioner o'rnatish, tozalash va ta'mirlash",
    descEn: "AC install, cleaning and repair",
  },
  {
    id: "washer",
    icon: WashingMachine,
    labelKey: "washer" as const,
    descRu: "Ремонт и диагностика стиральных машин",
    descUz: "Kir yuvish mashinalarini ta'mirlash",
    descEn: "Washer repair and diagnosis",
  },
  {
    id: "fridge",
    icon: Refrigerator,
    labelKey: "fridge" as const,
    descRu: "Холодильники и морозильные камеры",
    descUz: "Muzlatgich va sovutgichlar",
    descEn: "Fridges and freezers",
  },
  {
    id: "electronics",
    icon: Tv,
    labelKey: "electronics" as const,
    descRu: "ТВ, техника и мелкая электроника",
    descUz: "TV, texnika va mayda elektronika",
    descEn: "TVs, appliances and gadgets",
  },
  {
    id: "furniture",
    icon: Sofa,
    labelKey: "furniture" as const,
    descRu: "Сборка, ремонт и подгонка мебели",
    descUz: "Mebel yig'ish va ta'mirlash",
    descEn: "Furniture assembly and repair",
  },
  {
    id: "other",
    icon: MoreHorizontal,
    labelKey: "other" as const,
    descRu: "Любая другая бытовая поломка",
    descUz: "Boshqa uy-ro'zg'or nosozliklari",
    descEn: "Any other household issue",
  },
] as const;

export function ServicesGrid() {
  const router = useRouter();
  const { user } = useAuth();
  const { t, lang } = useLanguage();
  const [index, setIndex] = useState(0);
  const [fade, setFade] = useState(true);
  const [tick, setTick] = useState(5);

  const go = useCallback((next: number) => {
    setFade(false);
    setTimeout(() => {
      setIndex((next + SERVICES.length) % SERVICES.length);
      setFade(true);
    }, 280);
  }, []);

  useEffect(() => {
    setTick(5);
    const countdown = setInterval(() => {
      setTick((s) => (s <= 1 ? 5 : s - 1));
    }, 1000);
    const id = setInterval(() => go(index + 1), 5000);
    return () => {
      clearInterval(id);
      clearInterval(countdown);
    };
  }, [index, go]);

  const current = SERVICES[index];
  const Icon = current.icon;
  const desc =
    lang === "uz" ? current.descUz : lang === "en" ? current.descEn : current.descRu;

  const handlePick = () => {
    if (user && user.role === "client") {
      router.push(`/cabinet/client?category=${current.id}`);
    } else {
      router.push("/auth");
    }
  };

  return (
    <section id="services" className="scroll-mt-6">
      <div className="text-center max-w-xl mx-auto mb-10">
        <h2 className="font-display font-semibold text-2xl md:text-3xl text-ink">
          {t("services", "title")}
        </h2>
        <p className="mt-2 text-sm text-ink-faint">{t("services", "hint")}</p>
        <div className="mt-3 inline-flex items-center gap-2 rounded-full border border-line bg-surface/80 px-3 py-1 text-[11px] font-semibold text-ink-faint">
          <span className="h-1.5 w-1.5 rounded-full bg-primary animate-pulse" />
          {tick} {t("common", "sec")}
        </div>
      </div>

      <div className="relative max-w-xl mx-auto">
        <div
          className={`rounded-3xl bg-surface/90 border border-line/80 soft-shadow px-8 py-14 md:py-16 min-h-[320px] md:min-h-[360px] flex flex-col items-center justify-center text-center transition-all duration-300 ease-out ${
            fade ? "opacity-100 translate-y-0" : "opacity-0 translate-y-2"
          }`}
        >
          <div className="mx-auto h-16 w-16 rounded-2xl bg-primary/10 border border-primary/20 flex items-center justify-center mb-5">
            <Icon size={30} className="text-primary" />
          </div>
          <h3 className="font-display font-bold text-xl md:text-2xl text-ink mb-2">
            {t("services", current.labelKey)}
          </h3>
          <p className="text-sm text-ink-soft leading-relaxed max-w-sm mx-auto mb-6">{desc}</p>
          <button
            onClick={handlePick}
            className="inline-flex items-center justify-center rounded-full bg-primary text-bg font-semibold px-6 py-2.5 text-sm hover:bg-primary-dark transition-colors"
          >
            {t("hero", "cta")}
          </button>
        </div>

        <button
          type="button"
          aria-label="Prev"
          onClick={() => go(index - 1)}
          className="absolute left-0 top-1/2 -translate-y-1/2 -translate-x-2 md:-translate-x-6 h-10 w-10 rounded-full border border-line bg-surface shadow-sm flex items-center justify-center text-ink-soft hover:text-primary hover:border-primary/40 transition-colors"
        >
          <ChevronLeft size={18} />
        </button>
        <button
          type="button"
          aria-label="Next"
          onClick={() => go(index + 1)}
          className="absolute right-0 top-1/2 -translate-y-1/2 translate-x-2 md:translate-x-6 h-10 w-10 rounded-full border border-line bg-surface shadow-sm flex items-center justify-center text-ink-soft hover:text-primary hover:border-primary/40 transition-colors"
        >
          <ChevronRight size={18} />
        </button>

        <div className="flex justify-center gap-1.5 mt-6">
          {SERVICES.map((s, i) => (
            <button
              key={s.id}
              type="button"
              aria-label={s.id}
              onClick={() => go(i)}
              className={`h-1.5 rounded-full transition-all duration-300 ${
                i === index ? "w-6 bg-primary" : "w-1.5 bg-line hover:bg-primary/40"
              }`}
            />
          ))}
        </div>
      </div>
    </section>
  );
}
