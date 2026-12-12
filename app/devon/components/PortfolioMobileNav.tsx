"use client";

import { useRef } from "react";
import { ChevronDown } from "lucide-react";
import sub from "../subpage.module.css";

type Props = {
  links: readonly { href: string; label: string; key: string }[];
  current: string;
};

export function PortfolioMobileNav({ links, current }: Props) {
  const menu = useRef<HTMLDetailsElement>(null);

  return (
    <details className={sub.mobileNav} ref={menu}
      onBlur={e => { if (!e.currentTarget.contains(e.relatedTarget)) e.currentTarget.open = false; }}
      onKeyDown={e => {
        if (e.key === "Escape") {
          e.currentTarget.open = false;
          e.currentTarget.querySelector("summary")?.focus();
        }
      }}>
      <summary>Menu <ChevronDown size={15} aria-hidden="true" /></summary>
      <nav aria-label="Portfolio mobile navigation">
        {links.map((link) => (
          <a
            key={link.key}
            href={link.href}
            aria-current={link.key === current ? "page" : undefined}
            onClick={() => { if (menu.current) menu.current.open = false; }}
          >
            {link.label}
          </a>
        ))}
      </nav>
    </details>
  );
}
