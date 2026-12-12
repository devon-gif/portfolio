import Link from "next/link";
import { ArrowUpRight } from "lucide-react";
import { PortfolioMobileNav } from "./PortfolioMobileNav";
import opus from "../opus.module.css";
import sub from "../subpage.module.css";

/**
 * Shared navigation, contact block and footer for the /devon sub-pages, so
 * every page carries the same pill nav and closing section as the homepage.
 * Links mirror the homepage nav; project pages highlight Work.
 */

export type NavKey = "work" | "investor" | "hospitality" | "illustration" | "ai" | "skills" | "about";
const LINKS = [
  {key: "work", label: "Work", href: "/devon#work"},
  {key: "about", label: "About", href: "/devon#about"},
  {key: "resume", label: "Résumé", href: "/devon/resume.pdf"},
];

export function PortfolioNav({ current }: { current: NavKey }) {
  return (
    <header className={`${opus.nav} ${sub.portfolioNav}`}>
      <Link className={opus.mark} href="/devon" aria-label="Devon Archer portfolio home">
        DA
      </Link>
      <nav className={sub.navLinks} aria-label="Portfolio">
        {LINKS.map((l) => (
          <a key={l.key} href={l.href} aria-current={l.key === current ? "page" : undefined}>
            {l.label}
          </a>
        ))}
      </nav>
      <PortfolioMobileNav links={LINKS} current={current} />
      <a className={opus.cta} data-direct-email href="mailto:heydevon@gmail.com">
        Email Devon <i aria-hidden="true">↗</i>
      </a>
    </header>
  );
}

export function Crumb({ label }: { label: string }) {
  return (
    <p className={sub.crumb}>
      <Link href="/devon">Devon Archer</Link>
      <span aria-hidden="true">/</span>
      <span>{label}</span>
    </p>
  );
}

export function PortfolioContact({ title = "Let's build something people walk up to." }: { title?: string }) {
  return (
    <section className={opus.contact} id="contact">
      <div className={`${opus.panel} ${opus.contactMain}`}>
        <p className={opus.eyebrow}>
          <b /> Work with me
        </p>
        <h2>{title}</h2>
        <a className={opus.pill} data-direct-email href="mailto:heydevon@gmail.com">
          Email Devon{" "}
          <i>
            <ArrowUpRight size={15} />
          </i>
        </a>
      </div>
      <div className={opus.links}>
        <a className={opus.linkTile} href="/devon/resume.pdf"><span>Résumé (PDF)</span><ArrowUpRight /></a>
        <Link className={opus.linkTile} href="/contact?service=project"><span>Start a project</span><ArrowUpRight /></Link>
        <a className={opus.linkTile} href="https://github.com/devon-gif" target="_blank" rel="noreferrer">
          <span>GitHub</span>
          <ArrowUpRight />
        </a>
        <a className={opus.linkTile} href="https://www.linkedin.com/in/devonarcher" target="_blank" rel="noreferrer">
          <span>LinkedIn</span>
          <ArrowUpRight />
        </a>
        <Link className={opus.linkTile} href="/devon">
          <span>Full portfolio</span>
          <ArrowUpRight />
        </Link>
        <Link className={opus.linkTile} href="/">
          <span>Archer Design</span>
          <ArrowUpRight />
        </Link>
      </div>
    </section>
  );
}

export function PortfolioFooter() {
  return (
    <footer className={opus.footer}>
      <span>© 2026 Devon Archer</span>
      <span>Salt Lake City, Utah · Working remotely</span>
    </footer>
  );
}
