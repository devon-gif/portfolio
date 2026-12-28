// New Year 2027 sale: packages, dates and copy shared by the page, the intake
// form, the request API and the homepage strip. No secrets in this file.

/** Midnight ending January 3, 2027 in Honolulu, so the last US time zone gets the full day. */
export const SALE_ENDS_AT = Date.UTC(2027, 0, 4, 10, 0, 0);
export const SALE_END_LABEL = "January 3, 2027";
export const SALE_INBOX = "hello@archerdesign.shop";

export function isSaleLive(now: number = Date.now()): boolean {
  return now < SALE_ENDS_AT;
}

export type SalePackage = {
  id: string;
  price: number;
  name: string;
  summary: string;
  get: string;
  send: string;
  extra: string;
  revision: string;
};

export const SALE_PACKAGES = [
  {
    id: "social-graphics",
    price: 49,
    name: "Five branded social media graphics",
    summary: "A matched set for one promotion, launch or month of posts.",
    get: "Five static graphics in one feed size, delivered as PNG or JPG.",
    send: "Logo, brand colors, photos and the text for each post.",
    extra: "Captions, posting, animation and extra sizes.",
    revision: "One revision round included.",
  },
  {
    id: "menu-flyer",
    price: 49,
    name: "Menu or promotional flyer redesign",
    summary: "One page, cleaned up and easy to read.",
    get: "One single-sided page as a print-ready PDF and a web image.",
    send: "The current menu or flyer, final prices and text, logo and photos.",
    extra: "Printing, copywriting, photography and extra pages.",
    revision: "One revision round included.",
  },
  {
    id: "promo-video",
    price: 79,
    name: "Short promotional video edit",
    summary: "Your clips or photos, cut into one short promo.",
    get: "One edit up to 30 seconds with on-screen text, in one aspect ratio.",
    send: "Footage or photos, logo, the offer, and music you have rights to.",
    extra: "Filming, voiceover, licensed music and extra cutdowns.",
    revision: "One revision round included.",
  },
  {
    id: "homepage-concept",
    price: 99,
    name: "Homepage redesign concept",
    summary: "See what your homepage could look like before you pay for a rebuild.",
    get: "One full homepage design for desktop, delivered as image and PDF files.",
    send: "Your website link, logo, photos and any copy you want kept.",
    extra: "Development, inner pages, copywriting and launch.",
    revision: "One revision round included.",
  },
  {
    id: "website-fixes",
    price: 99,
    name: "Focused website fixes",
    summary: "One problem area on a site you already have.",
    get: "One focused fix or tidy-up on one page, such as a broken mobile layout or form.",
    send: "The page link, what is wrong, and editor access once the job is confirmed.",
    extra: "New pages, redesigns, migrations and platform or plugin fees.",
    revision: "One follow-up check included.",
  },
  {
    id: "presentation",
    price: 99,
    name: "Five-slide presentation redesign",
    summary: "Five slides you already have, made clear and consistent.",
    get: "Five redesigned slides as an editable PowerPoint file and a PDF.",
    send: "The current deck, logo, brand colors and final text.",
    extra: "Writing, research, new charts from raw data and extra slides.",
    revision: "One revision round included.",
  },
  {
    id: "ai-automation",
    price: 99,
    name: "AI automation troubleshooting",
    summary: "One workflow that stopped working or never quite did.",
    get: "One workflow reviewed, then fixed or returned with written next steps.",
    send: "What it should do, what it does now, and access once the job is confirmed.",
    extra: "New automations, ongoing support and tool or API fees.",
    revision: "One follow-up check included.",
  },
  {
    id: "single-page-site",
    price: 199,
    name: "Single-page responsive website",
    summary: "A real, working page for a business that needs to be online.",
    get: "One designed and built page with up to five sections, for phone and desktop.",
    send: "Final copy, photos, logo, and your domain and hosting details.",
    extra: "Domain, hosting, online stores, booking systems and extra pages.",
    revision: "One revision round included.",
  },
] as const satisfies readonly SalePackage[];

export const SALE_PACKAGE_IDS = SALE_PACKAGES.map((p) => p.id);

export function findSalePackage(id: string): SalePackage | undefined {
  return SALE_PACKAGES.find((p) => p.id === id);
}
