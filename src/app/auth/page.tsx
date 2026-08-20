"use client";

import { useState, useCallback } from "react";
import { useRouter } from "next/navigation";
import Link from "next/link";
import { Wrench, User as UserIcon, Phone, ArrowLeft, ArrowRight, Sparkles } from "lucide-react";
import { useAuth } from "@/lib/auth-context";
import { createUser, findUserByPhone, normalizePhone, setSessionUserId } from "@/lib/store";
import { useLanguage } from "@/lib/i18n";
import { Logo } from "@/components/Logo";

type Step = "role" | "phone" | "code" | "masterProfile";
type Role = "client" | "master";

const DEFAULT_PHONE = "+998 ";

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

export default function AuthPage() {
  const { refresh } = useAuth();
  const router = useRouter();
  const { t } = useLanguage();

  const [step, setStep] = useState<Step>("role");
  const [role, setRole] = useState<Role | null>(null);
  const [firstName, setFirstName] = useState("");
  const [lastName, setLastName] = useState("");
  const [phone, setPhone] = useState(DEFAULT_PHONE);
  const [code, setCode] = useState("");
  const [error, setError] = useState("");
  const [isExistingUser, setIsExistingUser] = useState(false);
  const [priceFrom, setPriceFrom] = useState("");
  const [bio, setBio] = useState("");

  const fullName = `${firstName.trim()} ${lastName.trim()}`.trim();

  const finishLogin = useCallback(
    (userId: string, userRole: Role) => {
      setSessionUserId(userId);
      refresh();
      router.push(userRole === "master" ? "/cabinet/master" : "/cabinet/client");
    },
    [refresh, router]
  );

  const handleCodeSubmit = () => {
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
  };

  return (
    <div className="min-h-screen bg-bg flex flex-col">
      <div className="page-shell py-6 flex items-center justify-between">
        <Logo />
        <Link href="/" className="text-sm font-medium text-ink-soft hover:text-ink transition-colors">
          {t("common", "backHome")}
        </Link>
      </div>

      <div className="flex-1 flex items-center justify-center px-4 pb-16">
        <div className="w-full max-w-5xl grid lg:grid-cols-[1.05fr_1.2fr] rounded-3xl border border-line bg-surface shadow-xl overflow-hidden min-h-[520px]">
          {/* Left brand panel */}
          <div className="hidden lg:flex relative flex-col justify-between overflow-hidden bg-gradient-to-br from-ink via-[#721E1E] to-primary-dark p-10 text-bg">
            <div
              className="absolute inset-0 opacity-10"
              style={{
                backgroundImage: "radial-gradient(currentColor 1.5px, transparent 1.5px)",
                backgroundSize: "20px 20px",
              }}
            />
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
              <h1 className="font-display font-bold text-3xl leading-tight mb-3">
                {t("auth", "brandTitle")}
              </h1>
              <p className="text-sm text-bg/75 leading-relaxed max-w-xs">{t("auth", "brandDesc")}</p>
            </div>
            <div className="relative text-[11px] uppercase tracking-wide text-bg/60 font-medium">
              {t("auth", "brandFooter")}
            </div>
          </div>

          {/* Form */}
          <div className="p-6 sm:p-10 flex flex-col justify-center">
            {step === "role" && (
              <div className="animate-fade-up">
                <h2 className="font-display font-bold text-2xl text-ink mb-1">{t("auth", "welcome")}</h2>
                <p className="text-sm text-ink-soft mb-6">{t("auth", "pickRole")}</p>
                <div className="space-y-3">
                  <button
                    onClick={() => {
                      setRole("client");
                      setStep("phone");
                    }}
                    className="w-full flex items-center gap-4 rounded-2xl border border-line p-4 text-left hover:border-primary/50 hover:bg-bg-soft transition-all"
                  >
                    <span className="h-11 w-11 rounded-xl bg-bg-soft flex items-center justify-center text-primary">
                      <UserIcon size={20} />
                    </span>
                    <span>
                      <span className="block font-semibold text-ink">{t("auth", "needMaster")}</span>
                      <span className="block text-xs text-ink-faint">{t("auth", "needMasterDesc")}</span>
                    </span>
                  </button>
                  <button
                    onClick={() => {
                      setRole("master");
                      setStep("phone");
                    }}
                    className="w-full flex items-center gap-4 rounded-2xl border border-line p-4 text-left hover:border-primary/50 hover:bg-bg-soft transition-all"
                  >
                    <span className="h-11 w-11 rounded-xl bg-bg-soft flex items-center justify-center text-primary">
                      <Wrench size={20} />
                    </span>
                    <span>
                      <span className="block font-semibold text-ink">{t("auth", "iAmMaster")}</span>
                      <span className="block text-xs text-ink-faint">{t("auth", "iAmMasterDesc")}</span>
                    </span>
                  </button>
                </div>
              </div>
            )}

            {step === "phone" && (
              <div className="animate-fade-up">
                <button
                  onClick={() => setStep("role")}
                  className="flex items-center gap-1 text-sm text-ink-faint hover:text-ink mb-4"
                >
                  <ArrowLeft size={15} /> {t("auth", "back")}
                </button>
                <h2 className="font-display font-bold text-2xl text-ink mb-1">{t("auth", "phoneTitle")}</h2>
                <p className="text-sm text-ink-soft mb-6">
                  {role === "master" ? t("auth", "iAmMaster") : t("auth", "needMaster")}
                </p>
                <div className="grid grid-cols-2 gap-3 mb-4">
                  <div>
                    <label className="block text-xs font-semibold text-ink-soft mb-1.5">Имя</label>
                    <input
                      className="w-full rounded-xl border border-line bg-bg-soft px-4 py-3 text-sm outline-none focus:border-primary/50"
                      value={firstName}
                      onChange={(e) => setFirstName(e.target.value)}
                      placeholder="Азиз"
                    />
                  </div>
                  <div>
                    <label className="block text-xs font-semibold text-ink-soft mb-1.5">Фамилия</label>
                    <input
                      className="w-full rounded-xl border border-line bg-bg-soft px-4 py-3 text-sm outline-none focus:border-primary/50"
                      value={lastName}
                      onChange={(e) => setLastName(e.target.value)}
                      placeholder="Каримов"
                    />
                  </div>
                </div>
                <label className="block text-xs font-semibold text-ink-soft mb-1.5">Телефон</label>
                <div className="flex items-center gap-2 rounded-xl border border-line bg-bg-soft px-4 py-3 mb-2">
                  <Phone size={16} className="text-primary" />
                  <input
                    className="bg-transparent outline-none text-sm flex-1"
                    value={phone}
                    onChange={(e) => setPhone(formatPhoneValue(e.target.value))}
                  />
                </div>
                {error && <p className="text-xs text-primary mb-2">{error}</p>}
                <button
                  onClick={() => {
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
                  className="w-full mt-4 inline-flex items-center justify-center gap-2 rounded-xl bg-primary text-bg font-semibold py-3.5 hover:bg-primary-dark transition-colors"
                >
                  {t("auth", "getCode")} <ArrowRight size={16} />
                </button>
              </div>
            )}

            {step === "code" && (
              <div className="animate-fade-up">
                <button
                  onClick={() => setStep("phone")}
                  className="flex items-center gap-1 text-sm text-ink-faint hover:text-ink mb-4"
                >
                  <ArrowLeft size={15} /> {t("auth", "back")}
                </button>
                <h2 className="font-display font-bold text-2xl text-ink mb-1">{t("auth", "codeTitle")}</h2>
                <p className="text-sm text-ink-soft mb-6">
                  SMS → {phone}
                  {isExistingUser ? t("auth", "existingUser") : ""}
                </p>
                <input
                  className="w-full text-center tracking-[0.5em] text-lg rounded-xl border border-line bg-bg-soft px-4 py-3 outline-none focus:border-primary/50"
                  maxLength={6}
                  value={code}
                  onChange={(e) => setCode(e.target.value)}
                  placeholder="123456"
                />
                {error && <p className="text-xs text-primary mt-2">{error}</p>}
                <p className="text-[11px] text-ink-faint mt-2">Демо-код: 123456</p>
                <button
                  onClick={handleCodeSubmit}
                  className="w-full mt-4 inline-flex items-center justify-center gap-2 rounded-xl bg-primary text-bg font-semibold py-3.5 hover:bg-primary-dark transition-colors"
                >
                  {t("auth", "confirm")} <ArrowRight size={16} />
                </button>
              </div>
            )}

            {step === "masterProfile" && (
              <div className="animate-fade-up">
                <button
                  onClick={() => setStep("code")}
                  className="flex items-center gap-1 text-sm text-ink-faint hover:text-ink mb-4"
                >
                  <ArrowLeft size={15} /> {t("auth", "back")}
                </button>
                <h2 className="font-display font-bold text-2xl text-ink mb-4">Профиль мастера</h2>
                <label className="block text-xs font-semibold text-ink-soft mb-1.5">Цена от</label>
                <input
                  className="w-full rounded-xl border border-line bg-bg-soft px-4 py-3 text-sm mb-3 outline-none"
                  value={priceFrom}
                  onChange={(e) => setPriceFrom(e.target.value)}
                  placeholder="80000"
                />
                <label className="block text-xs font-semibold text-ink-soft mb-1.5">О себе</label>
                <textarea
                  className="w-full rounded-xl border border-line bg-bg-soft px-4 py-3 text-sm mb-3 outline-none min-h-[80px]"
                  value={bio}
                  onChange={(e) => setBio(e.target.value)}
                />
                <button
                  onClick={() => {
                    if (!priceFrom) {
                      setError("Укажите цену");
                      return;
                    }
                    const user = createUser({
                      name: fullName,
                      phone,
                      role: "master",
                      masterProfile: {
                        profession: "plumbing",
                        priceFrom: String(priceFrom || "0"),
                        bio,
                        city: "Ташкент",
                        experienceYears: 1,
                      },
                    });
                    finishLogin(user.id, "master");
                  }}
                  className="w-full mt-2 rounded-xl bg-primary text-bg font-semibold py-3.5 hover:bg-primary-dark transition-colors"
                >
                  {t("auth", "confirm")}
                </button>
                {error && <p className="text-xs text-primary mt-2">{error}</p>}
              </div>
            )}
          </div>
        </div>
      </div>
    </div>
  );
}
