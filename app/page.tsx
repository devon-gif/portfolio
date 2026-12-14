import type { Metadata } from "next";
import Image from "next/image";
import { Cormorant_Garamond } from "next/font/google";
import { ArrowRight, ArrowUpRight } from "lucide-react";
import { JsonLd } from "@/components/marketing/JsonLd";
import { CampaignPreview } from "@/components/marketing/CampaignPreview";
import { StudioMenu } from "@/components/marketing/StudioMenu";
import { CREATIVE_PLANS } from "@/lib/creative-pricing";
import { CALENDLY_URL, serviceJsonLd, absoluteUrl } from "@/lib/seo";
import s from "./studio-home.module.css";

const display = Cormorant_Garamond({
  variable: "--editorial", subsets: ["latin"], weight: ["500"], style: ["normal", "italic"],
});
const title = "Archer Design | Hospitality Design & Motion";
const description = "Monthly creative support for hotels, restaurants and spas. Devon Archer turns your existing property photos and offers into reels, social graphics and campaign materials.";
export const metadata: Metadata = {
  title: { absolute: title }, description, alternates: { canonical: "/" },
  openGraph: { title, description, url: "/", images: ["/devon/promo-generator/winter-wide.jpg"] },
  twitter: { card: "summary_large_image", title, description, images: ["/devon/promo-generator/winter-wide.jpg"] },
};

const contact = "/contact?service=ongoing-creative";
const navigation = [
  { label: "Work", href: "#work" }, { label: "Sample month", href: "#month" },
  { label: "Packages", href: "#pricing" }, { label: "Contact", href: contact },
];
const services = [
  { label: "Hotels", href: "/hotels" }, { label: "Restaurants", href: "/restaurants" },
  { label: "Spas", href: "/spa-salon-creative-support" },
];
const logos = [
  ["Hampton by Hilton", "Hampton-Brand-Logo_TM_CMYK_Full-Color.png"],
  ["Hotel Indigo Pittsburgh", "PITTSBURGH UNI-OAK_RGB_canvas_white_no_background.png"],
  ["Eliza Hot Metal Bistro", "ELIZA LOGO UPDATE WHITE.png"],
  ["Elements Salon & Wellness", "Elements Full logo- NO BACK GROUND.png"],
];
const work = [
  {
    title: "Hotel Indigo Pittsburgh", type: "Hotel · Group sales", image: "hotel-indigo-pittsburgh-wedding-room-block",
    alt: "Hotel Indigo wedding room block creative showing rooms and gathering spaces",
    copy: "Couples booking a wedding block want to see where guests will stay. I put the rooms and gathering spaces together in one post the sales team could share.",
  },
  {
    title: "Eliza Hot Metal Bistro", type: "Restaurant · Seasonal menu", image: "eliza-hot-metal-bistro-july-menu",
    alt: "Eliza’s July menu and food photographs",
    copy: "A monthly menu changes fast. I paired the July specials with close-ups of the food so guests could see what was new. The Facebook post recorded 120,900 impressions.",
  },
  {
    title: "Elements Salon & Wellness", type: "Spa · Local event", image: "hampton-inn-greensburg-elements-floating-sound-bath",
    alt: "Floating sound bath promotion for Elements and Hampton Inn Greensburg",
    copy: "A floating sound bath takes a little explaining. I brought the spa and hotel together in one event graphic with the experience, location and details guests needed to attend.",
  },
];
const month = [
  ["Winter escape", "Room photos and offer dates", "A Reel, a feed post and a lobby screen", "Two nights by the fire, breakfast for two and a little extra time to sleep in. Ask for the Winter Escape rate."],
  ["Weekend breakfast", "A menu and a short clip from the kitchen", "A breakfast Reel with a caption", "A slow morning starts with pancakes. Join us downstairs for breakfast this weekend."],
  ["Live music", "Artist photo, venue and set time", "An event poster and a reminder Story", "Make a night of it. Dinner first, then live music in the lounge this Friday."],
  ["Late checkout", "Room photo and checkout policy", "A departure-day graphic for the front desk", "Need a little more time? Ask the front desk about late checkout before you head out."],
];
const monthly = CREATIVE_PLANS.find(p => p.id === "essential-creative-1299")!;
const pilot = CREATIVE_PLANS.find(p => p.kind === "pilot")!;

