import { Fragment } from "react";
import { company, photos, localizePhoto } from "@/lib/site-config";
import { getDictionary } from "@/lib/dictionaries";
import type { Locale } from "@/lib/locales";
import { Header } from "./header";
import { Wordmark } from "./wordmark";
import { ContactDetails } from "./contact-details";
import { EnquiryForm, EnquiryLink, EnquiryProvider } from "./enquiry";
import { PhotoGallery, PhotoButton, PhotoProvider } from "./photos";
import { LanguageSwitcher, LocaleProvider } from "./locale";

function Lines({ lines }: { lines: string[] }) {
  return lines.map((line, index) => (
    <Fragment key={line}>
      {index > 0 ? <br /> : null}
      {line}
    </Fragment>
  ));
}

const serviceTargets = [
  { photoId: "bitumen", service: "bitumen" },
  { photoId: "cargo", service: "commodities" },
  { photoId: "freight", service: "logistics" },
  { photoId: "vehicles", service: "vehicles" },
] as const;

export default function CompanyPage({ locale = "en" }: { locale?: Locale }) {
  const copy = getDictionary(locale);
  const lead = copy.about.lead.split("{company}");
  return (
    <LocaleProvider
      locale={locale}
      ui={copy.ui}
      photos={photos.map((photo) => localizePhoto(photo, locale))}
    >
      <EnquiryProvider>
        <PhotoProvider>
          <a className="skip-link" href="#main">
            {copy.ui.skip}
          </a>
          <Header />
          <main id="main" tabIndex={-1}>
            <section
              className="hero container"
              id="home"
              aria-labelledby="hero-title"
            >
              <div className="hero-copy">
                <p className="eyebrow">
                  <span className="small-rule" />
                  {copy.hero.eyebrow}
                </p>
                <h1 id="hero-title">
                  {copy.hero.first}
                  <br />
                  {copy.hero.lead}
                  <span>{copy.hero.last}</span>
                </h1>
                <p className="hero-intro">
                  {copy.hero.intro}
                  <br className="desktop-break" /> {copy.hero.together}
                </p>
                <p className="hero-detail">{copy.hero.detail}</p>
                <div className="hero-actions">
                  <EnquiryLink
                    className="button button-primary"
                    service="supply"
                  >
                    {copy.hero.supply}
                    <span aria-hidden="true">↗</span>
                  </EnquiryLink>
                  <EnquiryLink
                    className="button button-outline"
                    service="logistics"
                  >
                    {copy.hero.logistics}
                    <span aria-hidden="true">↗</span>
                  </EnquiryLink>
                </div>
              </div>
              <div
                className="connection-panel"
                role="img"
                aria-label={copy.hero.diagramLabel}
              >
                <div className="panel-top">
                  <span>{copy.hero.diagramHeading}</span>
                  <span className="panel-mark" aria-hidden="true">
                    ↗
                  </span>
                </div>
                <div className="connection-flow" aria-hidden="true">
                  <div className="flow-start">
                    <span className="flow-node" />
                    <span>{copy.hero.requirement}</span>
                  </div>
                  <div className="flow-branches">
                    <div className="flow-lane">
                      <svg viewBox="0 0 48 48">
                        <path d="M14 12h20v26H14zM12 17h24M12 33h24M18 7h12v5" />
                      </svg>
                      <strong>{copy.hero.supplyLabel}</strong>
                      <span>{copy.hero.source}</span>
                    </div>
                    <div className="flow-lane">
                      <svg viewBox="0 0 48 48">
                        <path d="M5 13h24v22H5zM29 22h8l6 7v6H29M29 22v-9M5 20h24" />
                        <circle cx="13" cy="36" r="4" />
                        <circle cx="36" cy="36" r="4" />
                      </svg>
                      <strong>{copy.hero.logisticsLabel}</strong>
                      <span>{copy.hero.move}</span>
                    </div>
                  </div>
                  <div className="flow-end">
                    <span className="flow-node" />
                    <span>{copy.hero.destination}</span>
                  </div>
                </div>
                <div className="panel-bottom">
                  <span>{copy.hero.diagramFooter}</span>
                  <span aria-hidden="true">→</span>
                </div>
              </div>
            </section>
            <div className="capability-strip">
              <div className="container">
                {copy.hero.capabilities.map((label, index) => (
                  <span key={label}>
                    {label}
                    {index === 0 ? <b dir="ltr">60/70 · 50/70</b> : null}
                  </span>
                ))}
              </div>
            </div>
            <section
              className="section container"
              id="services"
              aria-labelledby="services-title"
            >
              <div className="section-heading">
                <div>
                  <p className="eyebrow">{copy.services.eyebrow}</p>
                  <h2 id="services-title">
                    <Lines lines={copy.services.heading} />
                  </h2>
                </div>
                <p>{copy.services.intro}</p>
              </div>
              <div className="services-grid">
                {copy.services.cards.map((card, index) => {
                  const target = serviceTargets[index];
                  return (
                    <article className="service-card" key={target.photoId}>
                      <div className="service-content">
                        <span className="service-category">
                          {card.category}
                        </span>
                        <h3>{card.title}</h3>
                        <p>{card.description}</p>
                        {index === 0 ? (
                          <div className="grade-list">
                            {["60/70", "50/70"].map((grade) => (
                              <span key={grade}>
                                {copy.services.grade}{" "}
                                <bdi dir="ltr">{grade}</bdi>
                              </span>
                            ))}
                          </div>
                        ) : null}
                        <p className="service-note">{card.note}</p>
                        <EnquiryLink
                          className="text-link"
                          service={target.service}
                        >
                          {card.action}
                          <span aria-hidden="true">↗</span>
                        </EnquiryLink>
                      </div>
                      <div
                        className="service-photo"
                        data-photo={target.photoId}
                      >
                        <PhotoButton photoId={target.photoId} />
                      </div>
                    </article>
                  );
                })}
              </div>
            </section>
            <section
              className="about-section"
              id="about"
              aria-labelledby="about-title"
            >
              <div className="container about-layout">
                <div>
                  <p className="eyebrow">{copy.about.eyebrow}</p>
                  <h2 id="about-title">
                    <Lines lines={copy.about.heading} />
                  </h2>
                  <div
                    className="history-route"
                    aria-label={copy.about.routeLabel}
                  >
                    {copy.about.route.map((stop, index) => (
                      <Fragment key={stop}>
                        {index > 0 ? (
                          <span className="route-line" aria-hidden="true" />
                        ) : null}
                        <span>{stop}</span>
                      </Fragment>
                    ))}
                  </div>
                </div>
                <div className="about-copy">
                  <p className="large-copy">
                    {lead[0]}
                    <bdi translate="no">{company.displayName}</bdi>
                    {lead[1]}
                  </p>
                  {copy.about.paragraphs.map((paragraph) => (
                    <p key={paragraph}>{paragraph}</p>
                  ))}
                </div>
              </div>
            </section>
            <section
              className="section container process-section"
              id="process"
              aria-labelledby="process-title"
            >
              <div className="section-heading">
                <div>
                  <p className="eyebrow">{copy.process.eyebrow}</p>
                  <h2 id="process-title">
                    <Lines lines={copy.process.heading} />
                  </h2>
                </div>
                <p>{copy.process.intro}</p>
              </div>
              <ol className="process-list">
                {copy.process.steps.map((step, index) => (
                  <li key={step.title}>
                    <span className="step-number">
                      {new Intl.NumberFormat(locale, {
                        minimumIntegerDigits: 2,
                        useGrouping: false,
                      }).format(index + 1)}
                    </span>
                    <h3>{step.title}</h3>
                    <p>{step.body}</p>
                  </li>
                ))}
              </ol>
            </section>
            <section
              className="work-section"
              id="work"
              aria-labelledby="work-title"
            >
              <div className="container">
                <div className="section-heading">
                  <div>
                    <p className="eyebrow">{copy.work.eyebrow}</p>
                    <h2 id="work-title">{copy.work.title}</h2>
                  </div>
                  <p>{copy.work.intro}</p>
                </div>
                <PhotoGallery />
              </div>
            </section>
            <section
              className="section container contact-section"
              id="contact"
              aria-labelledby="contact-title"
            >
              <div className="contact-intro">
                <p className="eyebrow">{copy.contact.eyebrow}</p>
                <h2 id="contact-title">
                  <Lines lines={copy.contact.heading} />
                </h2>
                <p>{copy.contact.intro}</p>
                <ContactDetails ui={copy.ui} />
              </div>
              <EnquiryForm />
            </section>
          </main>
          <footer>
            <div className="container">
              <div className="footer-main">
                <div>
                  <Wordmark variant="footer" />
                  <p>{copy.footer.tagline}</p>
                </div>
                <nav aria-label={copy.footer.navigation}>
                  <a href="#services">{copy.footer.services}</a>
                  <a href="#about">{copy.ui.nav.about}</a>
                  <a href="#work">{copy.ui.nav.work}</a>
                  <a href="#contact">{copy.footer.enquiries}</a>
                </nav>
                <LanguageSwitcher />
              </div>
              <div className="footer-bottom">
                <p>
                  © {new Date().getFullYear()}{" "}
                  <bdi translate="no">{company.displayName}</bdi>
                </p>
                <p id="legal-identity">
                  {company.legalName || copy.footer.legalPending}
                </p>
                <a href="#home">{copy.footer.top} ↑</a>
              </div>
            </div>
          </footer>
          <noscript>
            <p className="noscript">{copy.footer.noScript}</p>
          </noscript>
        </PhotoProvider>
      </EnquiryProvider>
    </LocaleProvider>
  );
}
