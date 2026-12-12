"use client";

import { useRef } from "react";
import { Menu } from "lucide-react";
import s from "./StudioMenu.module.css";

export function StudioMenu({ links }: { links: readonly { label: string; href: string }[] }) {
  const menu = useRef<HTMLDetailsElement>(null);
  function dismiss(restoreFocus = false) {
    if (!menu.current) return;
    menu.current.open = false;
    if (restoreFocus) menu.current.querySelector("summary")?.focus();
  }
  return (
    <details ref={menu} className={s.menu}
      onBlur={event => { if (!event.currentTarget.contains(event.relatedTarget)) dismiss(); }}
      onKeyDown={event => { if (event.key === "Escape") dismiss(true); }}>
      <summary>Menu <Menu size={17} aria-hidden /></summary>
      <nav aria-label="Mobile navigation">
        {links.map(item => <a key={item.href} onClick={() => dismiss()} href={item.href}>{item.label}</a>)}
      </nav>
    </details>
  );
}
