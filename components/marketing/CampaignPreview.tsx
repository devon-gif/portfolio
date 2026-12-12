"use client";

import { useEffect, useRef, useState } from "react";
import { Play, Pause, RotateCcw } from "lucide-react";
import s from "@/app/studio-home.module.css";

const formats = [
  ["story", "Vertical Reel"],
  ["square", "Square feed post"],
  ["wide", "Wide lobby screen"],
] as const;

export function CampaignPreview() {
  const stage = useRef<HTMLDivElement>(null);
  const [state, setState] = useState<"ready" | "playing" | "paused" | "ended" | "failed">("ready");
  const attempt = useRef(0);

  function pause() {
    attempt.current++;
    stage.current?.querySelectorAll("video").forEach(video => video.pause());
    setState("paused");
  }

  useEffect(() => {
    if (state !== "playing" || !stage.current) return;
    const observer = new IntersectionObserver(([entry]) => { if (!entry.isIntersecting) pause(); });
    observer.observe(stage.current);
    return () => observer.disconnect();
  }, [state]);

  function toggle() {
    if (state === "playing") return pause();
    const current = ++attempt.current;
    const videos = Array.from(stage.current!.querySelectorAll("video"));
    setState("playing");
    Promise.all(videos.map((video) => {
      if (state !== "paused") video.currentTime = 0;
      return video.play();
    })).catch(() => {
      if (attempt.current !== current) return;
      videos.forEach(video => video.pause());
      setState("failed");
    });
  }

  return (
    <figure className={s.preview}>
      <div ref={stage} className={s.formats}>
        {formats.map(([key, label]) => (
          <video key={key} muted playsInline preload="none"
            aria-label={label + " for Halcyon’s Winter Escape offer"}
            src={`/devon/promo-generator/winter-${key}.mp4`}
            poster={`/devon/promo-generator/winter-${key}.jpg`}
            onEnded={() => {
              const videos = stage.current?.querySelectorAll("video");
              if (videos && Array.from(videos).every(v => v.ended)) {
                videos.forEach(v => v.load());
                setState("ended");
              }
            }} />
        ))}
      </div>
      <figcaption>
        <span>Halcyon <span aria-hidden>·</span> Concept campaign</span>
        {state === "failed" ? <a href="/devon/promo-generator">View project ↗</a> :
          <button type="button" onClick={toggle}>
            {state === "playing" ? <Pause size={15} /> : state === "ended" ? <RotateCcw size={15} /> : <Play size={15} />}
            {state === "playing" ? "Pause" : state === "paused" ? "Resume" : state === "ended" ? "Replay" : "Play all three"}
          </button>}
      </figcaption>
    </figure>
  );
}
