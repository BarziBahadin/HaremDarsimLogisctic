"use client";
import Image from "next/image";
import { company } from "@/lib/site-config";
import { useLocale } from "./locale";

export function Wordmark({ variant }: { variant: "header" | "footer" }) {
  const { ui } = useLocale();
  return (
    <a
      className={`wordmark wordmark-${variant}`}
      href="#home"
      aria-label={`${company.displayName} — ${ui.home}`}
      translate="no"
    >
      {company.logo ? (
        <Image
          src={company.logo.src}
          className="brand-logo"
          alt={company.logo.alt || company.displayName}
          width={company.logo.width}
          height={company.logo.height}
          sizes={
            variant === "footer" ? "180px" : "(max-width: 1100px) 44px, 56px"
          }
          loading={variant === "header" ? "eager" : "lazy"}
        />
      ) : null}
      <span className="brand-copy">
        <bdi dir="ltr">{company.displayName}</bdi>
        <span className="wordmark-caption">{ui.tagline}</span>
      </span>
    </a>
  );
}
