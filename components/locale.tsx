"use client";

import {
  createContext,
  useContext,
  useEffect,
  useRef,
  useState,
  type ReactNode,
} from "react";
import { Field, FieldLabel } from "@ui-sdk/react/field";
import {
  Select,
  SelectContent,
  SelectItem,
  SelectItemIndicator,
  SelectTrigger,
  SelectValue,
} from "@ui-sdk/react/select";
import {
  AlertDialog,
  AlertDialogClose,
  AlertDialogContent,
  AlertDialogDescription,
  AlertDialogTitle,
} from "@ui-sdk/react/alert-dialog";
import type { UiMessages } from "@/lib/translations/en";
import type { LocalizedPhoto } from "@/lib/site-config";
import { languageNames, locales, type Locale } from "@/lib/locales";

const LocaleContext = createContext<{
  locale: Locale;
  ui: UiMessages;
  photos: LocalizedPhoto[];
} | null>(null);
export const useLocale = () => useContext(LocaleContext)!;

export function LocaleProvider({
  locale,
  ui,
  photos,
  children,
}: {
  locale: Locale;
  ui: UiMessages;
  photos: LocalizedPhoto[];
  children: ReactNode;
}) {
  useEffect(() => {
    const modelContext = (document as Document & {
      modelContext?: { registerTool?: unknown };
    }).modelContext;
    if (typeof modelContext?.registerTool !== "function") return;
    let disposed = false;
    let unregister: (() => void) | undefined;
    void import("@ui-sdk/react/agent").then(({ createAgent, registerTools }) => {
      if (disposed) return;
      const agent = createAgent({
        allow: (step) => !step.confirm || window.confirm(step.confirm),
      });
      unregister = registerTools(agent, { allow: () => true });
    });
    return () => {
      disposed = true;
      unregister?.();
    };
  }, []);
  return <LocaleContext value={{ locale, ui, photos }}>{children}</LocaleContext>;
}

export function LanguageSwitcher() {
  const { locale, ui } = useLocale();
  const [ready, setReady] = useState(false);
  const [pendingLocale, setPendingLocale] = useState<Locale | null>(null);
  const trigger = useRef<HTMLButtonElement>(null);
  useEffect(() => setReady(true), []);
  function navigate(language: Locale) {
    window.location.assign(`/${language}${window.location.hash}`);
  }
  return (
    <Field className="language-switcher">
      <svg viewBox="0 0 24 24" aria-hidden="true">
        <circle cx="12" cy="12" r="9" />
        <ellipse cx="12" cy="12" rx="4" ry="9" />
        <path d="M3 12h18" />
      </svg>
      <FieldLabel>{ui.language}</FieldLabel>
      <Select
        items={locales.map((value) => ({ value, label: languageNames[value] }))}
        disabled={!ready}
        value={locale}
        onValueChange={(value, details) => {
          if (!value || value === locale) return;
          details.cancel();
          const form = document.querySelector<HTMLFormElement>("#enquiry-form");
          const hasDraft =
            form && Array.from(new FormData(form)).some(([name, value]) =>
              name === "service" ? value !== "both" : value !== "",
            );
          if (hasDraft) setPendingLocale(value as Locale);
          else navigate(value as Locale);
        }}
      >
        <SelectTrigger ref={trigger} className="select-trigger" dir="ltr">
          <SelectValue />
        </SelectTrigger>
        <SelectContent className="select-content" dir="ltr">
          {locales.map((language) => (
            <SelectItem value={language} lang={language} key={language}>
              {languageNames[language]}
              <SelectItemIndicator />
            </SelectItem>
          ))}
        </SelectContent>
      </Select>
      <AlertDialog
        open={pendingLocale !== null}
        onOpenChange={(open) => {
          if (!open) setPendingLocale(null);
        }}
      >
        <AlertDialogContent className="draft-dialog" finalFocus={() => trigger.current}>
          <AlertDialogTitle>{ui.form.discardTitle}</AlertDialogTitle>
          <AlertDialogDescription>{ui.form.discardDraft}</AlertDialogDescription>
          <div className="draft-actions">
            <AlertDialogClose className="button button-outline">{ui.form.keepDraft}</AlertDialogClose>
            <AlertDialogClose
              className="button button-primary"
              value="confirm"
              data-agent-confirm={ui.form.discardDraft}
              action={() => {
                if (pendingLocale) navigate(pendingLocale);
              }}
            >
              {ui.form.discardContinue}
            </AlertDialogClose>
          </div>
        </AlertDialogContent>
      </AlertDialog>
    </Field>
  );
}
