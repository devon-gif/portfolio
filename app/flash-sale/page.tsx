import type { Metadata } from "next";
import Image from "next/image";
import Link from "next/link";
import { JsonLd } from "@/components/marketing/JsonLd";
import { fraunces } from "@/components/marketing/studioFont";
import { absoluteUrl } from "@/lib/seo";
import { SALE_END_LABEL, SALE_INBOX, SALE_PACKAGES, findSalePackage, isSaleLive } from "@/lib/flash-sale";
import { ChooseLink } from "./ChooseLink";
import { Compare } from "./Compare";
import { HeroStage } from "./HeroStage";
import { IntakeForm } from "./IntakeForm";
import s from "./sale.module.css";

// Rebuilt hourly so the page can say so once the sale is over.
export const revalidate = 3600;

const TITLE = "New Year Creative Sale from $49 | Archer Design";
const DESCRIPTION =
  "Homepage redesign concepts for $99, plus social graphics, menus, video, slides and single-page websites. New Year prices through January 3, 2027.";
const OG = {
  url: "/flash-sale/og.jpg",
  width: 1200,
  height: 630,
  alt: "New Year. New Look. Extraordinary Prices. Archer Design creative services from $49 through January 3, 2027.",
};

export const metadata: Metadata = {
  title: { absolute: TITLE },
  description: DESCRIPTION,
  alternates: { canonical: "/flash-sale" },
  openGraph: { type: "website", siteName: "Archer Design", title: TITLE, description: DESCRIPTION, url: "/flash-sale", images: [OG] },
  twitter: { card: "summary_large_image", title: TITLE, description: DESCRIPTION, images: [OG] },
};

const WIDE = "(max-width: 1240px) 94vw, 1180px";
const HALF = "(max-width: 900px) 94vw, 580px";

const PROOF = [
  ["14.8M+", "tracked impressions"],
  ["4.3M+", "reach"],
  ["565K+", "engagements"],
  ["670K+", "reported post clicks"],
  ["2,500+", "creative pieces"],
] as const;

const WORK = [
  { src: "indigo-250", w: 900, h: 1156, client: "Hotel Indigo Pittsburgh", kind: "Seasonal campaign" },
  { src: "eliza-menu", w: 642, h: 643, client: "Eliza Hot Metal Bistro", kind: "June menu" },
  { src: "hampton-festival", w: 900, h: 1234, client: "Hampton Inn Johnstown", kind: "Music festival flyer" },
  { src: "elements-soundbath", w: 900, h: 880, client: "Elements Salon & Wellness Spa", kind: "Event graphic, with Hampton Inn Greensburg" },
  { src: "eliza-burgers", w: 900, h: 1263, client: "Eliza Hot Metal Bistro", kind: "Promotional poster" },
  { src: "indigo-rooms", w: 900, h: 1125, client: "Hotel Indigo Pittsburgh", kind: "Rooms graphic" },
  { src: "eliza-billboard", w: 900, h: 815, client: "Eliza Hot Metal Bistro", kind: "Holiday billboard" },
  { src: "hampton-pets", w: 900, h: 1157, client: "Hampton Inn Johnstown", kind: "Pet-friendly campaign" },
  { src: "eliza-music", w: 900, h: 1125, client: "Eliza Hot Metal Bistro", kind: "Live music series" },
  { src: "eliza-takeout", w: 900, h: 1143, client: "Eliza Hot Metal Bistro", kind: "Take-out packaging" },
] as const;

const QUESTIONS = [
  {
    q: "Is the $99 homepage redesign a finished website?",
    a: "No. It is a design concept: one full homepage, drawn out as image and PDF files, so you can see the direction and decide what to do next. Building it is a separate quote. If you need a live page, the $199 single-page website is the package that includes the build.",
  },
  {
    q: "When do I pay?",
    a: "After I confirm the scope and that I can meet your date. Small projects are paid upfront. Larger custom work starts with a 50% deposit.",
  },
  {
    q: "What if I need more than the package covers?",
    a: "Tell me in the request. Extra pages, sizes, slides or revision rounds are quoted separately, and you approve the number before I do the work.",
  },
  {
    q: "Do you only work with hotels and restaurants?",
    a: "Hospitality is where most of my client work comes from, but the sale is open to any small business.",
  },
  {
    q: "What happens after January 3?",
    a: "The New Year prices end. Requests sent by then are honored at the sale price once the scope is confirmed.",
  },
];

