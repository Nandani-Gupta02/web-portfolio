"use client";

import { useRef, useState } from "react";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import { useGSAP } from "@gsap/react";

gsap.registerPlugin(ScrollTrigger);

const EMAIL = "nandanigupta2k6@gmail.com";
const LINKEDIN = "https://www.linkedin.com/in/nandani-2k6";

const magnet = (e: React.PointerEvent<HTMLElement>) => {
  const r = e.currentTarget.getBoundingClientRect();
  gsap.to(e.currentTarget, {
    x: (e.clientX - (r.left + r.width / 2)) * 0.25,
    y: (e.clientY - (r.top + r.height / 2)) * 0.25,
    duration: 0.3,
    ease: "power2.out",
  });
};
const unmagnet = (e: React.PointerEvent<HTMLElement>) => {
  gsap.to(e.currentTarget, {
    x: 0,
    y: 0,
    duration: 0.7,
    ease: "elastic.out(1, 0.4)",
  });
};

export default function Contact() {
  const root = useRef<HTMLElement>(null);
  const [copied, setCopied] = useState(false);

  const copyEmail = async () => {
    try {
      await navigator.clipboard.writeText(EMAIL);
      setCopied(true);
      setTimeout(() => setCopied(false), 2000);
    } catch {
      window.location.href = `mailto:${EMAIL}`;
    }
  };

  useGSAP(
    () => {
      gsap.set(".ct-line", { yPercent: 110 });
      gsap.set(".ct-fade", { opacity: 0, y: 24 });

      const tl = gsap.timeline({
        scrollTrigger: { trigger: root.current, start: "top 65%" },
      });
      tl.to(".ct-line", {
        yPercent: 0,
        duration: 1.1,
        ease: "power4.out",
        stagger: 0.12,
      }).to(
        ".ct-fade",
        { opacity: 1, y: 0, duration: 0.9, ease: "power3.out", stagger: 0.08 },
        0.4
      );
    },
    { scope: root }
  );

  return (
    <section
      ref={root}
      id="contact"
      className="relative overflow-hidden bg-ink px-6 pb-8 pt-28 text-bg md:px-10 md:pt-36"
    >
      {/* viewfinder corners */}
      <i className="pointer-events-none absolute left-3 top-3 h-5 w-5 border-l border-t border-bg/40 md:left-5 md:top-5" />
      <i className="pointer-events-none absolute right-3 top-3 h-5 w-5 border-r border-t border-bg/40 md:right-5 md:top-5" />
      <i className="pointer-events-none absolute bottom-3 left-3 h-5 w-5 border-b border-l border-bg/40 md:bottom-5 md:left-5" />
      <i className="pointer-events-none absolute bottom-3 right-3 h-5 w-5 border-b border-r border-bg/40 md:bottom-5 md:right-5" />

      {/* top strip */}
      <div className="ct-fade flex items-center justify-between font-mono text-xs uppercase tracking-widest text-bg/60">
        <p className="flex items-center gap-2 text-bg">
          <span className="h-2 w-2 animate-pulse rounded-full bg-accent" />
          04 — Contact
        </p>
        <p className="hidden sm:block">End of reel · 00:00:09:00</p>
      </div>

      {/* headline */}
      <h2
        aria-label="Let’s make something together."
        className="mt-10 font-display text-[clamp(3.25rem,12vw,11rem)] leading-[0.9]"
      >
        {["Let’s make", "something", "together."].map((t, i) => (
          <span key={t} className="-mb-[0.1em] block overflow-hidden pb-[0.18em]">
            <span
              className={`ct-line block ${i === 2 ? "text-accent" : ""}`}
              aria-hidden
            >
              {t}
            </span>
          </span>
        ))}
      </h2>

      {/* availability + intro */}
      <div className="ct-fade mt-10 flex flex-wrap items-center gap-4">
        <p className="max-w-md text-lg text-bg/70">
          Social creatives, branding, video and motion, or a website. Tell me
          what you’re building.
        </p>
      </div>

      {/* big email */}
      <a
        href={`mailto:${EMAIL}`}
        onPointerMove={magnet}
        onPointerLeave={unmagnet}
        className="ct-fade group mt-14 inline-block max-w-full break-all font-display text-[clamp(1.5rem,5vw,4.5rem)] leading-tight"
      >
        <span className="border-b-2 border-bg/30 pb-1 transition-colors duration-300 group-hover:border-accent group-hover:text-accent">
          {EMAIL}
        </span>{" "}
        <span className="inline-block transition-transform duration-300 group-hover:-translate-y-1 group-hover:translate-x-1">
          ↗
        </span>
      </a>

      {/* actions */}
      <div className="ct-fade mt-10 flex flex-wrap gap-3">
        <a
          href={`mailto:${EMAIL}`}
          onPointerMove={magnet}
          onPointerLeave={unmagnet}
          className="inline-block rounded-full bg-bg px-6 py-3 text-sm text-ink"
        >
          Email me ↗
        </a>
        <button
          type="button"
          onClick={copyEmail}
          onPointerMove={magnet}
          onPointerLeave={unmagnet}
          className="inline-block cursor-pointer rounded-full border border-bg/30 px-6 py-3 text-sm"
        >
          {copied ? "Copied ✓" : "Copy email"}
        </button>
        <a
          href={LINKEDIN}
          target="_blank"
          rel="noopener noreferrer"
          onPointerMove={magnet}
          onPointerLeave={unmagnet}
          className="inline-block rounded-full border border-bg/30 px-6 py-3 text-sm"
        >
          LinkedIn ↗
        </a>
      </div>

      {/* footer ruler + bottom row */}
      <div className="ct-fade mt-12">
        <div
          className="h-4 opacity-40"
          style={{
            backgroundImage:
              "linear-gradient(to right, var(--bg) 1px, transparent 1px), linear-gradient(to right, var(--bg) 1px, transparent 1px)",
            backgroundSize: "20px 8px, 100px 16px",
            backgroundRepeat: "repeat-x",
            backgroundPosition: "left top",
          }}
        />
        <div className="mt-4 flex items-center justify-between font-mono text-xs uppercase tracking-widest text-bg/60">
          <span>© 2026 Nandani Gupta</span>
          <a href="#top" className="transition-colors hover:text-bg">
            Back to top ↑
          </a>
        </div>
      </div>
    </section>
  );
}
