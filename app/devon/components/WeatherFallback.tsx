"use client";

import { useEffect, useRef } from "react";
import s from "../feature.module.css";

/** A lightweight interpretation over the original still for displays without WebGL 2. */
export default function WeatherFallback({ scene }: { scene: string }) {
  const canvas = useRef<HTMLCanvasElement>(null);
  const weather = scene.includes("snow") ? "snow" : scene.includes("rain") ? "rain"
    : scene.includes("night") ? "night" : "golden";

  useEffect(() => {
    const el = canvas.current;
    const ctx = el?.getContext("2d");
    if (!el || !ctx) return;
    const reduced = window.matchMedia("(prefers-reduced-motion: reduce)");
    const drops = Array.from({length: weather === "rain" ? 200 : 120}, () => ({
      x: Math.random(), y: Math.random(), z: Math.random() * .8 + .2,
    }));
    let raf = 0;
    let visible = false;
    function draw(t: number) {
      const c = ctx!;
      const {width, height} = c.canvas;
      c.clearRect(0, 0, width, height);
      const seconds = t / 1000;
      for (const point of drops) {
        const {x, y, z} = point;
        const speed = weather === "rain" ? .91 : weather === "snow" ? .16 : weather === "night" ? 0 : -.046;
        const py = ((y + seconds * speed * z) % 1 + 1) % 1;
        const drift = weather === "rain" ? -py * .12 : weather === "night" ? 0 : .034 * Math.sin(seconds * .82 + y * 21);
        const px = (x + drift + 1) % 1;
        c.globalAlpha = (.42 + .31 * Math.sin(8*x + seconds*1.8)) * z;
        c.beginPath();
        if (weather === "rain") {
          c.moveTo(px * width, py * height);
          c.lineTo(px * width - 4*z, py * height + 22*z);
          c.strokeStyle = "#dbebff";
          c.lineWidth = 1.4 * z;
          c.stroke();
        } else {
          c.arc(px * width, py * height, (weather === "snow" ? 3.5 : 2.2) * z, 0, 2*Math.PI);
          c.fillStyle = weather === "golden" ? "#ffe8a2" : "#effaff";
          c.fill();
        }
      }
      if (visible && !reduced.matches) raf = requestAnimationFrame(draw);
    }
    function sync() {
      cancelAnimationFrame(raf);
      if (visible) draw(performance.now());
    }
    const observer = new IntersectionObserver(([entry]) => { visible = entry.isIntersecting; sync(); });
    observer.observe(el);
    reduced.addEventListener("change", sync);
    return () => { observer.disconnect(); cancelAnimationFrame(raf); reduced.removeEventListener("change",sync); };
  }, [weather]);

  return <div className={s.fallback} data-weather={weather}>
    <canvas ref={canvas} width={1024} height={600} aria-hidden="true" />
    <span>2D preview · {weather === "golden" ? "golden hour" : weather}</span>
  </div>;
}
