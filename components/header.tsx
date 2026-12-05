"use client";

import { useState } from "react";
import { Popover, PopoverContent, PopoverTrigger } from "@ui-sdk/react/popover";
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
  const [open, setOpen] = useState(false);
  return (
    <header className="site-header">
      <div className="container header-inner">
        <Wordmark variant="header" />
        <nav id="site-nav" aria-label={ui.nav.main}>
          <NavigationLinks />
          <LanguageSwitcher />
        </nav>
        <div className="mobile-menu" data-open={open ? "" : undefined}>
          <Popover open={open} onOpenChange={setOpen}>
            <PopoverTrigger className="mobile-menu-trigger" aria-label={ui.nav.label}>
              <span className="menu-label-open">{ui.nav.menu}</span>
              <span className="menu-label-close">{ui.nav.close}</span>
              <svg className="menu-icon" viewBox="0 0 24 24" aria-hidden="true">
                <path className="menu-bars" d="M4 7h16M4 12h16M4 17h16" />
                <path className="menu-close" d="m6 6 12 12M18 6 6 18" />
              </svg>
            </PopoverTrigger>
            <PopoverContent
              className="mobile-menu-panel"
              inline
              keepMounted
              aria-label={ui.nav.mobile}
            >
              <nav
                id="mobile-nav"
                aria-label={ui.nav.mobile}
                onClick={(event) => {
                  if ((event.target as HTMLElement).closest("a")) setOpen(false);
                }}
              >
                <NavigationLinks />
                <LanguageSwitcher />
              </nav>
            </PopoverContent>
          </Popover>
        </div>
      </div>
    </header>
  );
}
