"use client";

import { useState, useEffect } from "react";
import { useRouter } from "next/navigation";
import Link from "next/link";
import { ChevronDown, Menu, X, LayoutDashboard, LogOut, Globe, Sun, Moon, UserRound, Hammer } from "lucide-react";
import { Logo } from "./Logo";
import { useAuth } from "@/lib/auth-context";
import { useLanguage, LANGS } from "@/lib/i18n";

// Пункты меню — это якоря на секции одной страницы (плавный скролл),
// а не переходы на отдельные маршруты. label — ключ словаря nav.*
const NAV = [
  { key: "home" as const, href: "/#top", desktopHide: true },
  { key: "how" as const, href: "/#how-it-works" },
  { key: "services" as const, href: "/#services", desktopHide: true },
  { key: "masters" as const, href: "/#masters" },
  { key: "about" as const, href: "/#about" },
  { key: "reviews" as const, href: "/#reviews", desktopHide: true },
  { key: "faq" as const, href: "/#faq" },
];

function DarkModeToggle({ className = "" }: { className?: string }) {
  const { t } = useLanguage();
  const [dark, setDark] = useState(false);

  useEffect(() => {
    setDark(document.documentElement.classList.contains("dark"));
  }, []);

  const toggle = () => {
    const next = !dark;
    setDark(next);
    document.documentElement.classList.toggle("dark", next);
    try {
      localStorage.setItem("ustatop-theme", next ? "dark" : "light");
    } catch {
      /* noop */
    }
  };

  return (
    <button
      onClick={toggle}
      aria-label={t("header", "toggleTheme")}
      className={`h-10 w-10 shrink-0 rounded-full border border-line bg-surface flex items-center justify-center text-ink-soft hover:border-primary/40 hover:text-primary transition-colors ${className}`}
    >
      {dark ? <Sun size={16} /> : <Moon size={16} />}
    </button>
  );
}

function LanguageSwitcher() {
  const { lang, setLang } = useLanguage();
  const [open, setOpen] = useState(false);
  const current = LANGS.find((l) => l.id === lang) ?? LANGS[0];

  return (
    <div className="relative">
      <button
        onClick={() => setOpen((v) => !v)}
        className="hidden md:flex items-center gap-1.5 rounded-full border border-line bg-surface px-3.5 py-2.5 text-sm font-semibold text-ink-soft hover:border-primary/40 transition-colors"
      >
        <Globe size={15} className="text-primary" />
        {current.short}
        <ChevronDown size={14} />
      </button>
      {open && (
        <>
          <div className="fixed inset-0 z-40" onClick={() => setOpen(false)} />
          <div className="animate-menu-pop absolute right-0 top-full mt-2 w-40 rounded-2xl border border-line bg-surface shadow-xl p-1.5 z-50">
            {LANGS.map((l) => (
              <button
                key={l.id}
                onClick={() => {
                  setLang(l.id);
                  setOpen(false);
                }}
                className={`w-full flex items-center justify-between rounded-xl px-3 py-2 text-sm transition-colors ${
                  l.id === lang ? "bg-primary/10 text-primary font-semibold" : "text-ink-soft hover:bg-bg-soft hover:text-ink"
                }`}
              >
                {l.label}
                <span className="text-xs text-ink-faint">{l.short}</span>
              </button>
            ))}
          </div>
        </>
      )}
    </div>
  );
}

function MobileLangRow() {
  const { lang, setLang } = useLanguage();
  return (
    <>
      <div className="flex items-center gap-1.5 flex-1">
        {LANGS.map((l) => (
          <button
            key={l.id}
            onClick={() => setLang(l.id)}
            className={`flex-1 rounded-lg py-2 text-xs font-semibold transition-colors ${
              l.id === lang ? "bg-primary text-bg" : "bg-bg-soft text-ink-soft"
            }`}
          >
            {l.short}
          </button>
        ))}
      </div>
      <DarkModeToggle />
    </>
  );
}

