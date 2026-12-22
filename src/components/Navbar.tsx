"use client";

import { useEffect, useRef, useState } from "react";
import gsap from "gsap";
import { useGSAP } from "@gsap/react";
import { profile } from "@/data/portfolio";

const pad = (n: number) => String(n).padStart(2, "0");

const links = [
  { id: "tracks", label: "What I do" },
  { id: "work", label: "Work" },
  { id: "contact", label: "Contact" },
];

export default function Navbar() {
  const nav = useRef<HTMLElement>(null);
  const progress = useRef<HTMLDivElement>(null);
  const timecode = useRef<HTMLSpanElement>(null);

  const [scrolled, setScrolled] = useState(false);
  const [dark, setDark] = useState(false);
  const [active, setActive] = useState("");
  const [open, setOpen] = useState(false);

  // slide in once the opening is finished
  useGSAP(
    () => {
      gsap.set(nav.current, { yPercent: -100, opacity: 0 });
      const show = () =>
        gsap.to(nav.current, {
          yPercent: 0,
          opacity: 1,
          duration: 0.9,
          ease: "power3.out",
          overwrite: "auto",
        });
      window.addEventListener("loader:done", show);
      const fallback = gsap.delayedCall(7, show);
      return () => {
        window.removeEventListener("loader:done", show);
        fallback.kill();
      };
    },
    { scope: nav }
  );

  // scroll progress, timecode, active section, light/dark switch
  useEffect(() => {
    const onScroll = () => {
      const y = window.scrollY;
      const max = Math.max(
        1,
        document.documentElement.scrollHeight - window.innerHeight
      );
      const p = Math.min(1, Math.max(0, y / max));

      setScrolled(y > 40);

      if (progress.current) {
        progress.current.style.transform = `scaleX(${p})`;
      }
      if (timecode.current) {
        const f = Math.round(p * 2700); // a 90 second reel at 30 fps
        timecode.current.textContent = `${pad(Math.floor(f / 1800))}:${pad(
          Math.floor((f % 1800) / 30)
        )}:${pad(f % 30)}`;
      }

      let current = "";
      for (const l of links) {
        const el = document.getElementById(l.id);
        if (el && el.getBoundingClientRect().top <= window.innerHeight * 0.4) {
          current = l.id;
        }
      }
      setActive(current);

      const contact = document.getElementById("contact");
      if (contact) {
        const r = contact.getBoundingClientRect();
        setDark(r.top <= 40 && r.bottom > 40);
      }
    };

    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
    window.addEventListener("resize", onScroll);
    return () => {
      window.removeEventListener("scroll", onScroll);
      window.removeEventListener("resize", onScroll);
    };
  }, []);

  const tone = dark ? "text-bg" : "text-ink";
  const barBg = scrolled
    ? dark
      ? "bg-ink/85 backdrop-blur-md border-b border-bg/10"
      : "bg-bg/85 backdrop-blur-md border-b border-ink/10"
    : "border-b border-transparent";

  return (
    <header
      ref={nav}
      className={`fixed inset-x-0 top-0 z-50 transition-colors duration-300 ${tone} ${barBg}`}
    >
      <div className="flex items-center justify-between px-10 py-4 md:px-14">
        {/* logo */}
        <a
          href="#top"
          onClick={() => setOpen(false)}
          className="flex items-center gap-2 font-display text-xl leading-none"
        >
          <span className="h-2 w-2 animate-pulse rounded-full bg-accent" />
          Nandani Gupta
        </a>

        {/* links as timeline clips */}
        <nav className="hidden items-center gap-1 md:flex">
          {links.map((l) => (
            <a
              key={l.id}
              href={`#${l.id}`}
              className={`rounded-full border px-4 py-1.5 font-mono text-xs uppercase tracking-widest transition-colors duration-300 ${
                active === l.id
                  ? dark
                    ? "border-bg bg-bg text-ink"
                    : "border-ink bg-ink text-bg"
                  : dark
                  ? "border-transparent hover:border-bg/40"
                  : "border-transparent hover:border-ink/30"
              }`}
            >
              {l.label}
            </a>
          ))}
        </nav>

        {/* timecode + cta */}
        <div className="flex items-center gap-4">
          <span className="hidden font-mono text-xs uppercase tracking-widest opacity-60 lg:inline">
            <span ref={timecode}>00:00:00</span>
          </span>
          <a
            href={`mailto:${profile.email}`}
            className={`hidden rounded-full px-5 py-2 text-sm transition-colors duration-300 md:inline-block ${
              dark ? "bg-bg text-ink" : "bg-ink text-bg"
            }`}
          >
            Say hi ↗
          </a>

          {/* mobile menu button */}
          <button
            type="button"
            onClick={() => setOpen((v) => !v)}
            aria-expanded={open}
            aria-label="Toggle menu"
            className="cursor-pointer font-mono text-xs uppercase tracking-widest md:hidden"
          >
            {open ? "Close ✕" : "Menu +"}
          </button>
        </div>
      </div>

      {/* mobile dropdown */}
      {open && (
        <div
          className={`border-t px-10 pb-6 pt-4 md:hidden ${
            dark ? "border-bg/10 bg-ink" : "border-ink/10 bg-bg"
          }`}
        >
          {links.map((l) => (
            <a
              key={l.id}
              href={`#${l.id}`}
              onClick={() => setOpen(false)}
              className="block py-2 font-display text-4xl leading-tight"
            >
              {l.label}
            </a>
          ))}
          <a
            href={`mailto:${profile.email}`}
            className="mt-3 inline-block font-mono text-xs uppercase tracking-widest text-accent"
          >
            Say hi ↗
          </a>
        </div>
      )}

      {/* red playhead line: how far you are through the page */}
      <div
        ref={progress}
        className="pointer-events-none absolute bottom-0 left-0 h-[2px] w-full origin-left bg-accent"
        style={{ transform: "scaleX(0)" }}
      />
    </header>
  );
}
