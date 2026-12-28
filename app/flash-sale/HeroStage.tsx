"use client";

import Image from "next/image";
import { useState } from "react";
import s from "./sale.module.css";

const SCREENS = [
  { id: "rcc", address: "RCC Hospitality Consulting", eager: true },
  { id: "devon", address: "Devon Archer portfolio", eager: false },
  { id: "aura", address: "AURA ONE", eager: false },
] as const;

/** Decorative loop: a gold line sweeps each window from its old look to the new one. */
export function HeroStage() {
  const [paused, setPaused] = useState(false);
  return (
    <div className={s.stageWrap}>
      <div className={s.stage} data-paused={paused} aria-hidden="true">
        {SCREENS.map((screen) => (
          <div key={screen.id} className={`${s.window} ${s.float}`} data-screen={screen.id}>
            <div className={s.bar}><i /><i /><i /><span>{screen.address}</span></div>
            <div className={s.sweep}>
              <Image src={`/flash-sale/${screen.id}-before.webp`} alt="" fill sizes="(max-width: 900px) 92vw, 56vw" loading={screen.eager ? "eager" : "lazy"} />
              <div className={s.sweepAfter}>
                <Image src={`/flash-sale/${screen.id}-after.webp`} alt="" fill sizes="(max-width: 900px) 92vw, 56vw" loading={screen.eager ? "eager" : "lazy"} fetchPriority={screen.eager ? "high" : "auto"} />
              </div>
              <span className={s.sweepLine} />
            </div>
          </div>
        ))}
      </div>
      <button type="button" className={s.pause} onClick={() => setPaused((p) => !p)}>
        {paused ? "Play animation" : "Pause animation"}
      </button>
    </div>
  );
}
