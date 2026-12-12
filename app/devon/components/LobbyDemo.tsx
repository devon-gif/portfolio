"use client";

import Image from "next/image";
import { useEffect, useRef, useState } from "react";
import { Play, Square } from "lucide-react";
import { LIVING_LOBBY_SRC } from "./LivingLobbyPreview";
import WeatherFallback from "./WeatherFallback";
import s from "../feature.module.css";

const scenes = [
  ["Golden hour", "phase=golden"],
  ["Snow", "phase=dusk&weather=snow"],
  ["Rain", "phase=dusk&weather=rain"],
  ["Night", "phase=night"],
];

export default function LobbyDemo() {
  const [scene, setScene] = useState("");
  const [loaded, setLoaded] = useState("");
  const [fallback, setFallback] = useState(false);
  const frame = useRef<HTMLIFrameElement>(null);
  useEffect(() => {
    if (!frame.current) return;
    const observer = new IntersectionObserver(([entry]) => {
      const type = entry.isIntersecting ? "living-lobby:resume" : "living-lobby:pause";
      frame.current?.contentWindow?.postMessage({type}, window.location.origin);
    });
    observer.observe(frame.current);
    const timeout = window.setTimeout(() => {
      if (loaded !== scene) setFallback(true);
    }, 10000);
    return () => { observer.disconnect(); window.clearTimeout(timeout); };
  }, [scene, loaded, fallback]);

  return (
    <div className={s.demo}>
      <div className={s.artwork}>
        <Image src="/devon/projects/living-lobby-halcyon.jpg" alt="Golden particles spelling Halcyon against a sunset" fill preload sizes="(max-width:800px) 96vw, 60vw" />
        {scene && fallback && <WeatherFallback scene={scene} />}
        {scene && !fallback && <iframe key={scene} title="Living Lobby animated preview" ref={frame}
          style={{opacity: loaded === scene ? 1 : 0}} tabIndex={-1}
          src={LIVING_LOBBY_SRC + "?embed=1&quality=medium&" + scene}
          onLoad={event => {
            const body = event.currentTarget.contentDocument?.body;
            if (!body || body.innerText.includes("needs WebGL") || !body.querySelector("canvas")) setFallback(true);
            else setLoaded(scene);
          }} />}
      </div>
      <div className={s.controls} role="group" aria-label="Play a Living Lobby scene">
        {scenes.map(([label, params]) => (
          <button type="button" key={params} aria-pressed={scene === params}
            aria-label={scene === params ? "Stop " + label : "Play " + label}
            onClick={() => {setLoaded(""); setScene(scene === params ? "" : params);}}>
            {scene === params ? <Square size={11} fill="currentColor" /> : <Play size={12} />}
            {label}
          </button>
        ))}
      </div>
      <span className="sr-only" role="status">{!scene ? "Still preview" : fallback ? "2D weather preview. Choose the same scene to stop." : loaded === scene ? "Playing. Choose the same scene to stop." : "Loading scene"}</span>
    </div>
  );
}
