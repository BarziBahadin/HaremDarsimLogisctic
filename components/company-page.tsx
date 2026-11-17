import { Fragment } from "react";
import { getImageProps } from "next/image";
import { company, showcasePhotos, localizePhoto } from "@/lib/site-config";
import { getDictionary } from "@/lib/dictionaries";
import type { Locale } from "@/lib/locales";
import { Header } from "./header";
import { Wordmark } from "./wordmark";
import { ContactDetails } from "./contact-details";
import { EnquiryForm, EnquiryLink, EnquiryProvider } from "./enquiry";
import { LanguageSwitcher, LocaleProvider } from "./locale";
import { PhotoGallery, PhotoProvider } from "./photos";

function Lines({ lines }: { lines: string[] }) {
  return lines.map((line, index) => (
    <Fragment key={line}>
      {index > 0 ? <br /> : null}
      {line}
    </Fragment>
  ));
}

const serviceTargets = [
  "supply",
  "logistics",
  "vehicles",
] as const;

const heroImageProps = {
  alt: "",
  sizes: "100vw",
  loading: "eager",
  fetchPriority: "high",
} as const;
const { props: desktopHero } = getImageProps({
  ...heroImageProps,
  src: "/assets/photos/hero/port-day.jpg",
  width: 3000,
  height: 1687,
});
const { props: mobileHero } = getImageProps({
  ...heroImageProps,
  sizes: "(max-width: 780px) 1024px, 100vw",
  src: "/assets/photos/hero/port-sunset.jpg",
  width: 4192,
  height: 3144,
});

export default function CompanyPage({ locale = "en" }: { locale?: Locale }) {
  const copy = getDictionary(locale);
  const lead = copy.about.lead.split("{company}");
  return (
    <LocaleProvider
      locale={locale}
      ui={copy.ui}
      photos={showcasePhotos.map((photo) => localizePhoto(photo, locale))}
    >
      <EnquiryProvider>
        <a className="skip-link" href="#main">
          {copy.ui.skip}
        </a>
        <Header />
        <main id="main" tabIndex={-1}>
          <section
            className="hero"
            id="home"
            aria-labelledby="hero-title"
          >
            <picture>
              <source media="(min-width: 781px)" srcSet={desktopHero.srcSet} />
              <img {...mobileHero} className="hero-image" />
            </picture>
            <div className="container hero-inner">
              <div className="hero-copy">
                <p className="eyebrow">
                  <span aria-hidden="true">→</span>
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
                  {company.email ? (
                    <a
                      className="button button-primary"
                      href={`mailto:${company.email}?subject=${encodeURIComponent(copy.ui.form.services.supply)}`}
                    >
                      {copy.hero.supply}
                      <span aria-hidden="true">↗</span>
                    </a>
                  ) : null}
                  {company.phones.turkiye ? (
                    <a
                      className="button button-outline"
                      href={`tel:${company.phones.turkiye.replace(/[^+\d]/g, "")}`}
                    >
                      {copy.hero.logistics}
                      <span aria-hidden="true">↗</span>
                    </a>
                  ) : null}
                </div>
              </div>
              <div className="hero-footer">
                <span>{copy.hero.diagramFooter}</span>
                <a href="#services">
                  {copy.ui.nav.services} <span aria-hidden="true">↓</span>
                </a>
              </div>
            </div>
          </section>
          <div className="capability-strip">
            <div className="container">
              {copy.hero.capabilities.map((label, index) => (
                <span key={label}>
                  <span>
                    {label}
                    {index === 0 ? <b dir="ltr">60/70 · 50/70</b> : null}
                  </span>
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
              <p className="eyebrow">{copy.services.eyebrow}</p>
              <div>
                <h2 id="services-title">
                  <Lines lines={copy.services.heading} />
                </h2>
                <p>{copy.services.intro}</p>
              </div>
            </div>
            <div className="services-grid">
              {copy.services.cards.map((card, index) => {
                const service = serviceTargets[index];
                return (
                  <article className="service-card" key={service}>
                    <div className="service-content">
                      <span className="service-category">
                        {card.category}
                      </span>
                      <h3>{card.title}</h3>
                      <p>{card.description}</p>
                      {index === 0 ? (
                        <ul className="commodity-list">
                          {copy.services.products.map((product, productIndex) => (
                            <li key={product.name}>
                              <EnquiryLink
                                className="text-link"
                                service={(["bitumen", "sulfur", "diesel"] as const)[productIndex]}
                              >
                                {product.name} <span aria-hidden="true">↗</span>
                              </EnquiryLink>
                              <p>{product.detail}</p>
                            </li>
                          ))}
                        </ul>
                      ) : null}
                      <p className="service-note">{card.note}</p>
                      <EnquiryLink
                        className="text-link"
                        service={service}
                      >
                        {card.action}
                        <span aria-hidden="true">↗</span>
                      </EnquiryLink>
                    </div>
                  </article>
                );
              })}
            </div>
          </section>
          <PhotoProvider>
            <section className="work-section" id="work" aria-labelledby="work-title">
              <div className="container">
                <div className="section-heading">
                  <p className="eyebrow">{copy.work.eyebrow}</p>
                  <div>
                    <h2 id="work-title">{copy.work.title}</h2>
                    <p>{copy.work.intro}</p>
                  </div>
                </div>
                <PhotoGallery />
              </div>
            </section>
          </PhotoProvider>
          <section
            className="about-section"
            id="about"
            aria-labelledby="about-title"
          >
            <div className="container about-layout">
              <div className="about-aside">
                <p className="eyebrow">{copy.about.eyebrow}</p>
                <dl className="company-facts">
                  <div>
                    <dt>{copy.about.facts.established}</dt>
                    <dd>{company.establishedYear}</dd>
                  </div>
                  <div>
                    <dt>{copy.about.facts.registered}</dt>
                    <dd>{company.registrationLocation}</dd>
                  </div>
                  <div>
                    <dt>{copy.about.facts.tax}</dt>
                    <dd dir="ltr">{company.taxId}</dd>
                  </div>
                  {company.legalName ? (
                    <div>
                      <dt>{copy.about.facts.name}</dt>
                      <dd>{company.legalName}</dd>
                    </div>
                  ) : null}
                </dl>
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
                <h2 id="about-title">
                  <Lines lines={copy.about.heading} />
                </h2>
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
              <p className="eyebrow">{copy.process.eyebrow}</p>
              <div>
                <h2 id="process-title">
                  <Lines lines={copy.process.heading} />
                </h2>
                <p>{copy.process.intro}</p>
              </div>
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
                <a href="#work">{copy.ui.nav.photos}</a>
                <a href="#process">{copy.ui.nav.work}</a>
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
      </EnquiryProvider>
    </LocaleProvider>
  );
}
