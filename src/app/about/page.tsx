import { Users2, MapPin, Wrench, ShieldCheck, Target, Heart, Handshake, Sparkles, Headphones, ScanSearch, BadgeCheck } from "lucide-react";
import { Header } from "@/components/Header";
import { Footer } from "@/components/Footer";
import { PageBreadcrumb } from "@/components/PageBreadcrumb";
import { HeroArt, IconTile } from "@/components/BrandArt";
import { Reveal } from "@/components/Reveal";

const VALUES = [
  {
    icon: ShieldCheck,
    title: "Надёжность",
    desc: "Каждый мастер проходит проверку документов, опыта и отзывов клиентов перед выходом на платформу.",
  },
  {
    icon: Target,
    title: "Честные цены",
    desc: "Стоимость работ фиксируется заранее — никаких доплат и сюрпризов по приезде мастера.",
  },
  {
    icon: Heart,
    title: "Забота о клиенте",
    desc: "Диагностика за 10 секунд, живая поддержка и гарантия на все выполненные работы.",
  },
  {
    icon: Handshake,
    title: "Прямая связь",
    desc: "Без посредников и наценок — вы общаетесь напрямую со специалистом, который приедет к вам.",
  },
];

const WORK_STEPS = [
  { icon: ScanSearch, title: "ИИ-диагностика", desc: "Определяем проблему по фото, голосу или тексту", topic: "smartphone,camera" },
  { icon: BadgeCheck, title: "Проверка мастеров", desc: "Отбираем специалистов вручную, проверяем документы", topic: "documents,checklist" },
  { icon: Headphones, title: "Поддержка клиентов", desc: "На связи, если что-то пошло не так", topic: "callcenter,headset" },
  { icon: Sparkles, title: "Контроль качества", desc: "Следим за качеством работ и честностью цен", topic: "qualitycontrol,inspection" },
];

export default function AboutPage() {
  return (
    <main className="page-shell">
      <Header />

      <div className="pb-16">
        <PageBreadcrumb title="О нас" />

        {/* Hero */}
        <Reveal as="section" className="relative mt-4 rounded-card overflow-hidden border border-line h-64 md:h-80">
          <HeroArt icon={Handshake} topic="teamwork,business" className="absolute inset-0 h-full w-full" />
          <div className="relative h-full flex flex-col justify-end p-6 md:p-10">
            <span className="inline-block w-fit text-xs font-semibold uppercase tracking-wide text-gold mb-2">
              О компании
            </span>
            <h1 className="font-display font-bold text-3xl md:text-5xl text-bg leading-tight max-w-xl">
              Мы соединяем клиентов и мастеров напрямую
            </h1>
          </div>
        </Reveal>

        {/* Story */}
        <Reveal as="section" delay={80} className="mt-10 grid md:grid-cols-2 gap-8 items-center">
          <div>
            <span className="inline-block text-xs font-semibold uppercase tracking-wide text-primary mb-3">
              Наша история
            </span>
            <h2 className="font-display font-bold text-3xl text-ink leading-tight mb-4">
              Сервис, который начался с одной поломки
            </h2>
            <p className="text-ink-soft leading-relaxed mb-4">
              UstaTop появился из простой проблемы — сложно быстро найти мастера, которому
              можно доверять, не переплатив и не прождав полдня. Мы отбираем специалистов
              вручную, проверяем документы и отзывы, а цены на услуги фиксируем заранее.
            </p>
            <p className="text-ink-soft leading-relaxed">
              Сегодня UstaTop — это сеть проверенных мастеров по всему Узбекистану и сервис
              ИИ-диагностики, который за секунды определяет поломку по фото, голосу или тексту.
            </p>
            <div className="grid grid-cols-2 gap-4 mt-6">
              <Stat icon={<Users2 size={18} />} value="500+" label="проверенных мастеров" />
              <Stat icon={<MapPin size={18} />} value="12" label="городов Узбекистана" />
              <Stat icon={<Wrench size={18} />} value="9" label="категорий услуг" />
              <Stat icon={<ShieldCheck size={18} />} value="100%" label="гарантия на работы" />
            </div>
          </div>

          <div className="relative h-72 md:h-[26rem] rounded-card overflow-hidden border border-line">
            <IconTile icon={Wrench} topic="repairman,worker" size={40} className="h-full w-full" />
          </div>
        </Reveal>

        {/* Values */}
        <Reveal as="section" delay={80} className="mt-14">
          <h2 className="font-display font-semibold text-2xl text-ink mb-6">Наши принципы</h2>
          <div className="grid sm:grid-cols-2 gap-5">
            {VALUES.map(({ icon: Icon, title, desc }, i) => (
              <Reveal
                as="div"
                key={title}
                delay={i * 60}
                className="rounded-card bg-surface border border-line p-6 flex gap-4 hover-lift"
              >
                <div className="h-11 w-11 rounded-xl bg-bg-soft flex items-center justify-center text-primary shrink-0">
                  <Icon size={20} />
                </div>
                <div>
                  <div className="font-semibold text-ink mb-1">{title}</div>
                  <p className="text-sm text-ink-faint leading-snug">{desc}</p>
                </div>
              </Reveal>
            ))}
          </div>
        </Reveal>

        {/* How we work */}
        <Reveal as="section" delay={80} className="mt-14">
          <h2 className="font-display font-semibold text-2xl text-ink mb-6">Как мы работаем</h2>
          <div className="grid grid-cols-2 md:grid-cols-4 gap-4">
            {WORK_STEPS.map(({ icon: Icon, title, desc, topic }, i) => (
              <Reveal
                as="div"
                key={title}
                delay={i * 60}
                className="rounded-2xl overflow-hidden border border-line bg-surface"
              >
                <IconTile icon={Icon} topic={topic} size={20} className="h-24 w-full" />
                <div className="p-3">
                  <div className="text-sm font-semibold text-ink">{title}</div>
                  <p className="text-xs text-ink-faint mt-0.5 leading-snug">{desc}</p>
                </div>
              </Reveal>
            ))}
          </div>
        </Reveal>
      </div>

      <Footer />
    </main>
  );
}

function Stat({ icon, value, label }: { icon: React.ReactNode; value: string; label: string }) {
  return (
    <div className="flex items-start gap-2.5">
      <span className="h-8 w-8 rounded-lg bg-bg-soft flex items-center justify-center text-primary shrink-0">
        {icon}
      </span>
      <div>
        <div className="font-display font-bold text-lg text-ink leading-none">{value}</div>
        <div className="text-xs text-ink-faint mt-1 leading-snug">{label}</div>
      </div>
    </div>
  );
}
