import { Camera, Cpu, UserSearch, CheckCircle2, HelpCircle } from "lucide-react";
import { Header } from "@/components/Header";
import { Footer } from "@/components/Footer";
import { PageBreadcrumb } from "@/components/PageBreadcrumb";
import { HeroArt, IconTile } from "@/components/BrandArt";
import { Reveal } from "@/components/Reveal";

const STEPS = [
  {
    icon: Camera,
    title: "Сделайте фото, голос или текст",
    desc: "Сфотографируйте поломку, опишите её голосом или просто напишите текстом — как удобнее.",
    detail:
      "Не нужно разбираться в терминах — достаточно показать проблему так, как вы её видите. Наш ИИ сам определит, что перед ним: течь, поломку техники или что-то ещё.",
    topic: "smartphone,photography",
  },
  {
    icon: Cpu,
    title: "ИИ анализирует проблему",
    desc: "За 10 секунд сервис определяет вероятную поломку и примерную стоимость ремонта.",
    detail:
      "Система сравнивает описание с тысячами типовых случаев и сразу подсказывает, что может понадобиться: детали, инструменты, ориентировочное время работы.",
    topic: "computer,analytics",
  },
  {
    icon: UserSearch,
    title: "Подбираем мастера рядом",
    desc: "Показываем проверенных специалистов поблизости — с рейтингом, ценой и расстоянием.",
    detail:
      "Все мастера в базе прошли проверку документов и отзывов. Вы сами выбираете, кому доверить работу, и связываетесь напрямую.",
    topic: "worker,handshake",
  },
  {
    icon: CheckCircle2,
    title: "Ремонт готов",
    desc: "Мастер приезжает в назначенное время, устраняет проблему и даёт гарантию на работу.",
    detail:
      "После завершения работы вы оставляете отзыв — это помогает другим клиентам выбирать лучших специалистов.",
    topic: "repair,toolbox",
  },
];

const FAQ = [
  {
    q: "Сколько стоит диагностика?",
    a: "Диагностика через сервис — бесплатна. Вы платите только за работу мастера по озвученной заранее цене.",
  },
  {
    q: "Что если ИИ ошибся с диагнозом?",
    a: "Мастер уточнит детали на месте бесплатно — окончательная цена всегда согласовывается до начала работ.",
  },
  {
    q: "В каких городах работает UstaTop?",
    a: "Сейчас сервис доступен в 12 городах Узбекистана, включая Ташкент, и список постоянно растёт.",
  },
];

export default function HowItWorksPage() {
  return (
    <main className="page-shell">
      <Header />

      <div className="pb-16">
        <PageBreadcrumb title="Как это работает" />

        {/* Hero */}
        <Reveal as="section" className="relative mt-4 rounded-card overflow-hidden border border-line h-64 md:h-80">
          <HeroArt icon={Cpu} topic="technology,smartphone" className="absolute inset-0 h-full w-full" />
          <div className="relative h-full flex flex-col justify-end p-6 md:p-10">
            <span className="inline-block w-fit text-xs font-semibold uppercase tracking-wide text-gold mb-2">
              4 простых шага
            </span>
            <h1 className="font-display font-bold text-3xl md:text-5xl text-bg leading-tight max-w-xl">
              От поломки до ремонта — за одну заявку
            </h1>
          </div>
        </Reveal>

        {/* Steps */}
        <section className="mt-12 space-y-10">
          {STEPS.map(({ icon: Icon, title, desc, detail, topic }, i) => (
            <Reveal
              as="div"
              key={title}
              delay={80}
              className={`grid md:grid-cols-2 gap-6 md:gap-10 items-center ${
                i % 2 === 1 ? "md:[&>*:first-child]:order-2" : ""
              }`}
            >
              <div className="relative h-56 md:h-72 rounded-card overflow-hidden border border-line">
                <IconTile icon={Icon} topic={topic} size={22} className="h-full w-full" />
              </div>
              <div>
                <div className="flex items-center gap-3 mb-3">
                  <span className="h-11 w-11 rounded-xl bg-bg-soft flex items-center justify-center text-primary">
                    <Icon size={20} />
                  </span>
                  <span className="h-7 w-7 rounded-full bg-accent text-bg text-xs font-bold flex items-center justify-center">
                    {i + 1}
                  </span>
                </div>
                <h2 className="font-display font-semibold text-2xl text-ink mb-2">{title}</h2>
                <p className="text-ink-soft leading-relaxed mb-2">{desc}</p>
                <p className="text-sm text-ink-faint leading-relaxed">{detail}</p>
              </div>
            </Reveal>
          ))}
        </section>

        {/* FAQ */}
        <Reveal as="section" className="mt-14">
          <div className="flex items-center gap-2 mb-6">
            <HelpCircle size={20} className="text-primary" />
            <h2 className="font-display font-semibold text-2xl text-ink">Частые вопросы</h2>
          </div>
          <div className="grid md:grid-cols-3 gap-5">
            {FAQ.map(({ q, a }, i) => (
              <Reveal as="div" key={q} delay={i * 60} className="rounded-card bg-surface border border-line p-5 hover-lift">
                <div className="font-semibold text-ink mb-2 text-sm">{q}</div>
                <p className="text-xs text-ink-faint leading-relaxed">{a}</p>
              </Reveal>
            ))}
          </div>
        </Reveal>
      </div>

      <Footer />
    </main>
  );
}