export function Header() {
  const { user, loading, logout } = useAuth();
  const { t } = useLanguage();
  const router = useRouter();
  const [mobileOpen, setMobileOpen] = useState(false);
  const [menuOpen, setMenuOpen] = useState(false);
  const [scrolled, setScrolled] = useState(false);

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 8);
    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  const [authIntro, setAuthIntro] = useState(false);

  return (
    <>
    <div className="fixed top-0 left-0 right-0 z-50 pt-2 pb-1 px-4 sm:px-6 md:px-10 pointer-events-none">
      <header
        className={`pointer-events-auto mx-auto max-w-[820px] w-full rounded-full border transition-all duration-300 ${
          scrolled
            ? "bg-surface/95 backdrop-blur-xl border-line soft-shadow"
            : "bg-surface/90 backdrop-blur-lg border-line/40 soft-shadow"
        }`}
      >
        <div className="relative flex items-center justify-between gap-1.5 px-2.5 sm:px-3 md:px-4 py-1.5">
          <Logo />

          <nav className="hidden lg:flex items-center gap-0 text-[12px] text-ink-soft font-medium min-w-0 max-w-[min(100%,calc(100%-12rem))]">
            {NAV.filter((item) => !item.desktopHide).map((item) => (
              <Link
                key={item.key}
                href={item.href}
                className="whitespace-nowrap px-1.5 xl:px-2 py-1 rounded-full border border-transparent hover:text-ink hover:bg-bg-soft/60 transition-colors"
              >
                {t("nav", item.key)}
              </Link>
            ))}
          </nav>

          <div className="flex items-center gap-2.5 shrink-0">
            <LanguageSwitcher />
            <DarkModeToggle className="hidden sm:flex" />

        {loading ? (
          <div className="h-10 w-10 rounded-full bg-bg-soft border border-line animate-pulse" />
        ) : user ? (
          <div className="relative">
            <button
              onClick={() => setMenuOpen((v) => !v)}
              className="flex items-center gap-2 rounded-full bg-bg-soft border border-line pl-2 pr-3 py-1.5 hover:border-primary/40 transition-colors"
            >
              <span className="h-8 w-8 rounded-full bg-primary text-bg flex items-center justify-center text-xs font-bold shrink-0">
                {user.name.trim().slice(0, 1).toUpperCase() || "U"}
              </span>
              <span className="hidden sm:inline text-sm font-semibold text-ink max-w-[110px] truncate">
                {user.name}
              </span>
              <ChevronDown size={14} className="text-ink-faint" />
            </button>

            {menuOpen && (
              <>
                <div className="fixed inset-0 z-40" onClick={() => setMenuOpen(false)} />
                <div className="animate-menu-pop absolute right-0 top-full mt-2 w-56 rounded-2xl border border-line bg-surface shadow-xl p-2 z-50">
                  <div className="animate-menu-item px-3 py-2 mb-1 border-b border-line">
                    <div className="text-sm font-semibold text-ink truncate">{user.name}</div>
                    <div className="text-xs text-ink-faint">
                      {user.role === "master" ? t("header", "masterAccount") : t("header", "clientAccount")}
                    </div>
                  </div>
                  <button
                    onClick={() => {
                      setMenuOpen(false);
                      router.push(user.role === "master" ? "/cabinet/master" : "/cabinet/client");
                    }}
                    style={{ animationDelay: "40ms" }}
                    className="animate-menu-item w-full flex items-center gap-2.5 rounded-xl px-3 py-2.5 text-sm text-ink hover:bg-bg-soft transition-colors"
                  >
                    <LayoutDashboard size={16} className="text-primary" />
                    {t("header", "cabinet")}
                  </button>
                  <button
                    onClick={() => {
                      setMenuOpen(false);
                      logout();
                      router.push("/");
                    }}
                    style={{ animationDelay: "80ms" }}
                    className="animate-menu-item w-full flex items-center gap-2.5 rounded-xl px-3 py-2.5 text-sm text-accent hover:bg-bg-soft transition-colors"
                  >
                    <LogOut size={16} />
                    {t("header", "logout")}
                  </button>
                </div>
              </>
            )}
          </div>
        ) : (
          <button
            type="button"
            onClick={() => setAuthIntro(true)}
            className="inline-flex items-center justify-center rounded-full bg-primary text-bg hover:bg-primary-dark transition-colors h-10 w-10 sm:w-auto sm:px-4 sm:py-2 gap-1.5 shrink-0"
          >
            <UserRound size={15} />
            <span className="hidden sm:inline">{t("header", "login")}</span>
          </button>
        )}

        <button
          onClick={() => setMobileOpen((v) => !v)}
          aria-label={t("header", "menu")}
          className="lg:hidden h-10 w-10 rounded-full border border-line flex items-center justify-center text-ink-soft"
        >
          {mobileOpen ? <X size={18} /> : <Menu size={18} />}
        </button>
      </div>

      {mobileOpen && (
        <div className="animate-menu-pop lg:hidden absolute top-full left-0 right-0 mt-2 rounded-2xl border border-line bg-surface shadow-xl p-3 z-50 flex flex-col gap-1">
          {NAV.map((item, i) => (
            <Link
              key={item.key}
              href={item.href}
              onClick={() => setMobileOpen(false)}
              style={{ animationDelay: `${i * 35}ms` }}
              className="animate-menu-item px-3 py-2.5 rounded-xl text-sm font-medium text-ink-soft hover:bg-bg-soft hover:text-ink transition-colors"
            >
              {t("nav", item.key)}
            </Link>
          ))}
          <div className="mt-1 pt-2 border-t border-line flex items-center gap-2 px-1">
            <MobileLangRow />
          </div>
        </div>
      )}
      </div>
    </header>
    </div>

    {authIntro && (
      <div
        className="fixed inset-0 z-[60] flex items-center justify-center bg-ink/50 backdrop-blur-sm px-4 animate-fade-in"
        onClick={() => setAuthIntro(false)}
      >
        <div
          className="w-full max-w-md rounded-3xl border border-line bg-surface soft-shadow-lg p-7 sm:p-9 relative animate-fade-up"
          onClick={(e) => e.stopPropagation()}
        >
          <button
            type="button"
            onClick={() => setAuthIntro(false)}
            className="absolute right-4 top-4 h-8 w-8 rounded-full flex items-center justify-center text-ink-faint hover:bg-bg-soft hover:text-ink transition-colors"
            aria-label={t("auth", "close")}
          >
            <X size={18} />
          </button>
          <div className="h-12 w-12 rounded-2xl bg-primary/10 flex items-center justify-center text-primary mb-5">
            <UserRound size={22} />
          </div>
          <h3 className="font-display font-bold text-2xl text-ink mb-2">
            {t("auth", "welcome")}
          </h3>
          <p className="text-sm text-ink-soft leading-relaxed mb-6">
            {t("auth", "brandDesc")}
          </p>
          <button
            type="button"
            onClick={() => {
              setAuthIntro(false);
              router.push("/auth");
            }}
            className="w-full inline-flex items-center justify-center gap-2 rounded-full bg-primary text-bg font-semibold py-3.5 hover:bg-primary-dark transition-colors"
          >
            {t("header", "login")}
          </button>
          <p className="mt-4 text-center text-[11px] text-ink-faint">
            {t("auth", "brandFooter")}
          </p>
        </div>
      </div>
    )}
    </>
  );
}