function FullPages({ name, before, after, beforeHeight }: { name: string; before: string; after: string; beforeHeight?: number }) {
  return (
    <details className={s.more}>
      <summary>Scroll through both pages</summary>
      <div className={s.pages}>
        {([["Before", before, beforeHeight ?? 2500], ["After", after, 2500]] as const).map(([label, src, height]) => (
          <figure key={label}>
            <figcaption>{label}</figcaption>
            <div className={s.pageScroll} tabIndex={0} role="region" aria-label={`${name}, ${label.toLowerCase()}, scrollable page capture`}>
              <Image src={`/flash-sale/${src}.webp`} alt={`${name} page, ${label.toLowerCase()}`} width={1000} height={height} sizes={HALF} />
            </div>
          </figure>
        ))}
      </div>
    </details>
  );
}

export default function FlashSale() {
  const live = isSaleLive();
  const featured = findSalePackage("homepage-concept")!;
  const others = SALE_PACKAGES.filter((p) => p.id !== featured.id);

  return (
    <div className={`${fraunces.variable} ${s.page}`}>
      <JsonLd
        data={{
          "@context": "https://schema.org",
          "@type": "OfferCatalog",
          name: "Archer Design New Year Creative Sale",
          url: absoluteUrl("/flash-sale"),
          itemListElement: SALE_PACKAGES.map((p) => ({
            "@type": "Offer",
            price: p.price,
            priceCurrency: "USD",
            priceValidUntil: "2027-01-03",
            itemOffered: { "@type": "Service", name: p.name, description: p.get, provider: { "@type": "Organization", name: "Archer Design" } },
          })),
        }}
      />
      <a href="#main" className={s.skip}>Skip to content</a>

      <header className={s.header}>
        <Link href="/" className={s.brand}>Archer Design</Link>
        <nav aria-label="Sale page">
          <a href="#transformations">Before and after</a>
          <a href="#packages">Packages</a>
          <a href="#work">Work</a>
        </nav>
        <a href="#request" className={s.headerCta}>Start a request</a>
      </header>

      <main id="main">
        {live ? null : (
          <p className={s.ended}>
            The New Year sale ended {SALE_END_LABEL}. You can still send a request and I will reply with a current quote.
          </p>
        )}

        <section className={s.hero}>
          <div className={s.heroCopy}>
            <h1>
              <span>New Year.</span> <span>New Look.</span> <span className={s.gold}>Extraordinary Prices.</span>
            </h1>
            <p className={s.lede}>
              Give your business a fresh start in 2027 with professional websites, branding, graphics and creative
              experiences at remarkably affordable prices.
            </p>
            <div className={s.actions}>
              <a href="#packages" className={s.primary}>Explore the New Year Sale</a>
              <a href="#transformations" className={s.secondary}>See the Transformations</a>
            </div>
            <ChooseLink id={featured.id} className={s.offer}>
              <strong>$99</strong>
              <span>
                <b>Homepage redesign concept</b>
                One full homepage, designed for your business. Through {SALE_END_LABEL}.
              </span>
              <i aria-hidden="true">→</i>
            </ChooseLink>
          </div>
          <HeroStage />
        </section>

        <section className={s.proof} aria-label="Track record">
          <p>
            Archer Design is an established creative studio with years of hotel, restaurant and spa work behind it.
            These are special introductory prices for the New Year.
          </p>
          <dl>
            {PROOF.map(([value, label]) => (
              <div key={label}><dt>{label}</dt><dd>{value}</dd></div>
            ))}
          </dl>
          <small>Cumulative across tracked hospitality campaigns, not the result of any single client.</small>
        </section>

        <section id="transformations" className={s.section}>
          <div className={s.yearHead}>
            <p className={s.year} aria-hidden="true">
              <span>202</span><span className={s.digit}><span>6</span><span>7</span></span>
            </p>
            <div>
              <h2>Drag the line to see the change.</h2>
              <p>
                Each picture below is a capture of the page it names, unless the label says otherwise. The older Archer Design and
                Devon Archer pages were rebuilt from their original code.
              </p>
            </div>
          </div>

          <article className={s.study}>
            <Compare
              title="RCC Hospitality Consulting website"
              address="RCC Hospitality Consulting"
              before="/flash-sale/rcc-before.webp"
              after="/flash-sale/rcc-after.webp"
              beforeLabel="the business's own website, captured December 2026"
              afterLabel="the Archer Design redesign"
              sizes={WIDE}
              start={44}
            />
            <div className={s.studyText}>
              <h3>RCC Hospitality Consulting</h3>
              <p>
                A redesign of Rachel Cimino&rsquo;s consulting site. It opens in the kind of room her clients run, sorts her
                services into four clear choices and gives visitors one next step.
              </p>
              <dl>
                <div><dt>Before</dt><dd>Her website at rcchcpartners.com, captured December 28, 2026.</dd></div>
                <div><dt>After</dt><dd>My redesign, at its own preview address.</dd></div>
              </dl>
              <p className={s.links}><a href="https://rcc-hospitality.vercel.app/" target="_blank" rel="noopener noreferrer">Visit the redesign</a></p>
            </div>
            <FullPages name="RCC Hospitality Consulting" before="rcc-before-full" after="rcc-after-full" />
          </article>

          <div className={s.pair}>
            <article className={s.study}>
              <Compare
                title="Archer Design homepage"
                address="Archer Design"
                before="/flash-sale/archer-before.webp"
                after="/flash-sale/archer-after.webp"
                beforeLabel="June 2026 version"
                afterLabel="current version"
                sizes={HALF}
              />
              <div className={s.studyText}>
                <h3>Archer Design</h3>
                <p>My own site. A shorter headline, a larger picture and proof you can see before you scroll.</p>
                <dl>
                  <div><dt>Before</dt><dd>June 2026 homepage.</dd></div>
                  <div><dt>After</dt><dd>The homepage today.</dd></div>
                </dl>
                <p className={s.links}><Link href="/">Visit the homepage</Link></p>
              </div>
              <FullPages name="Archer Design" before="archer-before-full" after="archer-after-full" />
            </article>

            <article className={s.study}>
              <Compare
                title="Devon Archer portfolio"
                address="Devon Archer"
                before="/flash-sale/devon-before.webp"
                after="/flash-sale/devon-after.webp"
                beforeLabel="August 2026 version"
                afterLabel="current version"
                sizes={HALF}
              />
              <div className={s.studyText}>
                <h3>Devon Archer portfolio</h3>
                <p>From a dark page that looked like many others to one you can recognize from across the room.</p>
                <dl>
                  <div><dt>Before</dt><dd>August 2026 portfolio.</dd></div>
                  <div><dt>After</dt><dd>The portfolio today.</dd></div>
                </dl>
                <p className={s.links}><Link href="/devon">Visit the portfolio</Link></p>
              </div>
              <FullPages name="Devon Archer portfolio" before="devon-before-full" after="devon-after-full" beforeHeight={1050} />
            </article>
          </div>

          <article className={s.study}>
            <Compare
              title="AURA ONE product page"
              address="AURA ONE"
              before="/flash-sale/aura-before.webp"
              after="/flash-sale/aura-after.webp"
              beforeLabel="illustrative example of a conventional product page"
              afterLabel="the AURA ONE 3D experience"
              sizes={WIDE}
              start={56}
            />
            <div className={s.studyText}>
              <h3>AURA ONE</h3>
              <p>
                A concept brand I invented to show what a product page can do when the product is the page. Turn the
                headphones, open them up and change the color as you scroll.
              </p>
              <dl>
                <div><dt>Before</dt><dd><mark>Illustrative demonstration.</mark> A standard shop layout I made for this comparison. It was never a real site.</dd></div>
                <div><dt>After</dt><dd>My independent AURA ONE concept, live online.</dd></div>
              </dl>
              <p className={s.links}><a href="https://aura-one-devon-gifs-projects.vercel.app/" target="_blank" rel="noopener noreferrer">Open the 3D experience</a></p>
            </div>
            <details className={s.more}>
              <summary>See more of the experience</summary>
              <div className={s.stills}>
                {([["aura-driver", "Exploded view of the speaker driver"], ["aura-teal", "Color picker showing the teal version"], ["aura-champagne", "Champagne headphones on a warm background"]] as const).map(([src, alt]) => (
                  <Image key={src} src={`/flash-sale/${src}.webp`} alt={alt} width={1440} height={900} sizes={HALF} />
                ))}
              </div>
            </details>
          </article>
        </section>

        <section id="packages" className={`${s.section} ${s.packages}`}>
          <h2>Pick one. Know the price.</h2>
          <p className={s.sectionLede}>
            New Year prices through {SALE_END_LABEL}. You supply the content and assets, and I confirm the scope before
            you pay anything.
          </p>

          <article className={s.featured}>
            <p className={s.bigPrice}>$99</p>
            <div>
              <h3>{featured.name}</h3>
              <p>{featured.summary}</p>
              <dl>
                <div><dt>You get</dt><dd>{featured.get}</dd></div>
                <div><dt>You send</dt><dd>{featured.send}</dd></div>
                <div><dt>Quoted separately</dt><dd>{featured.extra}</dd></div>
              </dl>
              <div className={s.featuredFoot}>
                <ChooseLink id={featured.id} className={s.primary}>Request a homepage concept</ChooseLink>
                <span>{featured.revision}</span>
              </div>
            </div>
          </article>

          <ul className={s.list}>
            {others.map((p) => (
              <li key={p.id}>
                <p className={s.price}>${p.price}</p>
                <div className={s.what}>
                  <h3>{p.name}</h3>
                  <p>{p.summary}</p>
                </div>
                <dl>
                  <div><dt>You get</dt><dd>{p.get} {p.revision}</dd></div>
                  <div><dt>You send</dt><dd>{p.send}</dd></div>
                  <div><dt>Quoted separately</dt><dd>{p.extra}</dd></div>
                </dl>
                <ChooseLink id={p.id} className={s.secondary} label={`Request this package: ${p.name}, $${p.price}`}>Request this</ChooseLink>
              </li>
            ))}
          </ul>
        </section>

        <section id="work" className={s.workSection}>
          <div className={s.workHead}>
            <h2>Made for real hotels, restaurants and a spa.</h2>
            <p>Menus, flyers, social graphics and motion for Hotel Indigo Pittsburgh, Hampton Inn, Eliza Hot Metal Bistro and Elements Salon &amp; Wellness Spa.</p>
          </div>
          <div className={s.rail} tabIndex={0} role="region" aria-label="Hospitality work, scrolls sideways">
            {WORK.map((item) => (
              <figure key={item.src}>
                <Image src={`/flash-sale/${item.src}.webp`} alt={`${item.kind} for ${item.client}`} width={item.w} height={item.h} sizes="(max-width: 700px) 74vw, 420px" />
                <figcaption><b>{item.client}</b>{item.kind}</figcaption>
              </figure>
            ))}
          </div>
          <div className={s.motion}>
            {([["studio-room-timelapse", "Hotel room moving from day to night", "Room timelapse"], ["studio-pancake-pour", "Chocolate sauce poured over pancakes", "Food motion"]] as const).map(([file, alt, name]) => (
              <figure key={file}>
                <video controls muted loop playsInline preload="none" poster={`/devon/studio/${file}-poster.jpg`} aria-label={alt}>
                  <source src={`/devon/studio/${file}.webm`} type="video/webm" />
                  <source src={`/devon/studio/${file}.mp4`} type="video/mp4" />
                </video>
                <figcaption><b>{name}</b>Studio motion sample</figcaption>
              </figure>
            ))}
          </div>
          <p className={s.links}><Link href="/devon/hospitality">See more hospitality work</Link></p>
        </section>

        <section id="request" className={s.request}>
          <div className={s.requestCopy}>
            <h2>Tell me what you need.</h2>
            <ol>
              <li><b>Send the request.</b> It takes a couple of minutes and costs nothing.</li>
              <li><b>I confirm by email.</b> You get the exact scope and whether your date works.</li>
              <li><b>You pay, then I start.</b> Small projects are paid upfront. Larger custom work starts with a 50% deposit.</li>
            </ol>
            <p>Prefer email? Write to <a href={`mailto:${SALE_INBOX}`}>{SALE_INBOX}</a>.</p>
          </div>
          <IntakeForm />
        </section>

        <section className={s.questions}>
          <h2>Before you ask</h2>
          <div>
            {QUESTIONS.map((item) => (
              <details key={item.q}>
                <summary>{item.q}</summary>
                <p>{item.a}</p>
              </details>
            ))}
          </div>
        </section>
      </main>

      <footer className={s.footer}>
        <p>Archer Design LLC. Working remotely with businesses across the US.</p>
        <nav aria-label="Footer">
          <Link href="/">Archer Design</Link>
          <Link href="/devon">Devon Archer portfolio</Link>
          <Link href="/packages">Ongoing creative support</Link>
        </nav>
      </footer>
    </div>
  );
}
