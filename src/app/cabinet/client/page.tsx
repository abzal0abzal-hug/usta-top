"use client";

import { Suspense, useEffect, useRef, useState } from "react";
import Link from "next/link";
import { useRouter, useSearchParams } from "next/navigation";
import { ArrowLeft, Camera, MapPin, Phone, Star, Send, X } from "lucide-react";
import { useAuth } from "@/lib/auth-context";
import { Logo } from "@/components/Logo";
import { SERVICES, MASTERS_PREVIEW } from "@/lib/mock-masters";
import {
  createRequest,
  getRequestsForClient,
  ServiceRequest,
  RequestStatus,
} from "@/lib/store";

const STATUS_LABEL: Record<RequestStatus, string> = {
  new: "Ищем мастера",
  accepted: "Мастер найден",
  done: "Завершена",
  cancelled: "Отменена",
};

const STATUS_STYLE: Record<RequestStatus, string> = {
  new: "bg-gold/15 text-primary-dark",
  accepted: "bg-primary/10 text-primary",
  done: "bg-bg-soft text-ink-soft",
  cancelled: "bg-accent/10 text-accent",
};

function formatDate(ts: number) {
  return new Date(ts).toLocaleString("ru-RU", {
    day: "2-digit",
    month: "2-digit",
    hour: "2-digit",
    minute: "2-digit",
  });
}

function findMasterProfession(mockName: string) {
  const m = MASTERS_PREVIEW.find((x) => x.name === mockName);
  const match = SERVICES.find((s) => s.label === m?.profession);
  return match?.id ?? "other";
}

export default function ClientCabinetPage() {
  return (
    <Suspense fallback={null}>
      <ClientCabinetContent />
    </Suspense>
  );
}

