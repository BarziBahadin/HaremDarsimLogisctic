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
import { Button } from "@ui-sdk/react/button";
import { Field, FieldDescription, FieldLabel } from "@ui-sdk/react/field";
import { Input } from "@ui-sdk/react/input";
import {
  Select,
  SelectContent,
  SelectItem,
  SelectItemIndicator,
  SelectTrigger,
  SelectValue,
} from "@ui-sdk/react/select";
import { Textarea } from "@ui-sdk/react/textarea";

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
    <Button
      render={<a {...props} href="#contact" />}
      onClick={() => enquiry.setService(service)}
    >
      {children}
    </Button>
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

  function invalidateReview() {
    setReview(null);
    for (const field of form.current?.querySelectorAll<
      HTMLInputElement | HTMLTextAreaElement
    >("[required]") ?? []) {
      field.setCustomValidity("");
    }
  }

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
      <form id="enquiry-form" ref={form} onSubmit={preview}>
        <div className="form-row">
          <Field className="field">
            <FieldLabel render={<label htmlFor="name" />}>
              {t.name} <span>{t.required}</span>
            </FieldLabel>
            <Input
              id="name"
              name="name"
              dir="auto"
              autoComplete="name"
              required
              maxLength={120}
              onValueChange={invalidateReview}
            />
          </Field>
          <Field className="field">
            <FieldLabel render={<label htmlFor="email" />}>
              {t.email} <span>{t.required}</span>
            </FieldLabel>
            <Input
              id="email"
              name="email"
              dir="ltr"
              type="email"
              autoComplete="email"
              spellCheck={false}
              required
              maxLength={200}
              onValueChange={invalidateReview}
            />
          </Field>
        </div>
        <div className="form-row">
          <Field className="field">
            <FieldLabel render={<label htmlFor="company" />}>
              {t.company} <span>{t.optional}</span>
            </FieldLabel>
            <Input
              id="company"
              name="company"
              dir="auto"
              autoComplete="organization"
              maxLength={160}
              onValueChange={invalidateReview}
            />
          </Field>
          <Field className="field">
            <FieldLabel render={<label htmlFor="enquiry-type" />}>{t.interested}</FieldLabel>
            <Select
              items={serviceOptions.map(([value, label]) => ({ value, label }))}
              name="service"
              value={service}
              onValueChange={(value) => {
                if (value) setService(value as Service);
                invalidateReview();
              }}
            >
              <SelectTrigger id="enquiry-type" className="select-trigger">
                <SelectValue />
              </SelectTrigger>
              <SelectContent className="select-content">
                {serviceOptions.map(([value, label]) => (
                  <SelectItem value={value} key={value}>
                    {label}
                    <SelectItemIndicator />
                  </SelectItem>
                ))}
              </SelectContent>
            </Select>
          </Field>
        </div>
        <Field className="field">
          <FieldLabel render={<label htmlFor="message" />}>
            {t.requirement} <span>{t.required}</span>
          </FieldLabel>
          <Textarea
            ref={message}
            id="message"
            name="message"
            dir="auto"
            rows={4}
            required
            maxLength={5000}
            onValueChange={invalidateReview}
          />
          <FieldDescription id="message-hint" className="field-hint">
            {t.requirementHint}
          </FieldDescription>
        </Field>
        <Button
          className="button button-primary review-button"
          type="button"
          onClick={() => form.current?.requestSubmit()}
        >
          {t.review} <span aria-hidden="true">↗</span>
        </Button>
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
              <Button className="button button-primary email-enquiry" render={<a href={emailHref} />}>
                {t.sendEmail} <span aria-hidden="true">↗</span>
              </Button>
            </p>
          ) : null}
          <p className="field-hint">{t.emailFallback}</p>
          <Button
            type="button"
            className="text-link"
            onClick={() => {
              setReview(null);
              message.current?.focus();
            }}
          >
            {t.edit} <span aria-hidden="true">↑</span>
          </Button>
        </section>
      ) : null}
    </div>
  );
}
