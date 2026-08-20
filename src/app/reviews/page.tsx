import { Star, Users, Clock, ShieldCheck, MessageSquareOff } from "lucide-react";
import { Header } from "@/components/Header";
import { Footer } from "@/components/Footer";
import { PageBreadcrumb } from "@/components/PageBreadcrumb";
import { HeroArt } from "@/components/BrandArt";
import { Reveal } from "@/components/Reveal";

// Реальных отзывов пока нет — сервис только запускается, поэтому честно
// показываем 0, а не придумываем фейковые отзывы.
const STATS = [
  { icon: Star, value: "0", label: "Оценок пока нет" },
  { icon: Users, value: "0", label: "Отзывов от клиентов" },
  { icon: Clock, value: "—", label: "Среднее время выезда" },
  { icon: ShieldCheck, value: "Гарантия", label: "На все работы" },
];

export default function ReviewsPage() {
  return (
    <main className="page-shell">
      <Header />

      <div className="pb-16">
        <PageBreadcrumb title="Отзывы" />

        {/* Hero */}
        <Reveal as="section" className="relative mt-4 rounded-card overflow-hidden border border-line h-56 md:h-72">
          <HeroArt icon={Star} topic="customerservice,satisfaction" className="absolute inset-0 h-full w-full" />
          <div className="relative h-full flex flex-col justify-end p-6 md:p-10">
            <span className="inline-flex items-center gap-1 w-fit text-xs font-semibold uppercase tracking-wide text-gold mb-2">
              Мы только начинаем
            </span>
            <h1 className="font-display font-bold text-3xl md:text-5xl text-bg leading-tight max-w-xl">
              Отзывы наших клиентов
            </h1>
          </div>
        </Reveal>

        {/* Stats */}
        <Reveal
          as="section"
          delay={80}
          className="mt-8 rounded-card bg-primary text-bg px-6 md:px-10 py-8 grid grid-cols-2 md:grid-cols-4 gap-6"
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
        </Reveal>

        {/* Honest empty state — no fabricated reviews */}
        <Reveal
          as="section"
          delay={80}
          className="mt-12 rounded-card bg-surface border border-line p-10 md:p-16 flex flex-col items-center text-center gap-3"
        >
          <div className="h-16 w-16 rounded-full bg-bg-soft flex items-center justify-center text-ink-faint">
            <MessageSquareOff size={28} />
          </div>
          <h2 className="font-display font-semibold text-xl text-ink">Отзывов пока нет</h2>
          <p className="text-sm text-ink-faint max-w-md leading-relaxed">
            Сервис только запускается, и мы не хотим показывать выдуманные отзывы. Как только
            клиенты начнут оставлять реальные оценки после выполненных заказов, они появятся
            здесь.
          </p>
        </Reveal>
      </div>

      <Footer />
    </main>
  );
}