export default function StudioHome() {
  return (
    <div className={display.variable + " " + s.site} id="top">
      <JsonLd data={{
        ...serviceJsonLd({name: title, description, path: "/", serviceType: "Hospitality design and motion"}),
        offers: [monthly, pilot].map(plan => ({
          "@type": "Offer", name: plan.name, priceCurrency: "USD",
          price: plan.price.replace(/[^0-9.]/g, ""), url: absoluteUrl("/packages#pricing"),
          description: plan.features[0],
        })),
      }} />
      <header className={s.header}>
        <div className={s.wrap}>
          <a href="#top" aria-label="Archer Design home" className={s.brand}>Archer <i>Design</i></a>
          <nav aria-label="Main" className={s.desktop}>
            {navigation.map(link => <a key={link.href} href={link.href}>{link.label}</a>)}
            <a href={CALENDLY_URL} className={s.button}>Book an intro <ArrowUpRight size={17} /></a>
          </nav>
          <StudioMenu links={[...navigation, ...services, { label: "Book a 30-minute intro", href: CALENDLY_URL }]} />
        </div>
      </header>
      <main>
        <section className={s.wrap + " " + s.hero}>
          <div>
            <p className={s.label}>Hospitality design studio</p>
            <h1>Your hotel photos. <i>A month of</i> finished content.</h1>
            <p className={s.intro}>Send your photos, menus and event dates. I’ll turn them into reels, social posts and captions ready for your team to approve.</p>
            <div className={s.actions}>
              <a className={s.button} href="#month">See a sample month <ArrowRight size={18} /></a>
              <a className={s.under} href={CALENDLY_URL}>Book a 30-minute intro</a>
            </div>
          </div>
          <CampaignPreview />
        </section>

        <div id="clients" className={s.clients}>
          <div className={s.wrap}>
            <p className={s.label}>Selected property work</p>
            {logos.map(([name,file]) => <div key={name}><Image fill sizes="140px" src={"/archer-preview/logos/" + encodeURIComponent(file)} alt={name} /></div>)}
          </div>
        </div>

        <section className={s.wrap + " " + s.section} id="work">
          <div className={s.row}>
            <div><p className={s.label}>Client campaigns</p><h2>Work for <i>real properties.</i></h2></div>
            <a className={s.under} href="/devon/motion">Browse the motion &amp; design library ↗</a>
          </div>
          <div className={s.cases}>
            {work.map(item => (
              <article key={item.title}>
                <a href={"/tcrm/images/" + item.image + ".png"} target="_blank" rel="noopener noreferrer" className={s.art} aria-label={"Enlarge " + item.title + " creative in a new tab"}>
                  <Image fill sizes="(max-width:720px) 90vw, 32vw" src={"/tcrm/images/" + item.image + ".png"} alt={item.alt} />
                  <span><ArrowUpRight size={19} /></span>
                </a>
                <p className={s.label}>{item.type}</p>
                <h3>{item.title}</h3><p>{item.copy}</p>
              </article>
            ))}
          </div>
          <aside className={s.result}>
            <p><strong>480,800</strong> impressions</p>
            <div><h3>Breakfast at Eliza</h3><p>The October 4, 2025 Halloween Breakfast post reached 193,700 people and recorded 22,700 engagements on Facebook.</p>
            <a href="/devon/social-performance" className={s.under}>See the ContentStudio report ↗</a></div>
          </aside>
        </section>

        <section className={s.wrap + " " + s.section} id="investor-intelligence">
          <div style={{borderRadius:24,padding:"clamp(28px,5vw,64px)",background:"radial-gradient(ellipse at 90% 0%,#167f7b,#173e37 65%)",color:"#f5f4e9",boxShadow:"0 20px 60px #12332d22"}}>
            <p className={s.label} style={{color:"#b8d9c5"}}>Creative technology · Independent concept</p>
            <h2 style={{color:"#f5f4e9",marginTop:14}}>Clarity is <i style={{color:"#b8dfc0"}}>capital.</i></h2>
            <p style={{maxWidth:650,color:"#d6e8df"}}>Explore AUREL Capital Intelligence: a fully interactive investor dashboard, investment simulator and editorial presentation, built around fictional real estate data.</p>
            <div className={s.actions}>
              <a className={s.button} href="/aurel/index.html" style={{background:"#f2f3e9",color:"#173e37"}}>Explore the live experience <ArrowUpRight size={17} /></a>
              <a href="/contact?service=project" className={s.under} style={{color:"#e4f0e8"}}>Discuss your project ↗</a>
            </div>
          </div>
        </section>

        <section id="month" className={s.month}>
          <div className={s.wrap + " " + s.section}>
            <div id="process">
              <p className={s.label}>A sample month · Halcyon concept</p>
              <h2>Four weeks <i>at a glance.</i></h2>
              <p>Start with the offer dates and photos you already have. I’ll send a first cut for your notes, then deliver approved files sized for each channel.</p>
              <p>This example is for a fictional hotel. We’ll agree on the mix of work and hours before we start.</p>
              <a className={s.under} href={contact}>Plan my month <ArrowRight size={16} /></a>
            </div>
            <div className={s.weeks}>
              {month.map(([name, input, output, caption], i) => (
                <details key={name} name="week" open={i === 0}>
                  <summary><span>0{i + 1}</span>{name}</summary>
                  <p><strong>You send</strong> {input}</p><p><strong>I deliver</strong> {output}</p>
                  <blockquote>“{caption}”</blockquote>
                </details>
              ))}
            </div>
          </div>
        </section>

        <section id="pricing" className={s.wrap + " " + s.section}>
          <div className={s.row}>
            <div><p className={s.label}>Creative support</p><h2>Ways to <i>work together.</i></h2></div>
            <a className={s.under} href="/packages#pricing">Compare all packages ↗</a>
          </div>
          <div className={s.plans} id="packages">
            {[monthly, pilot].map(plan => <article key={plan.id}>
              <p className={s.label}>{plan.name}</p>
              <h3>{plan.price}<small>{plan.kind === "pilot" ? " one time" : " / month"}</small></h3>
              <p>{plan.features[0]}. {plan.kind === "pilot" ? "Try a month of campaigns and motion with a weekly check-in." : "For regular menu changes, social graphics and light motion."}</p>
              <a className={s.under} href={"/contact?plan=" + plan.id}>{plan.kind === "pilot" ? "Discuss a pilot" : "Ask about monthly support"} <ArrowRight size={16} /></a>
            </article>)}
            <article>
              <p className={s.label}>Custom support</p><h3>Let’s talk</h3>
              <p>Launching something special or working across several properties? Tell me what’s coming up.</p>
              <a className={s.under} href={contact}>Discuss the scope <ArrowRight size={16} /></a>
            </article>
          </div>
        </section>
      </main>
      <footer className={s.footer} id="contact">
        <div className={s.wrap}>
          <h2>What’s next <i>at your property?</i></h2>
          <div className={s.actions}>
            <a href={CALENDLY_URL} className={s.button}>Book a 30-minute intro <ArrowUpRight size={17} /></a>
            <a href={contact} className={s.under}>Send a message</a>
          </div>
          <nav aria-label="More from Archer Design">
            <span>© {new Date().getFullYear()} Archer Design</span>
            {services.map(item => <a key={item.href} href={item.href}>{item.label}</a>)}
            <a href="/aurel/index.html">Investor intelligence lab</a><a href="/devon/investor-deal-rooms">Investor work</a><a href="/devon">Devon’s portfolio ↗</a>
          </nav>
        </div>
      </footer>
    </div>
  );
}
