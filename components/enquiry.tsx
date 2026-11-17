"use client";

import {
  createContext,
  useContext,
  useEffect,
  useRef,
  useState,
  type ReactNode,
  type ComponentProps,
  type FormEvent,
} from "react";

import { useLocale } from "./locale";
import { company } from "@/lib/site-config";

const serviceValues = [
  "both",
  "supply",
  "bitumen",
  "commodities",
  "sulfur",
  "diesel",
  "logistics",
  "vehicles",
] as const;
type Service = (typeof serviceValues)[number];
const EnquiryContext = createContext<{
  service: Service;
  setService: (service: Service) => void;
} | null>(null);

export function EnquiryProvider({ children }: { children: ReactNode }) {
  const [service, setService] = useState<Service>("both");
  return (
    <EnquiryContext value={{ service, setService }}>{children}</EnquiryContext>
  );
}

export function EnquiryLink({
  service,
  children,
  ...props
}: { service: Service } & ComponentProps<"a">) {
  const enquiry = useContext(EnquiryContext)!;
  return (
    <a {...props} href="#contact" onClick={() => enquiry.setService(service)}>
      {children}
    </a>
  );
}

type Review = {
  name: string;
  email: string;
  company: string;
  requirement: string;
  service: string;
};

export function EnquiryForm() {
  const { ui } = useLocale();
  const t = ui.form;
  const serviceOptions = serviceValues.map(
    (value) => [value, t.services[value]] as const,
  );
  const { service, setService } = useContext(EnquiryContext)!;
  const [review, setReview] = useState<Review | null>(null);
  const form = useRef<HTMLFormElement>(null);
  const reviewTitle = useRef<HTMLHeadingElement>(null);
  const message = useRef<HTMLTextAreaElement>(null);
  useEffect(() => {
    if (review) reviewTitle.current?.focus();
  }, [review]);

  function preview(event: FormEvent<HTMLFormElement>) {
    event.preventDefault();
    for (const field of event.currentTarget.querySelectorAll<
      HTMLInputElement | HTMLTextAreaElement
    >("[required]")) {
      field.setCustomValidity(field.value.trim() ? "" : t.requiredText);
    }
    if (!event.currentTarget.reportValidity()) return;
    const data = new FormData(event.currentTarget);
    const text = (key: string) => String(data.get(key) || "").trim();
    setReview({
      name: text("name"),
      email: text("email"),
      company: text("company"),
      requirement: text("message"),
      service,
    });
  }
  const currentReview = review?.service === service ? review : null;
  const reviewDetails = currentReview
    ? {
        [t.reviewName]: currentReview.name,
        [t.email]: currentReview.email,
        [t.company]: currentReview.company || t.notProvided,
        [t.reviewService]: t.services[service],
        [t.reviewRequirement]: currentReview.requirement,
      }
    : null;
  const emailBody = reviewDetails
    ? Object.entries(reviewDetails)
        .map(([label, value]) => `${label}: ${value}`)
        .join("\r\n\r\n")
    : null;
  const emailHref = emailBody && company.email
    ? `mailto:${company.email}?subject=${encodeURIComponent(`${company.displayName} — ${t.services[service]}`)}&body=${encodeURIComponent(emailBody)}`
    : null;
  return (
    <div className="enquiry-panel">
      <div className="preview-notice">
        <strong>{t.preview}</strong>
        <p>{t.previewNote}</p>
      </div>
      <form
        id="enquiry-form"
        ref={form}
        onSubmit={preview}
        onInput={(event) => {
          setReview(null);
          const field = event.target as
            | HTMLInputElement
            | HTMLTextAreaElement
            | HTMLSelectElement;
          field.setCustomValidity("");
        }}
      >
        <div className="form-row">
          <div className="field">
            <label htmlFor="name">
              {t.name} <span>{t.required}</span>
            </label>
            <input
              id="name"
              name="name"
              dir="auto"
              autoComplete="name"
              required
              maxLength={120}
            />
          </div>
          <div className="field">
            <label htmlFor="email">
              {t.email} <span>{t.required}</span>
            </label>
            <input
              id="email"
              name="email"
              dir="ltr"
              type="email"
              autoComplete="email"
              spellCheck={false}
              required
              maxLength={200}
            />
          </div>
        </div>
        <div className="form-row">
          <div className="field">
            <label htmlFor="company">
              {t.company} <span>{t.optional}</span>
            </label>
            <input
              id="company"
              name="company"
              dir="auto"
              autoComplete="organization"
              maxLength={160}
            />
          </div>
          <div className="field">
            <label htmlFor="enquiry-type">{t.interested}</label>
            <select
              id="enquiry-type"
              name="service"
              value={service}
              onChange={(event) => {
                setService(event.target.value as Service);
                setReview(null);
              }}
            >
              {serviceOptions.map(([value, label]) => (
                <option value={value} key={value}>
                  {label}
                </option>
              ))}
            </select>
          </div>
        </div>
        <div className="field">
          <label htmlFor="message">
            {t.requirement} <span>{t.required}</span>
          </label>
          <textarea
            ref={message}
            id="message"
            name="message"
            dir="auto"
            rows={4}
            required
            maxLength={5000}
            aria-describedby="message-hint"
          />
          <p id="message-hint" className="field-hint">
            {t.requirementHint}
          </p>
        </div>
        <button
          className="button button-primary review-button"
          type="button"
          onClick={() => form.current?.requestSubmit()}
        >
          {t.review} <span aria-hidden="true">↗</span>
        </button>
      </form>
      {currentReview ? (
        <section
          id="enquiry-review"
          className="enquiry-review"
          aria-labelledby="review-title"
        >
          <h3 id="review-title" ref={reviewTitle} tabIndex={-1}>
            {t.reviewTitle}
          </h3>
          <p>
            <strong>{t.notSent}</strong> {t.disconnected}
          </p>
          <dl id="review-details">
            {Object.entries(reviewDetails!).map(([label, value]) => (
              <div key={label}>
                <dt>{label}</dt>
                <dd>{value}</dd>
              </div>
            ))}
          </dl>
          {emailHref ? (
            <p>
              <a className="button button-primary email-enquiry" href={emailHref}>
                {t.sendEmail} <span aria-hidden="true">↗</span>
              </a>
            </p>
          ) : null}
          <p className="field-hint">{t.emailFallback}</p>
          <button
            type="button"
            className="text-link"
            onClick={() => {
              setReview(null);
              message.current?.focus();
            }}
          >
            {t.edit} <span aria-hidden="true">↑</span>
          </button>
        </section>
      ) : null}
    </div>
  );
}