function ClientCabinetContent() {
  const { user, loading } = useAuth();
    const router = useRouter();
  const searchParams = useSearchParams();

  const [category, setCategory] = useState(SERVICES[0].id);
  const [description, setDescription] = useState("");
  const [photo, setPhoto] = useState<string | null>(null);
  const [targetMaster, setTargetMaster] = useState<{ id: string; name: string } | null>(null);
  const [requests, setRequests] = useState<ServiceRequest[]>([]);
  const [sent, setSent] = useState(false);
  const fileRef = useRef<HTMLInputElement>(null);

  useEffect(() => {
    const preset = searchParams.get("category");
    if (preset && SERVICES.some((s) => s.id === preset)) setCategory(preset);
  }, [searchParams]);

  useEffect(() => {
    if (user) setRequests(getRequestsForClient(user.id));
  }, [user]);

  if (loading) return null;

  if (!user) {
    return (
      <GuestGate
        title="Войдите, чтобы открыть личный кабинет"
        desc="Здесь можно создавать заявки и следить за мастерами."
        onLogin={open}
      />
    );
  }

  if (user.role !== "client") {
    return (
      <GuestGate
        title="Этот раздел для клиентов"
        desc="Ваш аккаунт зарегистрирован как мастер."
        actionLabel="Перейти в кабинет мастера"
        onLogin={() => router.push("/cabinet/master")}
      />
    );
  }

  const submitRequest = () => {
    if (!description.trim() && !photo) return;
    createRequest({
      clientId: user.id,
      clientName: user.name,
      clientPhone: user.phone,
      category,
      description: description.trim() || "Без описания (см. фото)",
      photo: photo ?? undefined,
      masterId: targetMaster?.id,
      masterName: targetMaster?.name,
    });
    setDescription("");
    setPhoto(null);
    setTargetMaster(null);
    if (fileRef.current) fileRef.current.value = "";
    setRequests(getRequestsForClient(user.id));
    setSent(true);
    setTimeout(() => setSent(false), 2500);
  };

  return (
    <main className="max-w-6xl mx-auto px-4 sm:px-6 md:px-8 py-8">
      <CabinetHeader name={user.name} role="client" />

      <h1 className="font-display font-bold text-3xl text-ink mt-6 mb-1">
        Здравствуйте, {user.name}!
      </h1>
      <p className="text-ink-soft mb-8">Создайте заявку — мы сразу покажем её мастерам рядом.</p>

      <div className="grid lg:grid-cols-5 gap-6">
        {/* Create request */}
        <section className="lg:col-span-3 rounded-card bg-surface border border-line p-6">
          <h2 className="font-display font-semibold text-lg text-ink mb-4">Новая заявка</h2>

          {targetMaster && (
            <div className="mb-4 flex items-center justify-between rounded-xl bg-bg-soft border border-line px-3 py-2 text-sm">
              <span className="text-ink">
                Заявка адресована мастеру: <b>{targetMaster.name}</b>
              </span>
              <button onClick={() => setTargetMaster(null)} className="text-ink-faint hover:text-ink">
                <X size={15} />
              </button>
            </div>
          )}

          <label className="block text-xs font-semibold text-ink-soft mb-1.5">Категория</label>
          <select
            value={category}
            onChange={(e) => setCategory(e.target.value)}
            className="w-full rounded-xl border border-line bg-bg-soft px-4 py-3 mb-4 text-sm text-ink outline-none focus:border-primary/60"
          >
            {SERVICES.map((s) => (
              <option key={s.id} value={s.id}>
                {s.label}
              </option>
            ))}
          </select>

          <label className="block text-xs font-semibold text-ink-soft mb-1.5">Опишите проблему</label>
          <textarea
            value={description}
            onChange={(e) => setDescription(e.target.value)}
            rows={4}
            placeholder="Например: течёт кран на кухне, нужна замена картриджа"
            className="w-full rounded-xl border border-line bg-bg-soft px-4 py-3 mb-4 text-sm text-ink outline-none placeholder:text-ink-faint focus:border-primary/60 resize-none"
          />

          <label className="block text-xs font-semibold text-ink-soft mb-1.5">Фото (необязательно)</label>
          <input
            ref={fileRef}
            type="file"
            accept="image/*"
            capture="environment"
            className="hidden"
            onChange={(e) => {
              const file = e.target.files?.[0];
              if (!file) return;
              const reader = new FileReader();
              reader.onload = () => setPhoto(reader.result as string);
              reader.readAsDataURL(file);
            }}
          />
          {!photo ? (
            <button
              onClick={() => fileRef.current?.click()}
              className="w-full mb-4 flex items-center justify-center gap-2 rounded-xl border border-dashed border-line py-4 text-sm text-ink-soft hover:border-primary/50 hover:text-ink transition-colors"
            >
              <Camera size={16} /> Прикрепить фото
            </button>
          ) : (
            <div className="relative mb-4 rounded-xl overflow-hidden border border-line w-32 h-32">
              {/* eslint-disable-next-line @next/next/no-img-element */}
              <img src={photo} alt="Фото проблемы" className="w-full h-full object-cover" />
              <button
                onClick={() => {
                  setPhoto(null);
                  if (fileRef.current) fileRef.current.value = "";
                }}
                className="absolute top-1 right-1 h-6 w-6 rounded-full bg-ink/70 text-bg flex items-center justify-center"
              >
                <X size={13} />
              </button>
            </div>
          )}

          <button
            onClick={submitRequest}
            disabled={!description.trim() && !photo}
            className="w-full flex items-center justify-center gap-2 rounded-xl bg-accent text-bg font-semibold py-3.5 hover:bg-accent-dark transition-colors disabled:opacity-40 disabled:cursor-not-allowed"
          >
            <Send size={16} /> Отправить заявку
          </button>
          {sent && <p className="text-xs text-primary mt-2 text-center">Заявка отправлена!</p>}
        </section>

        {/* Masters nearby */}
        <section className="lg:col-span-2 rounded-card bg-surface border border-line p-6">
          <h2 className="font-display font-semibold text-lg text-ink mb-4">Мастера рядом</h2>
          <div className="space-y-3">
            {MASTERS_PREVIEW.map((m) => (
              <div key={m.id} className="flex items-center gap-3 pb-3 border-b border-line last:border-0 last:pb-0">
                <div className="h-11 w-11 rounded-full bg-bg-soft border border-line shrink-0 flex items-center justify-center text-xs font-bold text-primary">
                  {m.name.slice(0, 1)}
                </div>
                <div className="flex-1 min-w-0">
                  <div className="flex items-center gap-1.5">
                    <span className="font-semibold text-sm text-ink truncate">{m.name}</span>
                    <Star size={11} className="text-gold shrink-0" fill="currentColor" />
                    <span className="text-xs text-ink-soft">{m.rating.toFixed(1)}</span>
                  </div>
                  <div className="text-xs text-ink-faint">{m.profession}</div>
                  <div className="text-xs text-ink-faint flex items-center gap-1">
                    <MapPin size={10} /> {m.distanceKm} км · от {m.price}
                  </div>
                </div>
                <button
                  onClick={() => {
                    setCategory(findMasterProfession(m.name));
                    setTargetMaster({ id: m.id, name: m.name });
                    window.scrollTo({ top: 0, behavior: "smooth" });
                  }}
                  className="h-8 w-8 rounded-full bg-accent flex items-center justify-center text-bg shrink-0"
                  aria-label={`Отправить заявку мастеру ${m.name}`}
                >
                  <Phone size={14} />
                </button>
              </div>
            ))}
          </div>
        </section>
      </div>

      {/* My requests */}
      <section className="mt-6 rounded-card bg-surface border border-line p-6">
        <h2 className="font-display font-semibold text-lg text-ink mb-4">Мои заявки</h2>
        {requests.length === 0 ? (
          <p className="text-sm text-ink-faint">Пока нет заявок — создайте первую выше.</p>
        ) : (
          <div className="space-y-3">
            {requests.map((r) => (
              <div key={r.id} className="flex items-start gap-3 rounded-xl border border-line p-3">
                {r.photo && (
                  // eslint-disable-next-line @next/next/no-img-element
                  <img src={r.photo} alt="" className="h-14 w-14 rounded-lg object-cover shrink-0" />
                )}
                <div className="flex-1 min-w-0">
                  <div className="flex items-center gap-2 flex-wrap">
                    <span className="font-semibold text-sm text-ink">
                      {SERVICES.find((s) => s.id === r.category)?.label ?? r.category}
                    </span>
                    <span className={`text-[11px] font-semibold px-2 py-0.5 rounded-full ${STATUS_STYLE[r.status]}`}>
                      {STATUS_LABEL[r.status]}
                    </span>
                  </div>
                  <p className="text-sm text-ink-soft mt-0.5">{r.description}</p>
                  <p className="text-xs text-ink-faint mt-1">
                    {formatDate(r.createdAt)}
                    {r.masterName && ` · мастер: ${r.masterName}`}
                  </p>
                </div>
              </div>
            ))}
          </div>
        )}
      </section>
    </main>
  );
}

