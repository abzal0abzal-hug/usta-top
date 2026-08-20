"use client";

import { createContext, useContext, useState, useCallback } from "react";
import { X, Wrench, User as UserIcon, Phone, ArrowLeft, ArrowRight, Sparkles } from "lucide-react";
import { useAuth } from "@/lib/auth-context";
import { createUser, findUserByPhone, normalizePhone, setSessionUserId } from "@/lib/store";
import { SERVICES } from "@/lib/mock-masters";
import { useLanguage } from "@/lib/i18n";

type Step = "closed" | "role" | "phone" | "code" | "masterProfile";
type Role = "client" | "master";

type Ctx = {
  open: () => void;
};

const AuthModalContext = createContext<Ctx | null>(null);

export function useAuthModal() {
  const ctx = useContext(AuthModalContext);
  if (!ctx) throw new Error("useAuthModal must be used inside AuthModalProvider");
  return ctx;
}

const DEFAULT_PHONE = "+998 ";

/** Форматирует ввод телефона как "+998 90 123 45 67", автоматически
 * расставляя пробелы. Код страны можно стереть и вписать заново —
 * форматтер просто группирует то, что реально введено. */
function formatPhoneValue(raw: string): string {
  const hasPlus = raw.trim().startsWith("+");
  const digits = raw.replace(/\D/g, "").slice(0, 12);
  if (!digits) return hasPlus ? "+" : "";
  const groups = [3, 2, 3, 2, 2];
  let i = 0;
  const parts: string[] = [];
  for (const len of groups) {
    if (i >= digits.length) break;
    parts.push(digits.slice(i, i + len));
    i += len;
  }
  return `${hasPlus ? "+" : ""}${parts.join(" ")}`;
}

