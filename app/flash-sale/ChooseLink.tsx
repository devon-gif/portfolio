"use client";

import type { ReactNode } from "react";

export const CHOOSE_EVENT = "archer:choose-package";

/** Jumps to the request form with this package already selected. Works as a plain anchor without JS. */
export function ChooseLink({ id, className, children, label }: { id: string; className?: string; children: ReactNode; label?: string }) {
  return (
    <a
      href="#request"
      className={className}
      aria-label={label}
      onClick={() => window.dispatchEvent(new CustomEvent(CHOOSE_EVENT, { detail: id }))}
    >
      {children}
    </a>
  );
}