function CabinetHeader({ name, role }: { name: string; role: "client" | "master" }) {
  const { logout } = useAuth();
  const router = useRouter();
  return (
    <header className="flex items-center justify-between">
      <Link href="/" className="flex items-center gap-2 text-sm text-ink-soft hover:text-ink">
        <ArrowLeft size={16} /> На главную
      </Link>
      <Logo size="sm" />
      <button
        onClick={() => {
          logout();
          router.push("/");
        }}
        className="text-sm font-medium text-accent hover:underline"
      >
        Выйти ({name})
      </button>
    </header>
  );
}

function GuestGate({
  title,
  desc,
  actionLabel = "Войти",
  onLogin,
}: {
  title: string;
  desc: string;
  actionLabel?: string;
  onLogin: () => void;
}) {
  return (
    <main className="max-w-md mx-auto px-5 py-20 text-center">
      <Logo />
      <h1 className="font-display font-bold text-2xl text-ink mt-6 mb-2">{title}</h1>
      <p className="text-ink-soft mb-6">{desc}</p>
      <button
        onClick={onLogin}
        className="rounded-full bg-accent px-6 py-3 font-semibold text-bg hover:bg-accent-dark transition-colors"
      >
        {actionLabel}
      </button>
      <div className="mt-4">
        <Link href="/" className="text-sm text-ink-faint hover:text-ink">
          ← На главную
        </Link>
      </div>
    </main>
  );
}