export function AuthModalProvider({ children }: { children: React.ReactNode }) {
  const { refresh } = useAuth();
  const { t } = useLanguage();

  const [step, setStep] = useState<Step>("closed");
  const [role, setRole] = useState<Role | null>(null);
  const [firstName, setFirstName] = useState("");
  const [lastName, setLastName] = useState("");
  const [phone, setPhone] = useState(DEFAULT_PHONE);
  const [code, setCode] = useState("");
  const [error, setError] = useState("");
  const [isExistingUser, setIsExistingUser] = useState(false);

  const open = useCallback(() => setStep("role"), []);
  const close = useCallback(() => {
    setStep("closed");
    setRole(null);
    setFirstName("");
    setLastName("");
    setPhone(DEFAULT_PHONE);
    setCode("");
    setError("");
    setIsExistingUser(false);
  }, []);

  const fullName = `${firstName.trim()} ${lastName.trim()}`.trim();

  const finishLogin = useCallback(
    (_userId: string, _userRole: Role) => {
      setSessionUserId(_userId);
      refresh();
      close();
      // Остаёмся на текущей странице — без перехода и без новой вкладки
    },
    [refresh, close]
  );

  const handleCodeSubmit = useCallback(() => {
    // Dev-режим: тестовый код 123456 (см. README). Здесь же место для
    // реального вызова SMS-провайдера при подключении бэкенда.
    if (code !== "123456") {
      setError(t("auth", "errCode"));
      return;
    }
    setError("");

    const existing = findUserByPhone(phone);
    if (existing) {
      finishLogin(existing.id, existing.role);
      return;
    }

    if (role === "master") {
      setStep("masterProfile");
      return;
    }

    const user = createUser({ name: fullName, phone, role: "client" });
    finishLogin(user.id, "client");
  }, [code, phone, role, fullName, finishLogin, t]);

  return (
    <AuthModalContext.Provider value={{ open }}>
      {children}

      {step !== "closed" && (
        <div
          className="fixed inset-0 z-50 flex items-end sm:items-center justify-center bg-ink/50 backdrop-blur-sm px-0 sm:px-4 animate-fade-in"
          onClick={close}
        >
          <div
            className="w-full sm:max-w-3xl bg-surface rounded-t-[2rem] sm:rounded-card border border-line shadow-2xl relative animate-[fadeIn_.2s_ease-out] max-h-[92vh] overflow-y-auto sm:overflow-hidden grid sm:grid-cols-[1.05fr_1.3fr]"
            onClick={(e) => e.stopPropagation()}
          >
            <button
              onClick={close}
              aria-label={t("auth", "close")}
              className="absolute right-5 top-5 z-10 h-8 w-8 rounded-full flex items-center justify-center text-ink-faint hover:bg-bg-soft hover:text-ink transition-colors sm:text-bg/70 sm:hover:bg-bg/10 sm:hover:text-bg"
            >
              <X size={18} />
            </button>

            {/* Left brand panel — desktop only, mirrors the reference split-screen layout */}
            <div className="hidden sm:flex relative flex-col justify-between overflow-hidden bg-gradient-to-br from-ink via-primary-dark to-accent-dark p-9 text-bg">
              <div
                className="absolute inset-0 opacity-10"
                style={{
                  backgroundImage: "radial-gradient(currentColor 1.5px, transparent 1.5px)",
                  backgroundSize: "20px 20px",
                }}
              />
              <div className="absolute -top-14 -right-10 h-56 w-56 rounded-full bg-gold/20 blur-3xl animate-float-slow" />
              <div className="absolute -bottom-16 -left-10 h-60 w-60 rounded-full bg-accent-light/25 blur-3xl animate-float-slower" />

              <div className="relative flex items-center gap-2 text-sm font-semibold">
                <span className="h-7 w-7 rounded-lg bg-bg/15 flex items-center justify-center">
                  <Wrench size={14} />
                </span>
                UstaTop
              </div>

              <div className="relative">
                <div className="relative h-16 w-16 rounded-2xl bg-bg/10 border border-bg/20 flex items-center justify-center mb-6 animate-float-slow">
                  <Sparkles size={28} strokeWidth={1.5} />
                </div>
                <h2 className="font-display font-bold text-3xl leading-tight mb-3">
                  {t("auth", "brandTitle")}
                </h2>
                <p className="text-sm text-bg/75 leading-relaxed max-w-xs">
                  {t("auth", "brandDesc")}
                </p>
              </div>

              <div className="relative text-[11px] uppercase tracking-wide text-bg/60 font-medium">
                {t("auth", "brandFooter")}
              </div>
            </div>

            {/* Right form panel */}
            <div className="p-6 sm:p-10 flex flex-col justify-center">
              <StepDots step={step} role={role} />
              <div key={step} className="animate-fade-up">
                {step === "role" && (
                  <RoleStep
                    onSelect={(r) => {
                      setRole(r);
                      setStep("phone");
                    }}
                  />
                )}

                {step === "phone" && (
                  <PhoneStep
                    role={role}
                    firstName={firstName}
                    setFirstName={setFirstName}
                    lastName={lastName}
                    setLastName={setLastName}
                    phone={phone}
                    setPhone={(v) => setPhone(formatPhoneValue(v))}
                    error={error}
                    onBack={() => setStep("role")}
                    onSubmit={() => {
                      if (normalizePhone(phone).length < 9) {
                        setError(t("auth", "errPhone"));
                        return;
                      }
                      const existing = findUserByPhone(phone);
                      setIsExistingUser(!!existing);
                      if (!existing && fullName.length < 2) {
                        setError(t("auth", "errName"));
                        return;
                      }
                      setError("");
                      setStep("code");
                    }}
                  />
                )}

                {step === "code" && (
                  <CodeStep
                    phone={phone}
                    code={code}
                    setCode={setCode}
                    error={error}
                    isExistingUser={isExistingUser}
                    onBack={() => setStep("phone")}
                    onSubmit={handleCodeSubmit}
                  />
                )}

                {step === "masterProfile" && (
                  <MasterProfileStep
                    error={error}
                    onBack={() => setStep("phone")}
                    onSubmit={(profile) => {
                      const user = createUser({
                        name: fullName,
                        phone,
                        role: "master",
                        masterProfile: profile,
                      });
                      finishLogin(user.id, "master");
                    }}
                  />
                )}
              </div>
            </div>
          </div>
        </div>
      )}
    </AuthModalContext.Provider>
  );
}

