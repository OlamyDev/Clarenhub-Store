"use client";

import Image from "next/image";
import Link from "next/link";
import { useRef, useState } from "react";
import { categories } from "@/data/categories";

export function CategoryList() {
  const [preview, setPreview] = useState<string | null>(null);
  const [pos, setPos] = useState({ x: 0, y: 0 });
  const peekRef = useRef<HTMLDivElement>(null);

  const onMove = (e: React.MouseEvent) => {
    const el = peekRef.current;
    if (!el) return;
    const w = 220;
    const h = 275;
    const x = Math.min(e.clientX + 24, window.innerWidth - w - 16);
    const y = Math.min(e.clientY - h / 2, window.innerHeight - h - 16);
    setPos({ x: Math.max(16, x), y: Math.max(16, y) });
  };

  return (
    <div className="svwrap" onMouseMove={onMove} onMouseLeave={() => setPreview(null)}>
      <div className="side">
        <p className="kicker">Explore</p>
        <h2 className="heading-md">
          Thirteen categories.<br />One store.
        </h2>
        <p className="lead mt-5">Pick a door.</p>
      </div>

      <div className="svl">
        {categories.map((cat) => (
          <Link
            key={cat.slug}
            href={`/shop?category=${cat.slug}`}
            onMouseEnter={() => setPreview(cat.image)}
            className="svl-row"
          >
            <h3>{cat.name}</h3>
            <p>{cat.description}</p>
            <span aria-hidden="true">↗</span>
          </Link>
        ))}
      </div>

      <div ref={peekRef} className={`peek ${preview ? "on" : ""}`} aria-hidden="true" style={{ left: pos.x, top: pos.y }}>
        {preview && <Image src={preview} alt="" fill sizes="220px" className="object-cover" />}
      </div>

      <style jsx>{`
        .svwrap { display: grid; grid-template-columns: minmax(0, 0.7fr) minmax(0, 1.3fr); gap: clamp(30px, 5vw, 90px); align-items: start; }
        .side { position: sticky; top: 110px; }
        .svl { border-top: 1px solid var(--ink); }
        .svl-row { display: grid; grid-template-columns: minmax(0, 1fr) auto; gap: 6px 24px; align-items: center; padding: clamp(18px, 2.2vw, 30px) 0; border-bottom: 1px solid var(--border); text-decoration: none; -webkit-tap-highlight-color: transparent; }
        .svl-row h3 { grid-column: 1; font-size: clamp(32px, 4.4vw, 68px); font-weight: 700; letter-spacing: -0.05em; line-height: 0.98; transition: transform 0.4s cubic-bezier(0.2,0.8,0.2,1), color 0.3s; }
        .svl-row p { grid-column: 1; margin: 0; color: var(--muted); font-size: 16px; line-height: 1.45; transition: transform 0.4s cubic-bezier(0.2,0.8,0.2,1); }
        .svl-row span { grid-row: 1 / 3; grid-column: 2; font-size: 28px; transition: transform 0.35s; }
        @media (hover: hover) {
          .svl-row:hover h3, .svl-row:hover p { transform: translateX(14px); }
          .svl-row:hover h3 { color: var(--accent); }
          .svl-row:hover span { transform: translate(4px, -4px); }
        }
        .peek { position: fixed; left: 0; top: 0; width: 220px; aspect-ratio: 4 / 5; border-radius: 6px; overflow: hidden; pointer-events: none; z-index: 50; opacity: 0; scale: 0.85; transition: opacity 0.25s, scale 0.35s; box-shadow: 0 30px 60px #1216142e; }
        .peek.on { opacity: 1; scale: 1; }
        @media (max-width: 860px) {
          .svwrap { grid-template-columns: 1fr; }
          .side { position: static; }
          .peek { display: none; }
        }
        @media (max-width: 560px) {
          .svl-row h3 { font-size: 32px; }
          .svl-row p { font-size: 15px; }
        }
      `}</style>
    </div>
  );
}
