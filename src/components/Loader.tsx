"use client";

import { useRef, useState } from "react";
import { Inter } from "next/font/google";
import gsap from "gsap";
import { useGSAP } from "@gsap/react";

const thin = Inter({ subsets: ["latin"], weight: ["200","300"] });

// Award-level loader, thin luxury name. No board, no decoration, no reused elements.
// One idea, executed cleanly: the name itself is the loader.
// Huge type rises through masks, a light sweep crosses it, the
// counter completes, then the screen splits open into the Hero.
const REPEAT_SPEED = 1.5;
const SKIP_SPEED = 7;
const SEEN_KEY = "portfolio-loader-seen";

function MaskedWord({
  word,
  className = "",
}: {
  word: string;
  className?: string;
}) {
  return (
    <span className={`block overflow-hidden pb-[0.08em] -mb-[0.08em] ${className}`} aria-label={word}>
      {word.split("").map((letter, i) => (
        <span
          key={i}
          aria-hidden="true"
          className="aw-letter inline-block will-change-transform"
        >
          {letter}
        </span>
      ))}
    </span>
  );
}

export default function Loader() {
  const root = useRef<HTMLDivElement>(null);
  const counterEl = useRef<HTMLSpanElement>(null);
  const tlRef = useRef<gsap.core.Timeline | null>(null);
  const [done, setDone] = useState(false);

  const skipIntro = () => {
    const tl = tlRef.current;
    if (tl && tl.progress() < 0.8) tl.timeScale(SKIP_SPEED);
  };

  useGSAP(
    () => {
      const prevOverflow = document.body.style.overflow;
      document.body.style.overflow = "hidden";
      if (!window.location.hash) window.scrollTo(0, 0);

      let announced = false;
      const announceDone = () => {
        if (announced) return;
        announced = true;
        try {
          sessionStorage.setItem(SEEN_KEY, "1");
        } catch {
          // Storage can be blocked; the loader still works.
        }
        window.dispatchEvent(new Event("loader:done"));
      };

      let seenThisSession = false;
      try {
        seenThisSession = sessionStorage.getItem(SEEN_KEY) === "1";
      } catch {
        seenThisSession = false;
      }

      const finish = () => {
        document.body.style.overflow = prevOverflow;
        setDone(true);
      };

      gsap.set(".aw-letter", { yPercent: 115, rotate: 2, filter: "blur(6px)" });
      gsap.set(".aw-meta", { opacity: 0, y: 14 });
      gsap.set(".aw-line", { scaleX: 0, transformOrigin: "left center" });
      gsap.set(".aw-sweep", { xPercent: -130, opacity: 0 });
      gsap.set(".aw-count", { opacity: 0, y: 20 });
      gsap.set(".aw-seam", { scaleX: 0, opacity: 0 });

      if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) {
        gsap.set(".aw-letter", { yPercent: 0, rotate: 0, filter: "blur(0px)" });
        gsap.set([".aw-meta", ".aw-count"], { opacity: 1, y: 0 });
        gsap.set(".aw-line", { scaleX: 1 });
        if (counterEl.current) counterEl.current.textContent = "100";
        const tl = gsap.timeline({ onComplete: finish });
        tl.add(announceDone, 0.25).to(
          ".aw-root",
          { opacity: 0, duration: 0.45, ease: "power2.out" },
          0.4
        );
        tlRef.current = tl;
        return () => {
          document.body.style.overflow = prevOverflow;
        };
      }

      const onKey = (e: KeyboardEvent) => {
        if (e.key === "Escape" || e.key === "Enter" || e.key === " ") {
          e.preventDefault();
          skipIntro();
        }
      };
      window.addEventListener("keydown", onKey);

      const counter = { value: 0 };
      const tl = gsap.timeline({ onComplete: finish });

      tl
        // 1. The name rises, letter by letter, through its mask.
        .to(
          ".aw-letter",
          {
            yPercent: 0,
            rotate: 0,
            filter: "blur(0px)",
            duration: 1.25,
            ease: "expo.out",
            stagger: 0.05,
          },
          0.25
        )
        .to(".aw-meta", { opacity: 1, y: 0, duration: 0.7, ease: "power3.out" }, 0.85)
        .to(".aw-count", { opacity: 1, y: 0, duration: 0.7, ease: "power3.out" }, 0.95)
        .to(".aw-line", { scaleX: 1, duration: 1.9, ease: "power3.inOut" }, 0.7)
        // 2. Counter runs in the same display type as the name.
        .to(
          counter,
          {
            value: 100,
            duration: 2.1,
            ease: "power2.inOut",
            onUpdate: () => {
              if (counterEl.current) {
                counterEl.current.textContent = String(
                  Math.round(counter.value)
                );
              }
            },
          },
          0.6
        )
        // 3. One light sweep crosses the whole name.
        .to(".aw-sweep", { opacity: 1, duration: 0.15 }, 2.35)
        .to(
          ".aw-sweep",
          { xPercent: 130, duration: 1.0, ease: "power3.inOut" },
          2.35
        )
        .to(".aw-sweep", { opacity: 0, duration: 0.2 }, 3.2)
        // 4. Name breathes open, then the screen splits into the Hero.
        .to(
          ".aw-name",
          { letterSpacing: "0.04em", scale: 1.03, duration: 0.8, ease: "power3.inOut" },
          3.05
        )
        .add(announceDone, 3.65)
        .add(() => {
          if (root.current) root.current.style.pointerEvents = "none";
        }, 3.65)
        .to(
          ".aw-name, .aw-meta, .aw-count, .aw-line",
          { opacity: 0, y: -26, duration: 0.55, ease: "power3.in", stagger: 0.04 },
          3.65
        )
        .to(".aw-seam", { scaleX: 1, opacity: 1, duration: 0.5, ease: "power3.inOut" }, 3.55)
        .to(".aw-seam", { opacity: 0, duration: 0.4, ease: "power2.out" }, 4.05)
        .to(
          ".aw-panel-top",
          { yPercent: -100, duration: 0.95, ease: "expo.inOut" },
          3.85
        )
        .to(
          ".aw-panel-bottom",
          { yPercent: 100, duration: 0.95, ease: "expo.inOut" },
          3.9
        );

      if (seenThisSession) tl.timeScale(REPEAT_SPEED);
      tlRef.current = tl;

      return () => {
        window.removeEventListener("keydown", onKey);
        document.body.style.overflow = prevOverflow;
      };
    },
    { scope: root }
  );

  if (done) return null;

  return (
    <div
      ref={root}
      onClick={skipIntro}
      role="status"
      aria-label="Loading portfolio. Click or press Escape to skip."
      className="aw-root fixed inset-0 z-[100] cursor-pointer select-none overflow-hidden"
    >
      <noscript>
        <style>{".aw-root{display:none!important}"}</style>
      </noscript>

      {/* Split panels — these open into the Hero at the end */}
      <div className="aw-panel-top absolute inset-x-0 top-0 h-1/2 bg-ink" />
      <div className="aw-panel-bottom absolute inset-x-0 bottom-0 h-1/2 bg-ink" />
      <div aria-hidden="true" className="aw-seam absolute inset-x-0 top-1/2 h-px -translate-y-1/2 bg-accent opacity-0" />

      {/* Soft centre light, nothing else */}
      <div
        className="pointer-events-none absolute left-1/2 top-1/2 h-[80vmin] w-[80vmin] -translate-x-1/2 -translate-y-1/2 rounded-full"
        style={{
          background:
            "radial-gradient(circle, rgba(244,239,230,0.09) 0%, rgba(244,239,230,0) 65%)",
        }}
      />

      <div aria-hidden="true" className="pointer-events-none absolute inset-0 opacity-[0.05] mix-blend-overlay" style={{backgroundImage:"url(\"data:image/svg+xml,%3Csvg xmlns='http://www.w3.org/2000/svg' width='160' height='160'%3E%3Cfilter id='n'%3E%3CfeTurbulence type='fractalNoise' baseFrequency='0.9' numOctaves='2'/%3E%3C/filter%3E%3Crect width='100%25' height='100%25' filter='url(%23n)' opacity='0.55'/%3E%3C/svg%3E\")"}} />
      <div aria-hidden="true" className="pointer-events-none absolute inset-0" style={{background:"radial-gradient(ellipse at center, transparent 52%, rgba(0,0,0,0.42) 100%)"}} />
      <div className="absolute inset-0 flex flex-col justify-between p-6 text-bg md:p-10">
        <div className="aw-meta flex items-center justify-between font-mono text-[11px] uppercase tracking-[0.35em] text-bg/60 opacity-0">
          <span>Portfolio</span>
          <span>2026</span>
        </div>

        <div className="relative">
          <h1 className={`aw-name relative origin-left ${thin.className} text-[clamp(38px,8.5vw,118px)] font-extralight leading-[1.08] tracking-[0.18em]`}>
            <MaskedWord word="NANDANI" />
            <span className="flex items-baseline">
              <MaskedWord
                word="GUPTA"
                className="text-bg/55"
              />
              <span
                aria-hidden="true"
                className="aw-letter ml-3 inline-block h-[0.14em] w-[0.14em] rounded-full bg-accent"
              />
            </span>
          </h1>

          {/* Light sweep across the name */}
          <div
            aria-hidden="true"
            className="aw-sweep pointer-events-none absolute inset-y-0 w-1/2 opacity-0"
            style={{
              background:
                "linear-gradient(100deg, transparent 0%, rgba(244,239,230,0.11) 50%, transparent 100%)",
            }}
          />

          <div className="aw-line mt-8 h-px w-full bg-accent shadow-[0_0_12px_rgba(255,80,50,0.55)]" />
        </div>

        <div className="flex items-end justify-end">
          <span className="aw-count min-w-[3.2ch] text-right tabular-nums font-extralight text-[clamp(44px,8vw,96px)] leading-none text-bg/90 opacity-0">
            <span ref={counterEl}>0</span>
            <span className="text-accent">%</span>
          </span>
        </div>
      </div>
    </div>
  );
}