/** Точки прогресса — как нумерованные шаги "01 02 03" на референс-сайте. */
function StepDots({ step, role }: { step: Step; role: Role | null }) {
  if (step === "closed") return null;
  const order: Step[] = role === "master" ? ["role", "phone", "code", "masterProfile"] : ["role", "phone", "code"];
  const idx = order.indexOf(step);
  if (idx === -1) return null;

  return (
    <div className="flex items-center gap-1.5 mb-6">
      {order.map((s, i) => (
        <span
          key={s}
          className={`h-1.5 rounded-full transition-all duration-300 ${
            i === idx ? "w-8 bg-accent" : i < idx ? "w-4 bg-primary/50" : "w-4 bg-line"
          }`}
        />
      ))}
      <span className="ml-1.5 text-[11px] font-semibold text-ink-faint">
        {idx + 1}/{order.length}
      </span>
    </div>
  );
}

function RoleStep({ onSelect }: { onSelect: (r: Role) => void }) {
  const { t } = useLanguage();
  return (
    <div>
      <h3 className="font-display font-bold text-2xl text-ink mb-1">{t("auth", "welcome")}</h3>
      <p className="text-sm text-ink-soft mb-6">{t("auth", "pickRole")}</p>

      <div className="space-y-3">
        <button
          onClick={() => onSelect("client")}
          className="w-full flex items-center gap-4 rounded-2xl border border-line p-4 text-left hover:border-primary/60 hover:bg-bg-soft hover:-translate-y-0.5 hover:shadow-md transition-all duration-300"
        >
          <span className="h-11 w-11 rounded-xl bg-bg-soft flex items-center justify-center text-primary shrink-0">
            <UserIcon size={20} />
          </span>
          <span>
            <span className="block font-semibold text-ink">{t("auth", "needMaster")}</span>
            <span className="block text-xs text-ink-faint">{t("auth", "needMasterDesc")}</span>
          </span>
        </button>

        <button
          onClick={() => onSelect("master")}
          className="w-full flex items-center gap-4 rounded-2xl border border-line p-4 text-left hover:border-primary/60 hover:bg-bg-soft hover:-translate-y-0.5 hover:shadow-md transition-all duration-300"
        >
          <span className="h-11 w-11 rounded-xl bg-bg-soft flex items-center justify-center text-primary shrink-0">
            <Wrench size={20} />
          </span>
          <span>
            <span className="block font-semibold text-ink">{t("auth", "iAmMaster")}</span>
            <span className="block text-xs text-ink-faint">{t("auth", "iAmMasterDesc")}</span>
          </span>
        </button>
      </div>

      <p className="text-[11px] text-ink-faint mt-5 text-center">
        {t("auth", "hasAccount")}
      </p>
    </div>
  );
}

