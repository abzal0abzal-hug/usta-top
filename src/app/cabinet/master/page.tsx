"use client";

import { useEffect, useState } from "react";
import Link from "next/link";
import { useRouter } from "next/navigation";
import { ArrowLeft, CheckCircle2, Clock, Wallet, TrendingUp, Receipt } from "lucide-react";
import { Bar, BarChart, ResponsiveContainer, Tooltip, XAxis } from "recharts";
import { useAuth } from "@/lib/auth-context";
import { Logo } from "@/components/Logo";
import { SERVICES } from "@/lib/mock-masters";
import {
  getOpenRequestsForProfession,
  getRequestsForMaster,
  getMasterEarnings,
  updateRequest,
  updateUser,
  ServiceRequest,
  MasterEarningsStats,
} from "@/lib/store";

function formatMoney(n: number) {
  return n.toLocaleString("ru-RU") + " сум";
}

function formatDate(ts: number) {
  return new Date(ts).toLocaleString("ru-RU", {
    day: "2-digit",
    month: "2-digit",
    hour: "2-digit",
    minute: "2-digit",
  });
}

export default function MasterCabinetPage() {
  const { user, loading, refresh } = useAuth();
    const router = useRouter();

  const [profession, setProfession] = useState("");
  const [priceFrom, setPriceFrom] = useState("");
  const [experienceYears, setExperienceYears] = useState("");
  const [bio, setBio] = useState("");
  const [savedTick, setSavedTick] = useState(false);

  const [openRequests, setOpenRequests] = useState<ServiceRequest[]>([]);
  const [myRequests, setMyRequests] = useState<ServiceRequest[]>([]);
  const [earnings, setEarnings] = useState<MasterEarningsStats>({
    totalEarned: 0,
    completedCount: 0,
    averageCheck: 0,
    last7Days: [],
  });
  const [priceDrafts, setPriceDrafts] = useState<Record<string, string>>({});

  useEffect(() => {
    if (user?.masterProfile) {
      // eslint-disable-next-line react-hooks/set-state-in-effect -- заполняем форму данными из профиля при их появлении
      setProfession(user.masterProfile.profession);
      setPriceFrom(user.masterProfile.priceFrom);
      setExperienceYears(String(user.masterProfile.experienceYears || ""));
      setBio(user.masterProfile.bio);
    }
  }, [user]);

  const refreshRequests = () => {
    if (!user?.masterProfile) return;
    setOpenRequests(getOpenRequestsForProfession(user.masterProfile.profession));
    setMyRequests(getRequestsForMaster(user.id));
    setEarnings(getMasterEarnings(user.id));
  };

  useEffect(() => {
    // eslint-disable-next-line react-hooks/set-state-in-effect -- подгружаем заявки/заработок из хранилища при смене пользователя
    refreshRequests();
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [user]);

  if (loading) return null;

  if (!user) {
    return (
      <GuestGate
        title="Войдите, чтобы открыть личный кабинет"
        desc="Здесь мастера видят заявки от клиентов и ведут профиль."
        onLogin={open}
      />
    );
  }

  if (user.role !== "master") {
    return (
      <GuestGate
        title="Этот раздел для мастеров"
        desc="Ваш аккаунт зарегистрирован как клиент."
        actionLabel="Перейти в кабинет клиента"
        onLogin={() => router.push("/cabinet/client")}
      />
    );
  }

  const saveProfile = () => {
    updateUser(user.id, {
      masterProfile: {
        profession,
        city: "Ташкент",
        priceFrom,
        experienceYears: Number(experienceYears) || 0,
        bio,
      },
    });
    refresh();
    setSavedTick(true);
    setTimeout(() => setSavedTick(false), 2000);
    refreshRequests();
  };

  const accepted = myRequests.filter((r) => r.status === "accepted");
  const done = myRequests.filter((r) => r.status === "done");

  return (
    <main className="max-w-6xl mx-auto px-4 sm:px-6 md:px-8 py-8">
      <CabinetHeader name={user.name} />

      <h1 className="font-display font-bold text-3xl text-ink mt-6 mb-1">
        Здравствуйте, {user.name}!
      </h1>
      <p className="text-ink-soft mb-8">Управляйте профилем и заявками от клиентов.</p>

      <div className="grid sm:grid-cols-2 lg:grid-cols-4 gap-4 mb-6">
        <StatCard icon={<Clock size={18} />} value={openRequests.length} label="Новых заявок" />
        <StatCard icon={<Wallet size={18} />} value={accepted.length} label="В работе" />
        <StatCard icon={<CheckCircle2 size={18} />} value={done.length} label="Завершено" />
        <StatCard
          icon={<TrendingUp size={18} />}
          value={formatMoney(earnings.totalEarned)}
          label="Заработано всего"
          highlight
        />
      </div>

      <div className="rounded-card bg-surface border border-line p-6 mb-6">
        <div className="flex items-center justify-between flex-wrap gap-3 mb-4">
          <h2 className="font-display font-semibold text-lg text-ink">Заработок за 7 дней</h2>
          <div className="flex items-center gap-2 text-xs text-ink-faint">
            <Receipt size={14} className="text-primary" />
            Средний чек: <span className="font-semibold text-ink">{formatMoney(earnings.averageCheck)}</span>
          </div>
        </div>
        {earnings.totalEarned === 0 ? (
          <p className="text-sm text-ink-faint">
            Пока нет завершённых заказов с указанной суммой — заработок появится здесь
            автоматически после первой закрытой заявки.
          </p>
        ) : (
          <div className="h-48">
            <ResponsiveContainer width="100%" height="100%">
              <BarChart data={earnings.last7Days} margin={{ top: 8, right: 8, left: 8, bottom: 0 }}>
                <XAxis
                  dataKey="label"
                  tick={{ fontSize: 12, fill: "#8a7c65" }}
                  axisLine={{ stroke: "#e8dfc3" }}
                  tickLine={false}
                />
                <Tooltip
                  formatter={(value: number) => [formatMoney(value), "Заработано"]}
                  contentStyle={{
                    borderRadius: 12,
                    border: "1px solid #e8dfc3",
                    fontSize: 12,
                  }}
                />
                <Bar dataKey="amount" fill="#ea5b0c" radius={[6, 6, 0, 0]} />
              </BarChart>
            </ResponsiveContainer>
          </div>
        )}
      </div>

      <div className="grid lg:grid-cols-5 gap-6">
        {/* Profile */}
        <section className="lg:col-span-2 rounded-card bg-surface border border-line p-6 h-fit">
          <h2 className="font-display font-semibold text-lg text-ink mb-4">Профиль мастера</h2>

          <label className="block text-xs font-semibold text-ink-soft mb-1.5">Специализация</label>
          <select
            value={profession}
            onChange={(e) => setProfession(e.target.value)}
            className="w-full rounded-xl border border-line bg-bg-soft px-4 py-3 mb-4 text-sm text-ink outline-none focus:border-primary/60"
          >
            {SERVICES.map((s) => (
              <option key={s.id} value={s.id}>
                {s.label}
              </option>
            ))}
          </select>

          <label className="block text-xs font-semibold text-ink-soft mb-1.5">Цена от (сум)</label>
          <input
            value={priceFrom}
            onChange={(e) => setPriceFrom(e.target.value)}
            className="w-full rounded-xl border border-line bg-bg-soft px-4 py-3 mb-4 text-sm text-ink outline-none focus:border-primary/60"
          />

          <label className="block text-xs font-semibold text-ink-soft mb-1.5">Опыт (лет)</label>
          <input
            type="number"
            min={0}
            value={experienceYears}
            onChange={(e) => setExperienceYears(e.target.value)}
            className="w-full rounded-xl border border-line bg-bg-soft px-4 py-3 mb-4 text-sm text-ink outline-none focus:border-primary/60"
          />

          <label className="block text-xs font-semibold text-ink-soft mb-1.5">О себе</label>
          <textarea
            value={bio}
            onChange={(e) => setBio(e.target.value)}
            rows={3}
            className="w-full rounded-xl border border-line bg-bg-soft px-4 py-3 mb-4 text-sm text-ink outline-none focus:border-primary/60 resize-none"
          />

          <button
            onClick={saveProfile}
            className="w-full rounded-xl bg-primary text-bg font-semibold py-3 hover:bg-primary-dark transition-colors"
          >
            Сохранить профиль
          </button>
          {savedTick && <p className="text-xs text-primary mt-2 text-center">Сохранено!</p>}
        </section>

        {/* Requests */}
        <section className="lg:col-span-3 space-y-6">
          <div className="rounded-card bg-surface border border-line p-6">
            <h2 className="font-display font-semibold text-lg text-ink mb-4">
              Новые заявки по вашей специализации
            </h2>
            {openRequests.length === 0 ? (
              <p className="text-sm text-ink-faint">Пока нет новых заявок в вашей категории.</p>
            ) : (
              <div className="space-y-3">
                {openRequests.map((r) => (
                  <RequestRow
                    key={r.id}
                    r={r}
                    action={
                      <button
                        onClick={() => {
                          updateRequest(r.id, { masterId: user.id, masterName: user.name, status: "accepted" });
                          refreshRequests();
                        }}
                        className="shrink-0 rounded-full bg-accent text-bg text-xs font-semibold px-4 py-2 hover:bg-accent-dark transition-colors"
                      >
                        Взять в работу
                      </button>
                    }
                  />
                ))}
              </div>
            )}
          </div>

          <div className="rounded-card bg-surface border border-line p-6">
            <h2 className="font-display font-semibold text-lg text-ink mb-4">В работе</h2>
            {accepted.length === 0 ? (
              <p className="text-sm text-ink-faint">Нет заявок в работе.</p>
            ) : (
              <div className="space-y-3">
                {accepted.map((r) => (
                  <RequestRow
                    key={r.id}
                    r={r}
                    action={
                      <div className="flex items-center gap-2 shrink-0">
                        <input
                          type="number"
                          min={0}
                          inputMode="numeric"
                          placeholder="Сумма, сум"
                          value={priceDrafts[r.id] ?? ""}
                          onChange={(e) =>
                            setPriceDrafts((prev) => ({ ...prev, [r.id]: e.target.value }))
                          }
                          className="w-28 rounded-full border border-line bg-bg-soft px-3 py-2 text-xs text-ink outline-none focus:border-primary/60"
                        />
                        <button
                          onClick={() => {
                            const entered = Number(priceDrafts[r.id]);
                            updateRequest(r.id, {
                              status: "done",
                              completedAt: Date.now(),
                              price: entered > 0 ? entered : undefined,
                            });
                            setPriceDrafts((prev) => {
                              const next = { ...prev };
                              delete next[r.id];
                              return next;
                            });
                            refreshRequests();
                          }}
                          className="rounded-full bg-primary text-bg text-xs font-semibold px-4 py-2 hover:bg-primary-dark transition-colors"
                        >
                          Завершить
                        </button>
                      </div>
                    }
                  />
                ))}
              </div>
            )}
          </div>

          {done.length > 0 && (
            <div className="rounded-card bg-surface border border-line p-6">
              <h2 className="font-display font-semibold text-lg text-ink mb-4">Завершённые</h2>
              <div className="space-y-3">
                {done.map((r) => (
                  <RequestRow key={r.id} r={r} />
                ))}
              </div>
            </div>
          )}
        </section>
      </div>
    </main>
  );
}

function RequestRow({ r, action }: { r: ServiceRequest; action?: React.ReactNode }) {
  return (
    <div className="flex items-start gap-3 rounded-xl border border-line p-3">
      {r.photo && (
        // eslint-disable-next-line @next/next/no-img-element
        <img src={r.photo} alt="" className="h-14 w-14 rounded-lg object-cover shrink-0" />
      )}
      <div className="flex-1 min-w-0">
        <div className="flex items-center gap-2 flex-wrap">
          <span className="font-semibold text-sm text-ink">
            {SERVICES.find((s) => s.id === r.category)?.label ?? r.category}
          </span>
          {typeof r.price === "number" && (
            <span className="text-[11px] font-semibold px-2 py-0.5 rounded-full bg-primary/10 text-primary">
              {formatMoney(r.price)}
            </span>
          )}
        </div>
        <p className="text-sm text-ink-soft mt-0.5">{r.description}</p>
        <p className="text-xs text-ink-faint mt-1">
          {formatDate(r.createdAt)} · клиент: {r.clientName} · {r.clientPhone}
        </p>
      </div>
      {action}
    </div>
  );
}

function StatCard({
  icon,
  value,
  label,
  highlight,
}: {
  icon: React.ReactNode;
  value: number | string;
  label: string;
  highlight?: boolean;
}) {
  return (
    <div
      className={`rounded-card border p-5 flex items-center gap-3 ${
        highlight ? "bg-primary text-bg border-primary" : "bg-surface border-line"
      }`}
    >
      <div
        className={`h-11 w-11 rounded-xl flex items-center justify-center shrink-0 ${
          highlight ? "bg-bg/15" : "bg-bg-soft text-primary"
        }`}
      >
        {icon}
      </div>
      <div className="min-w-0">
        <div className="font-display font-bold text-lg leading-none truncate">{value}</div>
        <div className={`text-xs mt-1 ${highlight ? "text-bg/80" : "text-ink-faint"}`}>{label}</div>
      </div>
    </div>
  );
}

function CabinetHeader({ name }: { name: string }) {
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
