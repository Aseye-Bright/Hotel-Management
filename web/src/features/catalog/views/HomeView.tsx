/* eslint-disable @next/next/no-img-element */
/**
 * Landing page. Layout, CSS and scroll motion are adapted from the free "Glim" lighting store template by 8B
 * (MIT, https://8b.com/templates/glim/). Copy lives in ../landing/content.ts, photos in ../landing/images.ts.
 * Keep the ids, data-8b-* attributes and class names: the CSS and LandingMotion read them.
 */
import { Fragment, type CSSProperties, type ReactNode } from "react";
import Link from "next/link";
import { Geist } from "next/font/google";
import { siteConfig } from "@/features/shared/lib/site";
import { ROOMS_PATH } from "../lib/constants";
import {
  AROUND,
  CONTACT,
  CONTACT_SECTION,
  EVENTS,
  FACILITIES,
  FACILITIES_SECTION,
  FAQ,
  FOOTER_LINKS,
  LOUNGE,
  OPENING,
  PLACES,
  ROOMS,
  ROOMS_SECTION,
  STAY,
  WEEKEND,
} from "../landing/content";
import { IMAGES } from "../landing/images";
import EnquiryForm from "../landing/EnquiryForm";
import ForceLight from "../landing/ForceLight";
import LandingMotion from "../landing/LandingMotion";
import "../landing/landing.css";

const geist = Geist({ subsets: ["latin"], variable: "--font-geist", display: "swap" });

/** Sets the scroll-motion gate before first paint (only when the browser supports scroll-driven animation and motion is allowed). */
const GATE = `(function(){var r=document.currentScript&&document.currentScript.parentElement;if(r&&matchMedia("(prefers-reduced-motion: no-preference)").matches&&CSS.supports("animation-timeline: view()"))r.setAttribute("data-8b-live","")})()`;

/** Page anchors stay plain <a>; routes use next/link. */
function A({ href, className, children }: { href: string; className?: string; children: ReactNode }) {
  return href.startsWith("#") ? (
    <a className={className} href={href}>
      {children}
    </a>
  ) : (
    <Link className={className} href={href}>
      {children}
    </Link>
  );
}

function Img({ img, lazy = true, extra }: { img: { src: string; width: number; height: number; alt: string }; lazy?: boolean; extra?: { "data-8b-motion"?: string } }) {
  return <img src={img.src} width={img.width} height={img.height} alt={img.alt} loading={lazy ? "lazy" : undefined} {...extra} />;
}