function PhoneStep({
  role,
  firstName,
  setFirstName,
  lastName,
  setLastName,
  phone,
  setPhone,
  error,
  onBack,
  onSubmit,
}: {
  role: Role | null;
  firstName: string;
  setFirstName: (v: string) => void;
  lastName: string;
  setLastName: (v: string) => void;
  phone: string;
  setPhone: (v: string) => void;
  error: string;
  onBack: () => void;
  onSubmit: () => void;
}) {
  const { t, lang } = useLanguage();
  return (
    <div>
      <button onClick={onBack} className="flex items-center gap-1 text-sm text-ink-faint hover:text-ink mb-4 transition-colors">
        <ArrowLeft size={15} /> {t("auth", "back")}
      </button>
      <h3 className="font-display font-bold text-2xl text-ink mb-1">{t("auth", "phoneTitle")}</h3>
      <p className="text-sm text-ink-soft mb-6">
        {role === "master" ? t("auth", "phoneDescMaster") : t("auth", "phoneDescClient")}
      </p>

      <div className="grid grid-cols-2 gap-3 mb-4">
        <div>
          <label className="block text-xs font-semibold text-ink-soft mb-1.5">{t("auth", "firstName")}</label>
          <div className="flex items-center gap-2 rounded-xl border border-line bg-bg-soft px-4 py-3 focus-within:border-primary/60 transition-colors">
            <UserIcon size={16} className="text-primary shrink-0" />
            <input
              type="text"
              placeholder={lang === "uz" ? "Aziz" : lang === "en" ? "John" : "Азиз"}
              value={firstName}
              onChange={(e) => setFirstName(e.target.value)}
              className="bg-transparent outline-none text-sm text-ink flex-1 min-w-0 placeholder:text-ink-faint"
            />
          </div>
        </div>
        <div>
          <label className="block text-xs font-semibold text-ink-soft mb-1.5">{t("auth", "lastName")}</label>
          <div className="flex items-center gap-2 rounded-xl border border-line bg-bg-soft px-4 py-3 focus-within:border-primary/60 transition-colors">
            <input
              type="text"
              placeholder={lang === "uz" ? "Karimov" : lang === "en" ? "Doe" : "Каримов"}
              value={lastName}
              onChange={(e) => setLastName(e.target.value)}
              className="bg-transparent outline-none text-sm text-ink flex-1 min-w-0 placeholder:text-ink-faint"
            />
          </div>
        </div>
      </div>

      <label className="block text-xs font-semibold text-ink-soft mb-1.5">{t("auth", "phone")}</label>
      <div className="flex items-center gap-2 rounded-xl border border-line bg-bg-soft px-4 py-3 mb-1 focus-within:border-primary/60 transition-colors">
        <Phone size={16} className="text-primary shrink-0" />
        <input
          type="tel"
          inputMode="tel"
          placeholder="+998 90 123 45 67"
          value={phone}
          onChange={(e) => setPhone(e.target.value)}
          onFocus={() => {
            if (!phone) setPhone("+998 ");
          }}
          className="bg-transparent outline-none text-sm text-ink flex-1 placeholder:text-ink-faint tracking-wide"
        />
      </div>
      <p className="text-[11px] text-ink-faint mb-2">
        {t("auth", "phoneHint")}
      </p>
      {error && <p className="text-xs text-accent mb-2">{error}</p>}

      <button
        onClick={onSubmit}
        className="w-full mt-4 inline-flex items-center justify-center gap-2 rounded-xl bg-accent text-bg font-semibold py-3.5 hover:bg-accent-dark hover:scale-[1.01] active:scale-[0.99] transition-all duration-300"
      >
        {t("auth", "getCode")}
        <ArrowRight size={16} />
      </button>
    </div>
  );
}

function CodeStep({
  phone,
  code,
  setCode,
  error,
  isExistingUser,
  onBack,
  onSubmit,
}: {
  phone: string;
  code: string;
  setCode: (v: string) => void;
  error: string;
  isExistingUser: boolean;
  onBack: () => void;
  onSubmit: () => void;
}) {
  const { t } = useLanguage();
  return (
    <div>
      <button onClick={onBack} className="flex items-center gap-1 text-sm text-ink-faint hover:text-ink mb-4 transition-colors">
        <ArrowLeft size={15} /> {t("auth", "back")}
      </button>
      <h3 className="font-display font-bold text-2xl text-ink mb-1">{t("auth", "codeTitle")}</h3>
      <p className="text-sm text-ink-soft mb-6">
        {t("auth", "codeSent")} <span className="text-ink font-medium">{phone || t("auth", "yourNumber")}</span>
        {isExistingUser && t("auth", "existingUser")}
      </p>

      <input
        type="text"
        inputMode="numeric"
        maxLength={6}
        placeholder="123456"
        value={code}
        onChange={(e) => setCode(e.target.value)}
        className="w-full text-center tracking-[0.5em] text-lg rounded-xl border border-line bg-bg-soft px-4 py-3 outline-none text-ink focus:border-primary/60 transition-colors"
      />
      {error && <p className="text-xs text-accent mt-2">{error}</p>}
      <p className="text-[11px] text-ink-faint mt-2">
        {t("auth", "demoCode")} <span className="font-mono">123456</span>
      </p>

      <button
        onClick={onSubmit}
        className="w-full mt-4 inline-flex items-center justify-center gap-2 rounded-xl bg-accent text-bg font-semibold py-3.5 hover:bg-accent-dark hover:scale-[1.01] active:scale-[0.99] transition-all duration-300"
      >
        {t("auth", "confirm")}
        <ArrowRight size={16} />
      </button>
    </div>
  );
}

