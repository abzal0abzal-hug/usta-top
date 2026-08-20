"use client";

import { useEffect, useState } from "react";
import { useLanguage } from "@/lib/i18n";
import {
  Droplet,
  Wrench,
  ShowerHead,
  Briefcase,
  Home,
  Bath,
  Flame,
  WashingMachine,
  ClipboardList,
  CircleDot,
  Sparkles,
  Hammer,
  Cog,
  Plug,
  Settings2,
  Fan,
  Thermometer,
  Gauge,
  Filter,
  RefreshCw,
} from "lucide-react";

const animations = [
  "animate-float-slow",
  "animate-float-slower",
  "animate-drift-a",
  "animate-drift-b",
];

type CardItem = {
  type: "card";
  value: any;
  textKey: "leakage" | "faucet" | "toilet" | "shower" | "washer" | "diag" | "maintenance";
  top: string;
  left: string;
  size: number;
  rotate: number;
};

type IconItem = {
  type: "icon";
  value: any;
  textKey?: never;
  top: string;
  left: string;
  size: number;
  rotate: number;
};

type DecorItem = CardItem | IconItem;

/**
 * Гармоничный набор декораций:
 * Карточки услуг с переводимым текстом и мелкие сантехнические/ремонтные иконки (инструменты) без текста,
 * придвинутые ближе к границам блоков контента (left: 5-6% и 91.5-93%)
 * внутри центрированной колонки 1560px.
 * Все геометрические фигуры (плюсики, кружочки, волны, минусы) полностью удалены.
 */
const DECOR_ITEMS: readonly DecorItem[] = [
  // --- FLOATING CARDS (w-24 h-24, size: 24) ---
  // Hero: "Протечки и течи" (left)
  { type: "card", value: Droplet, textKey: "leakage", top: "6%", left: "5.5%", size: 24, rotate: -5 },
  // Hero: "Замена смесителей" (right)
  { type: "card", value: Wrench, textKey: "faucet", top: "9%", left: "91.5%", size: 24, rotate: 6 },
  
  // How It Works: "Ремонт унитазов" (right)
  { type: "card", value: Bath, textKey: "toilet", top: "25%", left: "92%", size: 24, rotate: -4 },
  
  // Services Grid: "Душевые системы" (left)
  { type: "card", value: ShowerHead, textKey: "shower", top: "38%", left: "5%", size: 24, rotate: 4 },
  
  // About: "Подключение техники" (right)
  { type: "card", value: WashingMachine, textKey: "washer", top: "66%", left: "91.5%", size: 24, rotate: 5 },
  
  // Reviews: "Диагностика проблем" (left)
  { type: "card", value: ClipboardList, textKey: "diag", top: "78%", left: "5.5%", size: 24, rotate: -6 },
  


  // --- SMALL TOOLS ONLY (No circles, pluses, minuses, waves or lines) ---
  // Left Side (closer to content block)
  { type: "icon", value: Wrench, top: "2%", left: "4%", size: 20, rotate: 0 },
  { type: "icon", value: Flame, top: "12%", left: "4.5%", size: 22, rotate: 15 },
  { type: "icon", value: Hammer, top: "20%", left: "4%", size: 20, rotate: 20 },
  { type: "icon", value: Settings2, top: "30%", left: "4.5%", size: 22, rotate: 10 },
  { type: "icon", value: Plug, top: "46%", left: "4%", size: 18, rotate: -10 },
  { type: "icon", value: Cog, top: "54%", left: "3.5%", size: 22, rotate: -15 },
  { type: "icon", value: Sparkles, top: "62%", left: "4.5%", size: 20, rotate: 5 },
  { type: "icon", value: Fan, top: "72%", left: "3.5%", size: 20, rotate: 25 },
  { type: "icon", value: Thermometer, top: "84%", left: "4%", size: 22, rotate: -10 },
  { type: "icon", value: Gauge, top: "94%", left: "3.5%", size: 22, rotate: 0 },

  // Right Side (closer to content block)
  { type: "icon", value: Cog, top: "4%", left: "94.5%", size: 20, rotate: -15 },
  { type: "icon", value: Hammer, top: "15%", left: "94%", size: 22, rotate: 30 },
  { type: "icon", value: Filter, top: "22%", left: "94.5%", size: 18, rotate: 0 },
  { type: "icon", value: Sparkles, top: "32%", left: "94%", size: 20, rotate: -15 },
  { type: "icon", value: Wrench, top: "48%", left: "94.5%", size: 20, rotate: 10 },
  { type: "icon", value: RefreshCw, top: "58%", left: "94%", size: 22, rotate: 0 },
  { type: "icon", value: Plug, top: "72%", left: "94.5%", size: 18, rotate: 15 },
  { type: "icon", value: Settings2, top: "80%", left: "94%", size: 22, rotate: -20 },
  { type: "icon", value: Home, top: "93%", left: "94.5%", size: 20, rotate: 45 }
];

