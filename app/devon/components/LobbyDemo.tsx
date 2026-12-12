"use client";

import Image from "next/image";
import { useEffect, useRef, useState } from "react";
import { Play, Square } from "lucide-react";
import { LIVING_LOBBY_SRC } from "./LivingLobbyPreview";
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
  const frame = useRef<HTMLIFrameElement>(null);
  useEffect(() => {
    if (!frame.current) return;
    const observer = new IntersectionObserver(([entry]) => {
      const type = entry.isIntersecting ? "living-lobby:resume" : "living-lobby:pause";
      frame.current?.contentWindow?.postMessage({type}, window.location.origin);
    });
    observer.observe(frame.current);
    return () => observer.disconnect();
  }, [scene, loaded]);

  return (
    <div className={s.demo}>
      <div className={s.artwork}>
        <Image src="/devon/projects/living-lobby-halcyon.jpg" alt="Golden particles spelling Halcyon against a sunset" fill preload sizes="(max-width:800px) 96vw, 60vw" />
        {scene && <iframe key={scene} title="Living Lobby animated preview" ref={frame}
          style={{opacity: loaded === scene ? 1 : 0}} tabIndex={-1}
          src={LIVING_LOBBY_SRC + "?embed=1&quality=medium&" + scene}
          onLoad={() => setLoaded(scene)} />}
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
      <span className="sr-only" role="status">{!scene ? "Still preview" : loaded === scene ? "Playing. Choose the same scene to stop." : "Loading scene"}</span>
    </div>
  );
}