function MasterProfileStep({
  error,
  onBack,
  onSubmit,
}: {
  error: string;
  onBack: () => void;
  onSubmit: (profile: {
    profession: string;
    city: string;
    priceFrom: string;
    experienceYears: number;
    bio: string;
  }) => void;
}) {
  const { t, lang } = useLanguage();
  const [profession, setProfession] = useState(SERVICES[0].id);
  const [priceFrom, setPriceFrom] = useState("");
  const [experienceYears, setExperienceYears] = useState("");
  const [bio, setBio] = useState("");
  const [localError, setLocalError] = useState("");

  return (
    <div>
      <button onClick={onBack} className="flex items-center gap-1 text-sm text-ink-faint hover:text-ink mb-4 transition-colors">
        <ArrowLeft size={15} /> {t("auth", "back")}
      </button>
      <h3 className="font-display font-bold text-2xl text-ink mb-1">{t("auth", "profileTitle")}</h3>
      <p className="text-sm text-ink-soft mb-6">{t("auth", "profileDesc")}</p>

      <label className="block text-xs font-semibold text-ink-soft mb-1.5">{t("auth", "specialty")}</label>
      <select
        value={profession}
        onChange={(e) => setProfession(e.target.value)}
        className="w-full rounded-xl border border-line bg-bg-soft px-4 py-3 mb-4 text-sm text-ink outline-none focus:border-primary/60 transition-colors"
      >
        {SERVICES.map((s) => (
          <option key={s.id} value={s.id}>
            {t("services", s.id as any)}
          </option>
        ))}
      </select>

      <label className="block text-xs font-semibold text-ink-soft mb-1.5">{t("auth", "priceFrom")}</label>
      <input
        type="text"
        placeholder="100 000"
        value={priceFrom}
        onChange={(e) => setPriceFrom(e.target.value)}
        className="w-full rounded-xl border border-line bg-bg-soft px-4 py-3 mb-4 text-sm text-ink outline-none placeholder:text-ink-faint focus:border-primary/60 transition-colors"
      />

      <label className="block text-xs font-semibold text-ink-soft mb-1.5">{t("auth", "experience")}</label>
      <input
        type="number"
        min={0}
        placeholder="3"
        value={experienceYears}
        onChange={(e) => setExperienceYears(e.target.value)}
        className="w-full rounded-xl border border-line bg-bg-soft px-4 py-3 mb-4 text-sm text-ink outline-none placeholder:text-ink-faint focus:border-primary/60 transition-colors"
      />

      <label className="block text-xs font-semibold text-ink-soft mb-1.5">{t("auth", "bio")}</label>
      <textarea
        placeholder={t("auth", "bioPlaceholder")}
        value={bio}
        onChange={(e) => setBio(e.target.value)}
        rows={3}
        className="w-full rounded-xl border border-line bg-bg-soft px-4 py-3 mb-1 text-sm text-ink outline-none placeholder:text-ink-faint focus:border-primary/60 resize-none transition-colors"
      />
      {(localError || error) && <p className="text-xs text-accent mt-2">{localError || error}</p>}

      <button
        onClick={() => {
          if (!priceFrom.trim()) {
            setLocalError(t("auth", "errPrice"));
            return;
          }
          setLocalError("");
          onSubmit({
            profession,
            city: "Ташкент",
            priceFrom: priceFrom.trim(),
            experienceYears: Number(experienceYears) || 0,
            bio: bio.trim(),
          });
        }}
        className="w-full mt-4 rounded-xl bg-primary text-bg font-semibold py-3.5 hover:bg-primary-dark hover:scale-[1.01] active:scale-[0.99] transition-all duration-300"
      >
        Завершить регистрацию
      </button>
    </div>
  );
}