export function FloatingDecor() {
  const [mounted, setMounted] = useState(false);
  const { t } = useLanguage();

  useEffect(() => {
    const timer = setTimeout(() => setMounted(true), 100);
    return () => clearTimeout(timer);
  }, []);

  return (
    <div
      aria-hidden
      className="pointer-events-none absolute inset-y-0 left-1/2 -translate-x-1/2 z-20 overflow-visible min-h-full"
      style={{
        width: "min(100vw, 1560px)",
      }}
    >
      {/* Мягкие фоновые свечения */}
      <div className="absolute top-[8%] left-[10%] h-72 w-72 rounded-full bg-[#721E1E]/[0.05] blur-3xl" />
      <div className="absolute top-[42%] right-[8%] h-80 w-80 rounded-full bg-[#721E1E]/[0.045] blur-3xl" />
      <div className="absolute bottom-[10%] left-[30%] h-64 w-64 rounded-full bg-[#721E1E]/[0.04] blur-3xl" />

      {DECOR_ITEMS.map((item, i) => {
        const animationClass = animations[i % animations.length];
        const responsiveClass = item.type === "card" ? "hidden xl:inline-flex" : "inline-flex";
        
        return (
          <span
            key={i}
            className={`absolute ${animationClass} ${responsiveClass}`}
            style={{
              top: item.top,
              left: item.left,
              opacity: mounted ? 1 : 0,
              transform: mounted 
                ? "translateY(0) scale(1)" 
                : "translateY(15px) scale(0.96)",
              transition: "opacity 0.9s ease-out, transform 0.9s cubic-bezier(0.16, 1, 0.3, 1)",
              transitionDelay: `${i * 60}ms`
            }}
          >
            <span
              className="inline-flex items-center justify-center pointer-events-auto select-none"
              style={{
                transform: `rotate(${item.rotate}deg)`,
              }}
            >
              {item.type === "card" ? (
                <div className="flex flex-col items-center justify-center bg-surface border border-line/75 rounded-2xl shadow-md p-2 w-24 h-24 text-center transition-all duration-300 hover:scale-115 hover:rotate-2 hover:-translate-y-1 hover:shadow-lg hover:border-primary/45">
                  <div className="text-primary mb-1">
                    {/* @ts-ignore */}
                    <item.value size={item.size} strokeWidth={2.0} />
                  </div>
                  <span className="text-[9px] font-bold text-ink leading-tight whitespace-pre-line">
                    {t("decor", item.textKey)}
                  </span>
                </div>
              ) : (
                <span
                  className="inline-flex items-center justify-center text-primary/75 dark:text-primary/60 hover:text-primary hover:scale-125 hover:rotate-12 hover:-translate-y-1.5 transition-all duration-300 ease-out cursor-pointer"
                  style={{
                    width: item.size + 12,
                    height: item.size + 12,
                  }}
                >
                  {/* @ts-ignore */}
                  <item.value size={item.size} strokeWidth={2.2} />
                </span>
              )}
            </span>
          </span>
        );
      })}
    </div>
  );
}
