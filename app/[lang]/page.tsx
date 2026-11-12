import { notFound } from "next/navigation";
import { isLocale } from "@/lib/locales";
import CompanyPage from "@/components/company-page";

export default async function Page({
  params,
}: {
  params: Promise<{ lang: string }>;
}) {
  const { lang } = await params;
  if (!isLocale(lang)) notFound();
  return <CompanyPage locale={lang} />;
}