export default function HomeView() {
  const name = siteConfig.name;
  const wordmark = `${name}.`;

  return (
    <div className={`lp ${geist.variable}`} suppressHydrationWarning>
      <script dangerouslySetInnerHTML={{ __html: GATE }} />
      <ForceLight />
      <LandingMotion />

      <main>
        {/* opening: dark first screen with the headline, a photo and three service columns */}
        <section id="opening" data-8b-section="opening" aria-labelledby="opening-title">
          <div className="op-night">
            <span className="op-night__ring" aria-hidden="true" />
            <span className="op-night__dome" aria-hidden="true" />
            <div className="op-night__lanes" aria-hidden="true">
              <span className="op-night__rule" />
              <span className="op-night__rule" />
            </div>
            <h1 id="opening-title" className="m-text-2 op-night__title">{OPENING.title}</h1>
            <div className="op-night__cta">
              <A className="m-btn" href={ROOMS_PATH}>
                <span className="m-btn__label">{OPENING.cta}</span>
              </A>
            </div>
            <figure className="op-night__media">
              <span className="op-night__pool" aria-hidden="true" />
              <img fetchPriority="high" src={IMAGES.hero.src} width={IMAGES.hero.width} height={IMAGES.hero.height} alt={IMAGES.hero.alt} />
            </figure>
            <ul className="op-night__list" data-8b-items=":scope > li" data-8b-fixed="3">
              {OPENING.services.map((s) => (
                <li key={s.title} className="op-night__item">
                  <h3 className="m-text-4">{s.title}</h3>
                  <p className="m-text">{s.text}</p>
                  <A className="m-link-2 m-text" href={s.href}>{s.link}</A>
                </li>
              ))}
            </ul>
          </div>
        </section>

        {/* rooms: sideways track held while you scroll */}
        <section id="rooms" data-8b-section="rooms" aria-labelledby="rooms-title">
          <div className="rm-track" data-8b-items=":scope > .rm-room">
            <div className="rm-col rm-head">
              <h2 id="rooms-title" className="m-text-2">{ROOMS_SECTION.title}</h2>
              <p className="m-text">{ROOMS_SECTION.text}</p>
              <p className="rm-head__note m-text-3">
                <span>{ROOMS_SECTION.note}</span>
                <svg viewBox="0 0 64 22" aria-hidden="true"><path d="M0 11h62M52 1l10 10-10 10" /></svg>
              </p>
            </div>
            {ROOMS.map((room) => (
              <article key={room.title} className="rm-col rm-room">
                <h3 className="m-text-2 rm-room__title">{room.title}</h3>
                <svg className="rm-room__squiggle" viewBox="0 0 76 34" aria-hidden="true"><path d={room.squiggle} /></svg>
                <p className="m-text rm-room__text">{room.text}</p>
                <A className="m-link m-text rm-room__link" href={ROOMS_PATH}>{room.link}</A>
                <span className="rm-room__strip" aria-hidden="true" />
                <div className="rm-room__media"><Img img={room.img} /></div>
              </article>
            ))}
            <div className="rm-col rm-end">
              <h3 className="m-text-2">{ROOMS_SECTION.endTitle}</h3>
              <p className="m-text">{ROOMS_SECTION.endText}</p>
              <A className="m-btn" href="#contact">
                <span className="m-btn__label">{ROOMS_SECTION.endCta}</span>
              </A>
            </div>
          </div>
        </section>

        {/* collection: six facilities with one photo frame beside the list (the animation is written for exactly six rows) */}
        <section id="collection" data-8b-section="collection" aria-labelledby="collection-title">
          <div className="cl-head">
            <h2 id="collection-title" className="m-text-2">{FACILITIES_SECTION.title}</h2>
            <p className="m-text">{FACILITIES_SECTION.text}</p>
          </div>
          <ol className="cl-list" data-8b-items=":scope > li" data-8b-fixed="6">
            {FACILITIES.map((f) => (
              <li key={f.name} className="cl-row">
                <span className="cl-row__lamp" aria-hidden="true" />
                <h3 className="m-text-2 cl-row__name">{f.name}</h3>
                <p className="m-text cl-row__text">{f.text}</p>
                <p className="cl-row__meta m-text-3">
                  <span>{f.meta}</span>
                  <A className="m-link" href="#contact">{f.link}</A>
                </p>
                <figure className="cl-shot">
                  <div className="cl-shot__stick">
                    <div className="cl-shot__move"><Img img={f.img} /></div>
                  </div>
                </figure>
              </li>
            ))}
          </ol>
        </section>

        {/* plans: events, heading and photo left, three steps right */}
        <section id="plans" data-8b-section="plans" aria-labelledby="plans-title">
          <div className="pl-head">
            <div data-8b-motion="rise" data-8b-items=":scope > *">
              <h2 id="plans-title" className="m-text-2">{EVENTS.title}</h2>
              <p className="m-text">{EVENTS.text}</p>
            </div>
            <figure className="pl-media"><Img img={EVENTS.img} extra={{ "data-8b-motion": "switchOn" }} /></figure>
          </div>
          <div className="pl-body">
            <ol className="pl-steps" data-8b-items=":scope > li" data-8b-fixed="3">
              {EVENTS.steps.map((s, i) => (
                <li key={s.title} className="pl-step" data-8b-motion="rule">
                  <span className="pl-step__no m-text-2">{i + 1}</span>
                  <h3 className="m-text-4">{s.title}</h3>
                  <p className="m-text">{s.text}</p>
                </li>
              ))}
            </ol>
            <div className="pl-cta">
              <A className="m-btn" href="#contact">
                <span className="m-btn__label">{EVENTS.cta}</span>
              </A>
              <p className="m-text-3">{EVENTS.note}</p>
            </div>
          </div>
        </section>

        {/* makers: what is nearby, ten rows */}
        <section id="makers" data-8b-section="makers" aria-labelledby="makers-title">
          <div className="mk-head">
            <div className="mk-head__in">
              <h2 id="makers-title" className="m-text-2">{AROUND.title}</h2>
              <p className="m-text">{AROUND.text}</p>
            </div>
          </div>
          <ul className="mk-list" data-8b-items=":scope > li">
            {PLACES.map((p) => (
              <li key={p.name} className="mk-row">
                <span className="mk-name">{p.name}</span>
                <span className="mk-where m-text-3">
                  <strong>{p.distance}</strong>
                  <span>{p.note}</span>
                </span>
              </li>
            ))}
          </ul>
        </section>

        {/* try: the weekend package, three days */}
        <section id="try" data-8b-section="try" aria-labelledby="try-title">
          <div className="tr-intro">
            <div data-8b-motion="rise" data-8b-items=":scope > *">
              <h2 id="try-title" className="m-text-2">{WEEKEND.title}</h2>
              <p className="m-text">{WEEKEND.text}</p>
            </div>
            <A className="m-btn" href={ROOMS_PATH}>
              <span className="m-btn__label">{WEEKEND.cta}</span>
            </A>
            <p className="tr-note m-text-3">{WEEKEND.note}</p>
          </div>
          <div className="tr-stage">
            <span className="tr-strip" aria-hidden="true" />
            <figure className="tr-media"><Img img={WEEKEND.img} extra={{ "data-8b-motion": "switchOn" }} /></figure>
          </div>
          <ol className="tr-days" data-8b-items=":scope > li" data-8b-fixed="3">
            {WEEKEND.days.map((d) => (
              <li key={d.name} className="tr-day" data-8b-motion="rule">
                <h3 className="m-text-2 tr-day__name">{d.name}</h3>
                <p className="m-text">{d.text}</p>
              </li>
            ))}
          </ol>
        </section>

        {/* repairs: how a stay works, four steps (the photo is used twice: grey copy, then colour copy) */}
        <section id="repairs" data-8b-section="repairs" aria-labelledby="repairs-title">
          <div className="rp-text">
            <h2 id="repairs-title" className="m-text-2">{STAY.title}</h2>
            <p className="m-text">{STAY.text}</p>
            <p className="m-text-3 rp-price">{STAY.price}</p>
            <A className="m-btn" href={ROOMS_PATH}>
              <span className="m-btn__label">{STAY.cta}</span>
            </A>
          </div>
          <figure className="rp-frame">
            <img className="rp-before" src={STAY.img.src} width={STAY.img.width} height={STAY.img.height} alt={STAY.img.alt} loading="lazy" />
            <div className="rp-after" aria-hidden="true">
              <div className="rp-after__in">
                <img src={STAY.img.src} width={STAY.img.width} height={STAY.img.height} alt="" loading="lazy" />
              </div>
            </div>
          </figure>
          <span className="rp-line" aria-hidden="true" />
          <ol className="rp-steps" data-8b-items=":scope > li">
            {STAY.steps.map((s, i) => (
              <li key={s.title} className="rp-step">
                <span className="rp-step__no m-text-3">Step {i + 1}</span>
                <h3 className="m-text-4">{s.title}</h3>
                <p className="m-text-3">{s.text}</p>
              </li>
            ))}
          </ol>
        </section>

        {/* faq */}
        <section id="faq" data-8b-section="faq" aria-labelledby="faq-title">
          <div className="fq-head" data-8b-motion="rise" data-8b-items=":scope > *">
            <h2 id="faq-title" className="m-text-2">{FAQ.title}</h2>
            <p className="m-text">
              Short answers to what guests ask the front desk. Anything else, <a className="m-link" href="#contact">write to us</a>.
            </p>
          </div>
          <div className="fq-list" data-8b-items=":scope > details">
            {FAQ.items.map((item) => (
              <details key={item.q} className="fq-item" data-8b-motion="rule">
                <summary className="m-text-4">{item.q}</summary>
                <p className="m-text">{item.a}</p>
              </details>
            ))}
          </div>
        </section>

        {/* thursdays (id kept for the CSS): the rooftop lounge on Fridays, dark section with a round photo */}
        <section id="thursdays" data-8b-section="thursdays" aria-labelledby="thursdays-title">
          <h2 id="thursdays-title" className="m-text-2 th-title">
            <span className="th-line th-line--a">{LOUNGE.lineA}</span> <span className="th-line th-line--b">{LOUNGE.lineB}</span>
          </h2>
          <p className="th-side m-text-3">{LOUNGE.side}</p>
          <div className="th-disc">
            <span className="th-ring th-ring--a" aria-hidden="true" />
            <span className="th-ring th-ring--b" aria-hidden="true" />
            <figure className="th-media"><Img img={LOUNGE.img} /></figure>
          </div>
          <div className="th-info">
            <p className="m-text">{LOUNGE.text}</p>
            <A className="m-link-2 m-text" href="#contact">{LOUNGE.link}</A>
          </div>
        </section>

        {/* contact */}
        <section id="contact" data-8b-section="contact" aria-labelledby="contact-title">
          <div className="ct-info">
            <span className="ct-glow" aria-hidden="true" data-8b-motion="glow" />
            <div data-8b-motion="rise" data-8b-items=":scope > *">
              <h2 id="contact-title" className="m-text-2">{CONTACT_SECTION.title}</h2>
              <address className="ct-address m-text">
                {name}
                {CONTACT.addressLines.map((line) => (
                  <span key={line}>
                    <br />
                    {line}
                  </span>
                ))}
              </address>
            </div>
            <dl className="ct-hours m-text">
              {CONTACT_SECTION.hours.map(([label, value]) => (
                <Fragment key={label}>
                  <dt>{label}</dt>
                  <dd>{value}</dd>
                </Fragment>
              ))}
            </dl>
            <p className="ct-reach m-text">
              <a className="m-link" href={CONTACT.phoneHref}>{CONTACT.phone}</a>
              <a className="m-link" href={`mailto:${CONTACT.email}`}>{CONTACT.email}</a>
            </p>
          </div>
          <EnquiryForm intro={CONTACT_SECTION.formIntro} topics={CONTACT_SECTION.topics} sent={CONTACT_SECTION.sent} invalid={CONTACT_SECTION.invalid} />
        </section>
      </main>

      <footer id="footer" data-8b-section="footer">
        <div className="ft-cols">
          <nav aria-label="Footer">
            <h2 className="m-text-3">Explore</h2>
            <ul data-8b-items=":scope > li">
              {FOOTER_LINKS.map((l) => (
                <li key={l.label}>
                  <A className="m-link-2 m-text" href={l.href}>{l.label}</A>
                </li>
              ))}
            </ul>
          </nav>
          <div>
            <h2 className="m-text-3">Find us</h2>
            <p className="m-text">
              {CONTACT.addressLines.join(", ")}
              <br />
              Front desk open 24 hours
            </p>
          </div>
          <div>
            <h2 className="m-text-3">Ask us</h2>
            <p className="ft-reach m-text">
              <a className="m-link-2" href={CONTACT.phoneHref}>{CONTACT.phone}</a>
              <a className="m-link-2" href={`mailto:${CONTACT.email}`}>{CONTACT.email}</a>
            </p>
          </div>
        </div>
        <p className="ft-mark" style={{ "--len": wordmark.length } as CSSProperties} aria-hidden="true">{wordmark}</p>
        <div className="ft-meta m-text-3">
          <span>
            &copy; {new Date().getFullYear()} {name} · Design: <a href="https://8b.com/" style={{ color: "inherit" }}>8B</a>
          </span>
          <a className="m-link-2" href="#opening">Back to the top ↑</a>
        </div>
      </footer>
    </div>
  );
}
