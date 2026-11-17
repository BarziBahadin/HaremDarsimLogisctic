"use client";

import { useEffect, useRef } from "react";
import { Wordmark } from "./wordmark";
import { LanguageSwitcher, useLocale } from "./locale";

function NavigationLinks() {
  const { ui } = useLocale();
  return (
    <>
      <a href="#services">
        {ui.nav.services}{" "}
        <span className="nav-arrow" aria-hidden="true">
          ↗
        </span>
      </a>
      <a href="#about">
        {ui.nav.about}{" "}
        <span className="nav-arrow" aria-hidden="true">
          ↗
        </span>
      </a>
      <a href="#process">
        {ui.nav.work}{" "}
        <span className="nav-arrow" aria-hidden="true">
          ↗
        </span>
      </a>
      <a href="#work">
        {ui.nav.photos}{" "}
        <span className="nav-arrow" aria-hidden="true">↗</span>
      </a>
      <a className="nav-enquiry" href="#contact">
        {ui.nav.enquiry} <span aria-hidden="true">↗</span>
      </a>
    </>
  );
}

export function Header() {
  const { ui } = useLocale();
  const menu = useRef<HTMLDetailsElement>(null);
  useEffect(() => {
    function dismissOutside(event: PointerEvent) {
      if (menu.current?.open && !menu.current.contains(event.target as Node))
        menu.current.open = false;
    }
    function dismissWithEscape(event: KeyboardEvent) {
      if (event.key === "Escape" && menu.current?.open) {
        menu.current.open = false;
        menu.current.querySelector("summary")?.focus();
      }
    }
    document.addEventListener("pointerdown", dismissOutside);
    document.addEventListener("keydown", dismissWithEscape);
    return () => {
      document.removeEventListener("pointerdown", dismissOutside);
      document.removeEventListener("keydown", dismissWithEscape);
    };
  }, []);
  return (
    <header className="site-header">
      <div className="container header-inner">
        <Wordmark variant="header" />
        <nav id="site-nav" aria-label={ui.nav.main}>
          <NavigationLinks />
          <LanguageSwitcher />
        </nav>
        <details className="mobile-menu" ref={menu}>
          <summary aria-label={ui.nav.label} aria-controls="mobile-nav">
            <span className="menu-label-open">{ui.nav.menu}</span>
            <span className="menu-label-close">{ui.nav.close}</span>
            <svg className="menu-icon" viewBox="0 0 24 24" aria-hidden="true">
              <path className="menu-bars" d="M4 7h16M4 12h16M4 17h16" />
              <path className="menu-close" d="m6 6 12 12M18 6 6 18" />
            </svg>
          </summary>
          <nav
            id="mobile-nav"
            aria-label={ui.nav.mobile}
            onClick={(event) => {
              if ((event.target as HTMLElement).closest("a") && menu.current)
                menu.current.open = false;
            }}
          >
            <NavigationLinks />
            <LanguageSwitcher />
          </nav>
        </details>
      </div>
    </header>
  );
}
