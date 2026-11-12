"use client";
import Image from "next/image";
import { company } from "@/lib/site-config";
import { useLocale } from "./locale";

export function Wordmark() {
  const { ui } = useLocale();
  return (
    <a
      className="wordmark"
      href="#home"
      aria-label={`${company.displayName} — ${ui.home}`}
      translate="no"
    >
      {company.logo ? (
        <Image
          src={company.logo.src}
          alt={company.logo.alt || company.displayName}
          width={210}
          height={55}
        />
      ) : (
        <>
          <bdi dir="ltr">{company.displayName}</bdi>
          <span className="wordmark-caption">{ui.tagline}</span>
        </>
      )}
    </a>
  );
}
