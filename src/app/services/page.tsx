"use client";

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
  ArrowRight,
  CheckCircle2,
  Wrench,
} from "lucide-react";
import { Header } from "@/components/Header";
import { Footer } from "@/components/Footer";
import { PageBreadcrumb } from "@/components/PageBreadcrumb";
import { HeroArt, IconTile } from "@/components/BrandArt";
import { Reveal } from "@/components/Reveal";
import { useAuth } from "@/lib/auth-context";
import { useLanguage } from "@/lib/i18n";

const SERVICES_DATA = [
  {
    id: "plumbing",
    icon: Droplet,
    labelKey: "plumbing" as const,
    descKey: "plumbingDesc" as const,
    priceFrom: "80 000",
    topic: "plumber,pipe",
  },
  {
    id: "electrics",
    icon: Zap,
    labelKey: "electrics" as const,
    descKey: "electricsDesc" as const,
    priceFrom: "70 000",
    topic: "electrician,wiring",
  },
  {
    id: "hvac",
    icon: Wind,
    labelKey: "hvac" as const,
    descKey: "hvacDesc" as const,
    priceFrom: "150 000",
    topic: "airconditioner,hvac",
  },
  {
    id: "washer",
    icon: WashingMachine,
    labelKey: "washer" as const,
    descKey: "washerDesc" as const,
    priceFrom: "100 000",
    topic: "washingmachine,laundry",
  },
  {
    id: "fridge",
    icon: Refrigerator,
    labelKey: "fridge" as const,
    descKey: "fridgeDesc" as const,
    priceFrom: "110 000",
    topic: "refrigerator,kitchen",
  },
  {
    id: "electronics",
    icon: Tv,
    labelKey: "electronics" as const,
    descKey: "electronicsDesc" as const,
    priceFrom: "90 000",
    topic: "electronicsrepair,television",
  },
  {
    id: "furniture",
    icon: Sofa,
    labelKey: "furniture" as const,
    descKey: "furnitureDesc" as const,
    priceFrom: "60 000",
    topic: "carpenter,furniture",
  },
  {
    id: "other",
    icon: MoreHorizontal,
    labelKey: "other" as const,
    descKey: "otherDesc" as const,
    priceFrom: "byAgreement",
    topic: "toolbox,handyman",
  },
];

export default function ServicesPage() {
  const router = useRouter();
  const { user } = useAuth();
  const { t, lang } = useLanguage();
  
  const handlePick = (serviceId: string) => {
    if (user && user.role === "client") {
      router.push(`/cabinet/client?category=${serviceId}`);
    } else {
      router.push('/auth');
    }
  };

  const getPriceLabel = (priceVal: string) => {
    if (priceVal === "byAgreement") {
      return t("servicesPage", "byAgreement");
    }
    const currency = lang === "uz" ? "so'm" : lang === "en" ? "sum" : "сум";
    return `${t("common", "from")} ${priceVal} ${currency}`;
  };

  return (
    <main className="page-shell">
      <Header />

      <div className="pb-16">
        <PageBreadcrumb title={t("servicesPage", "title")} />

        {/* Hero banner */}
        <Reveal as="section" className="relative mt-4 rounded-card overflow-hidden border border-line h-64 md:h-80">
          <HeroArt icon={Wrench} topic="handyman,tools" className="absolute inset-0 h-full w-full" />
          <div className="relative h-full flex flex-col justify-end p-6 md:p-10">
            <span className="inline-block w-fit text-xs font-semibold uppercase tracking-wide text-gold mb-2">
              {t("servicesPage", "categoriesCount")}
            </span>
            <h1 className="font-display font-bold text-3xl md:text-5xl text-bg leading-tight max-w-xl">
              {t("servicesPage", "heroTitle")}
            </h1>
            <p className="mt-3 text-bg/90 max-w-lg leading-relaxed hidden sm:block">
              {t("servicesPage", "heroDesc")}
            </p>
          </div>
        </Reveal>

        {/* Services grid */}
        <section className="mt-10 grid sm:grid-cols-2 lg:grid-cols-3 gap-5">
          {SERVICES_DATA.map(({ id, icon: Icon, labelKey, descKey, priceFrom, topic }, i) => (
            <Reveal as="div" key={id} delay={(i % 3) * 60}>
              <button
                onClick={() => handlePick(id)}
                className="group text-left w-full rounded-card overflow-hidden border border-line bg-surface hover:border-primary/50 transition-colors"
              >
                <IconTile icon={Icon} topic={topic} size={18} className="h-32 w-full" />
                <div className="p-4">
                  <div className="flex items-center justify-between gap-2">
                    <h3 className="font-display font-semibold text-ink">{t("services", labelKey)}</h3>
                    <ArrowRight
                      size={16}
                      className="text-primary shrink-0 group-hover:translate-x-1 transition-transform"
                    />
                  </div>
                  <p className="text-xs text-ink-faint mt-1 leading-snug">{t("servicesPage", descKey)}</p>
                  <div className="text-xs font-semibold text-primary mt-3">{getPriceLabel(priceFrom)}</div>
                </div>
              </button>
            </Reveal>
          ))}
        </section>

        {/* Why us strip */}
        <Reveal as="section" className="mt-12 rounded-card bg-surface border border-line p-6 md:p-8 grid sm:grid-cols-3 gap-6">
          <Point text={t("servicesPage", "point1")} />
          <Point text={t("servicesPage", "point2")} />
          <Point text={t("servicesPage", "point3")} />
        </Reveal>
      </div>

      <Footer />
    </main>
  );
}

function Point({ text }: { text: string }) {
  return (
    <div className="flex items-center gap-3">
      <div className="h-10 w-10 rounded-xl bg-primary/10 border border-primary/20 flex items-center justify-center text-primary shrink-0">
        <CheckCircle2 size={18} />
      </div>
      <span className="text-sm font-medium text-ink leading-snug">{text}</span>
    </div>
  );
}
