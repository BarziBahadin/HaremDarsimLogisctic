import type { Metadata, Viewport } from "next";
import type { ReactNode } from "react";
import { notFound } from "next/navigation";
import localFont from "next/font/local";
import { company } from "@/lib/site-config";
import { getDictionary } from "@/lib/dictionaries";
import { isLocale, locales } from "@/lib/locales";
import "@ui-sdk/core/web.css";
import "../globals.css";

const geistFont = localFont({
  src: "../fonts/geist.ttf",
  weight: "100 900",
  display: "swap",
  variable: "--font-geist",
});

const arabicFont = localFont({
  src: "../fonts/noto-sans-arabic.woff2",
  weight: "100 900",
  display: "swap",
  variable: "--font-arabic",
  preload: false,
});

export function generateStaticParams() {
  return locales.map((lang) => ({ lang }));
}
export const dynamicParams = false;
export const viewport: Viewport = { themeColor: "#101010" };

export async function generateMetadata({
  params,
}: {
  params: Promise<{ lang: string }>;
}): Promise<Metadata> {
  const { lang } = await params;
  if (!isLocale(lang)) notFound();
  const copy = getDictionary(lang);
  return {
    title: `${company.displayName} | ${copy.meta.title}`,
    description: copy.meta.description,
    robots: { index: false, follow: false },
    icons: { icon: company.logo?.src || "data:," },
  };
}

export default async function RootLayout({
  children,
  params,
}: {
  children: ReactNode;
  params: Promise<{ lang: string }>;
}) {
  const { lang } = await params;
  if (!isLocale(lang)) notFound();
  return (
    <html
      lang={lang}
      dir={lang === "ar" ? "rtl" : "ltr"}
      className={`${geistFont.variable} ${lang === "ar" ? arabicFont.variable : ""}`}
    >
      <body>{children}</body>
    </html>
  );
}
