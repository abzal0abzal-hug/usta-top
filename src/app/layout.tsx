import type { Metadata } from "next";
import { Spectral, Manrope } from "next/font/google";
import "./globals.css";
import { AuthModalProvider } from "@/components/AuthModalProvider";
import { AuthProvider } from "@/lib/auth-context";
import { LanguageProvider } from "@/lib/i18n";

// Spectral: warm contrast serif with full Cyrillic support (Fraunces is Latin-only
// and would silently fall back to a system font for Russian headings).
const spectral = Spectral({
  subsets: ["latin", "cyrillic"],
  weight: ["400", "600", "700", "800"],
  variable: "--font-spectral",
  display: "swap",
});

const manrope = Manrope({
  subsets: ["latin", "cyrillic"],
  weight: ["400", "500", "600", "700", "800"],
  variable: "--font-manrope",
  display: "swap",
});

export const metadata: Metadata = {
  title: "UstaTop — Любая поломка решается просто",
  description:
    "Сфотографируй проблему — получи диагноз и найди проверенного мастера рядом.",
  icons: {
    icon: [
      { url: "/favicon.ico", sizes: "any" },
      { url: "/icon.png", type: "image/png", sizes: "192x192" },
      { url: "/brand/favicon.png", type: "image/png", sizes: "512x512" },
    ],
    apple: "/apple-touch-icon.png",
    shortcut: "/favicon.ico",
  },
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="ru" className={`${spectral.variable} ${manrope.variable} scroll-smooth`}>
      <head>
        {/* Ставим класс тёмной темы до отрисовки, чтобы не было "мигания" светлой темы */}
        <script
          dangerouslySetInnerHTML={{
            __html: `try{var t=localStorage.getItem('ustatop-theme');if(t==='dark'||(!t&&window.matchMedia('(prefers-color-scheme: dark)').matches)){document.documentElement.classList.add('dark')}}catch(e){}`,
          }}
        />
      </head>
      <body className="bg-bg text-ink antialiased relative">
        <div className="site-bg" aria-hidden />
        <LanguageProvider>
          <AuthProvider>
            <AuthModalProvider>{children}</AuthModalProvider>
          </AuthProvider>
        </LanguageProvider>
      </body>
    </html>
  );
}
