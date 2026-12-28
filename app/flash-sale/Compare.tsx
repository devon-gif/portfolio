"use client";

import Image from "next/image";
import { useRef, useState, type CSSProperties, type PointerEvent } from "react";
import s from "./sale.module.css";

type Props = {
  title: string;
  address: string;
  before: string;
  after: string;
  beforeLabel: string;
  afterLabel: string;
  sizes: string;
  start?: number;
};

/**
 * Before/after comparison. Pointer users drag anywhere on the picture; keyboard
 * and screen reader users get a native range input that drives the same value.
 */
export function Compare({ title, address, before, after, beforeLabel, afterLabel, sizes, start = 50 }: Props) {
  const [value, setValue] = useState(start);
  const stage = useRef<HTMLDivElement>(null);

  function follow(event: PointerEvent<HTMLDivElement>) {
    const box = stage.current?.getBoundingClientRect();
    if (!box) return;
    setValue(Math.min(100, Math.max(0, Math.round(((event.clientX - box.left) / box.width) * 1000) / 10)));
  }

  return (
    <div className={s.window}>
      <div className={s.bar} aria-hidden="true">
        <i /><i /><i />
        <span>{address}</span>
      </div>
      <div
        ref={stage}
        className={s.compare}
        style={{ "--x": `${value}%` } as CSSProperties}
        onPointerDown={(event) => {
          if (event.button !== 0) return;
          event.currentTarget.setPointerCapture(event.pointerId);
          follow(event);
        }}
        onPointerMove={(event) => {
          if (event.currentTarget.hasPointerCapture(event.pointerId)) follow(event);
        }}
      >
        <Image src={after} alt={`${title}, after: ${afterLabel}`} fill sizes={sizes} draggable={false} />
        <div className={s.beforeLayer}>
          <Image src={before} alt={`${title}, before: ${beforeLabel}`} fill sizes={sizes} draggable={false} />
        </div>
        <span className={s.tagBefore} style={{ opacity: value < 12 ? 0 : 1 }} aria-hidden="true">Before</span>
        <span className={s.tagAfter} style={{ opacity: value > 88 ? 0 : 1 }} aria-hidden="true">After</span>
        <input
          type="range"
          min={0}
          max={100}
          step={1}
          value={Math.round(value)}
          onChange={(event) => setValue(Number(event.target.value))}
          className={s.range}
          aria-label={`${title}: how much of the before version is showing`}
          aria-valuetext={`${Math.round(value)}% before, ${100 - Math.round(value)}% after`}
        />
        <div className={s.midnight} aria-hidden="true">
          <b><svg viewBox="0 0 24 24" width="20" height="20"><path d="M9 6 3 12l6 6M15 6l6 6-6 6" fill="none" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round" /></svg></b>
        </div>
      </div>
    </div>
  );
}
