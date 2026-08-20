"use client";

import { useMemo, useState } from "react";
import { useRouter } from "next/navigation";
import { Star, MapPin, Phone, BadgeCheck, SlidersHorizontal } from "lucide-react";
import { Users2 } from "lucide-react";
import { Header } from "@/components/Header";
import { Footer } from "@/components/Footer";
import { PageBreadcrumb } from "@/components/PageBreadcrumb";
import { HeroArt } from "@/components/BrandArt";
import { Reveal } from "@/components/Reveal";
import { MASTERS_PREVIEW } from "@/lib/mock-masters";
import { useAuth } from "@/lib/auth-context";

const PROFESSIONS = ["Все", ...Array.from(new Set(MASTERS_PREVIEW.map((m) => m.profession)))];

export default function MastersPage() {
  const [filter, setFilter] = useState("Все");
  const { user } = useAuth();
    const router = useRouter();

  const masters = useMemo(() => {
    const list =
      filter === "Все" ? MASTERS_PREVIEW : MASTERS_PREVIEW.filter((m) => m.profession === filter);
    return [...list].sort((a, b) => a.distanceKm - b.distanceKm);
  }, [filter]);

  const handleContact = () => {
    if (user && user.role === "client") {
      router.push("/cabinet/client");
    } else {
      router.push('/auth');
    }
  };

  return (
    <main className="page-shell">
      <Header />

      <section className="pb-16">
        <PageBreadcrumb title="Мастера" />

        <Reveal as="div" className="relative mt-4 mb-8 rounded-card overflow-hidden border border-line h-56 md:h-72">
          <HeroArt icon={Users2} topic="repairman,professional" className="absolute inset-0 h-full w-full" />
          <div className="relative h-full flex flex-col justify-end p-6 md:p-10">
            <span className="inline-block w-fit text-xs font-semibold uppercase tracking-wide text-gold mb-2">
              Мастера
            </span>
            <h1 className="font-display font-bold text-3xl md:text-5xl text-bg leading-tight max-w-xl">
              Проверенные мастера рядом с вами
            </h1>
            <p className="mt-3 text-bg/90 max-w-lg leading-relaxed hidden sm:block">
              Все специалисты прошли проверку документов и отзывов. Выберите категорию, чтобы
              найти нужного мастера.
            </p>
          </div>
        </Reveal>

        <div className="flex items-center gap-2 mb-6 overflow-x-auto pb-1">
          <SlidersHorizontal size={16} className="text-ink-faint shrink-0" />
          {PROFESSIONS.map((p) => (
            <button
              key={p}
              onClick={() => setFilter(p)}
              className={`shrink-0 rounded-full border px-4 py-2 text-sm font-medium transition-colors ${
                filter === p
                  ? "border-primary bg-primary/10 text-primary"
                  : "border-line text-ink-soft hover:border-primary/40 hover:bg-bg-soft"
              }`}
            >
              {p}
            </button>
          ))}
        </div>

        <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-4">
          {masters.map((m, i) => (
            <Reveal
              as="div"
              key={m.id}
              delay={(i % 3) * 60}
              className="rounded-card bg-surface border border-line p-5 flex flex-col gap-3 hover-lift hover:border-primary/40 transition-colors"
            >
              <div className="flex items-center gap-3">
                <div className="h-12 w-12 rounded-full bg-bg-soft border border-line shrink-0 flex items-center justify-center text-sm font-bold text-primary">
                  {m.name.slice(0, 1)}
                </div>
                <div className="min-w-0">
                  <div className="flex items-center gap-1.5">
                    <span className="font-semibold text-sm text-ink truncate">{m.name}</span>
                    {m.verified && <BadgeCheck size={14} className="text-primary shrink-0" />}
                  </div>
                  <div className="text-xs text-ink-faint">{m.profession}</div>
                </div>
              </div>

              <div className="flex items-center gap-3 text-xs text-ink-soft">
                <span className="flex items-center gap-1">
                  <Star size={12} className="text-gold" fill="currentColor" />
                  {m.rating.toFixed(1)}
                </span>
                <span className="flex items-center gap-1">
                  <MapPin size={12} /> {m.distanceKm} км
                </span>
                <span>от {m.price}</span>
              </div>

              <button
                onClick={handleContact}
                className="mt-1 inline-flex items-center justify-center gap-2 rounded-xl bg-accent text-bg text-sm font-semibold py-2.5 hover:bg-accent-dark transition-colors"
              >
                <Phone size={14} />
                Связаться
              </button>
            </Reveal>
          ))}
        </div>

        {masters.length === 0 && (
          <p className="text-ink-soft text-sm mt-6">В этой категории пока нет мастеров.</p>
        )}
      </section>

      <Footer />
    </main>
  );
}
