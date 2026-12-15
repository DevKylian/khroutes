"use client";

import { useState } from "react";
import { img, photos } from "@/data/images";
import { Arrow } from "./ModeIcon";

const views = [
  ["angkor-wat", "Angkor Wat, Siem Reap"],
  ["krs-palms", "Koh Rong Samloem"],
  ["kampot-river", "Kampot River"],
  ["pp-riverside", "Phnom Penh"],
] as const;

export function Scenery() {
  const [index, setIndex] = useState(0);
  const [key, name] = views[index];
  return (
    <>
      <div className="hero-photo" data-scene={key}>
        {/* eslint-disable-next-line @next/next/no-img-element */}
        <img key={key} src={img(key, 1600)} srcSet={`${img(key, 800)} ${photos[key].w / 2}w, ${img(key, 1600)} ${photos[key].w}w`}
          sizes="(max-width: 760px) 100vw, 75vw" width={photos[key].w} height={photos[key].h} alt={photos[key].alt} fetchPriority="high" />
      </div>
      <div className="scene-controls">
        <span aria-live="polite">
          <svg width="17" height="17" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.8" aria-hidden="true">
            <path d="M20 10c0 5-8 12-8 12S4 15 4 10a8 8 0 1 1 16 0Z"/><circle cx="12" cy="10" r="2.8"/>
          </svg>
          {name}
        </span>
        {[-1, 1].map(step => (
          <button key={step} type="button" aria-label={step < 0 ? "Previous photo" : "Next photo"}
            onClick={() => setIndex(i => (i + step + views.length) % views.length)}>
            <Arrow size={19} />
          </button>
        ))}
      </div>
    </>
  );
}
