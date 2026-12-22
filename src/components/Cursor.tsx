"use client";

import { useEffect, useRef } from "react";
import gsap from "gsap";

/*
  SIMPLE CAMERA CURSOR
  Move  = follows with a soft lag, tilts a little
  Hover = grows a tiny bit
  Click = SNAP. Lens shuts, dot flashes, screen flashes.
*/

export default function Cursor() {
  const cam = useRef<HTMLDivElement>(null);
  const lens = useRef<SVGGElement>(null);
  const dot = useRef<SVGCircleElement>(null);
  const screenFlash = useRef<HTMLDivElement>(null);

  useEffect(() => {
    if (!window.matchMedia("(hover: hover) and (pointer: fine)").matches) return;

    const camEl = cam.current!;
    const lensEl = lens.current!;
    const dotEl = dot.current!;
    const flashEl = screenFlash.current!;

    gsap.set(camEl, {
      xPercent: -50, yPercent: -50,
      x: innerWidth / 2, y: innerHeight / 2, opacity: 0,
    });

    const xTo = gsap.quickTo(camEl, "x", { duration: 0.35, ease: "power3" });
    const yTo = gsap.quickTo(camEl, "y", { duration: 0.35, ease: "power3" });

    let lastX = innerWidth / 2;
    let hovering = false;

    const onMove = (e: MouseEvent) => {
      gsap.set(camEl, { opacity: 1 });
      xTo(e.clientX);
      yTo(e.clientY);

      const dx = e.clientX - lastX;
      lastX = e.clientX;
      gsap.to(camEl, {
        rotation: gsap.utils.clamp(-8, 8, dx * 0.6),
        duration: 0.4, ease: "power2.out", overwrite: "auto",
      });
    };

    const onOver = (e: MouseEvent) => {
      const t = e.target as HTMLElement | null;
      const on = !!t?.closest('a, button, [role="button"], [data-cursor]');
      if (on === hovering) return;
      hovering = on;
      gsap.to(camEl, { scale: on ? 1.14 : 1, duration: 0.35, ease: "back.out(1.8)" });
    };

    const onDown = () => {
      // lens snaps shut, springs open
      gsap.timeline()
        .to(lensEl, { scale: 0.62, duration: 0.07, ease: "power3.in", svgOrigin: "58 56" })
        .to(lensEl, { scale: 1, duration: 0.45, ease: "elastic.out(1, 0.5)", svgOrigin: "58 56" });

      // dot flashes yellow, like a camera light
      gsap.fromTo(dotEl,
        { fill: "#FFD93D", scale: 1.8, svgOrigin: "94 40" },
        { fill: "#222222", scale: 1, duration: 0.4, ease: "power2.out" }
      );

      // screen flash
      gsap.fromTo(flashEl, { opacity: 0.45 }, { opacity: 0, duration: 0.35, ease: "power2.out" });
    };

    const onLeave = () => gsap.set(camEl, { opacity: 0 });

    window.addEventListener("mousemove", onMove);
    document.addEventListener("mouseover", onOver);
    window.addEventListener("mousedown", onDown);
    document.documentElement.addEventListener("mouseleave", onLeave);

    return () => {
      window.removeEventListener("mousemove", onMove);
      document.removeEventListener("mouseover", onOver);
      window.removeEventListener("mousedown", onDown);
      document.documentElement.removeEventListener("mouseleave", onLeave);
    };
  }, []);

  return (
    <>
      <style>{`@media (hover: hover) and (pointer: fine) {
        *, *::before, *::after { cursor: none !important; }
      }`}</style>

      <div ref={screenFlash} aria-hidden
        className="pointer-events-none fixed inset-0 z-[9997] bg-white opacity-0" />

      <div ref={cam} aria-hidden
        className="pointer-events-none fixed left-0 top-0 z-[9999]">
        <svg width="72" height="56" viewBox="0 0 120 92" fill="none"
          className="drop-shadow-[0_4px_10px_rgba(0,0,0,0.14)]">

          {/* body with bump on top */}
          <path
            d="M18 32 Q18 23 27 23 H43 L51 12 H77 L85 23 H101 Q110 23 110 32 V78 Q110 87 101 87 H27 Q18 87 18 78 Z"
            fill="#FFFFFF" stroke="#222222" strokeWidth="4.5"
            strokeLinejoin="round"
          />

          {/* lens */}
          <g ref={lens}>
            <circle cx="58" cy="56" r="22" fill="#FFFFFF"
              stroke="#222222" strokeWidth="4.5" />
            {/* highlight arc inside lens */}
            <path d="M45 49 Q48 39 58 37" stroke="#222222"
              strokeWidth="4.5" strokeLinecap="round" fill="none" />
          </g>

          {/* small dot, top right */}
          <circle ref={dot} cx="94" cy="40" r="4.2" fill="#222222" />
        </svg>
      </div>
    </>
  );
}