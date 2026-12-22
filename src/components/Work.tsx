"use client";

import { useEffect, useRef, useState } from "react";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import { useGSAP } from "@gsap/react";

gsap.registerPlugin(ScrollTrigger);


type Project = {
  code: string;
  index: string;
  name: string;
  short: string;
  subtitle: string;
  desc: string;
  tech: string[];
  url: string;
};

const projects: Project[] = [
  {
    code: "Clip 01",
    index: "01",
    name: "AWAAZ",
    short: "AWAAZ",
    subtitle: "Anonymous Grievance Ecosystem",
    desc: "Anonymous student grievance redressal web app with role-based dashboards and real-time Firestore tracking.",
    tech: ["Next.js", "Tailwind CSS", "Framer Motion", "Firebase"],
    // TODO: replace with your real AWAAZ link
    url: "https://your-awaaz.vercel.app/",
  },
  {
    code: "Clip 02",
    index: "02",
    name: "The Live Invite — Royal Suite",
    short: "Royal Suite",
    subtitle: "Yashu & Anirudh Interactive Suite",
    desc: "Bespoke cultural digital wedding invitation with scroll-choreographed Framer Motion reveals and interactive event flows.",
    tech: ["Next.js", "Framer Motion", "16:9 & 9:16"],
    url: "https://yashu-anirudh-wedding.vercel.app/",
  },
  {
    code: "Clip 03",
    index: "03",
    name: "The Live Invite — Floral Edition",
    short: "Floral Edition",
    subtitle: "White Floral High-Fashion Suite",
    desc: "Minimalist high-fashion digital wedding suite with fine-art serif typography and botanical micro-interactions.",
    tech: ["Next.js", "Framer Motion", "Figma"],
    url: "https://christian-wedding-invite.vercel.app/",
  },
];

// A real website rendered at true size, then scaled down to fit its box.
function Viewport({
  url,
  title,
  w,
  h,
  interactive,
  radius,
}: {
  url: string;
  title: string;
  w: number;
  h: number;
  interactive: boolean;
  radius?: string;
}) {
  const box = useRef<HTMLDivElement>(null);
  const [scale, setScale] = useState(0.4);
  const [loaded, setLoaded] = useState(false);

  useEffect(() => {
    const el = box.current;
    if (!el) return;
    const update = () => {
      if (el.clientWidth > 0) setScale(el.clientWidth / w);
    };
    update();
    const ro = new ResizeObserver(update);
    ro.observe(el);
    return () => ro.disconnect();
  }, [w]);

  return (
    <div
      ref={box}
      className={`group relative w-full overflow-hidden bg-white ${radius ?? ""}`}
      style={{ aspectRatio: `${w} / ${h}` }}
    >
      {!loaded && (
        <div className="absolute inset-0 z-10 flex items-center justify-center gap-2 bg-ink font-mono text-[10px] uppercase tracking-[0.25em] text-bg/60">
          <span className="h-2 w-2 animate-pulse rounded-full bg-accent" />
          Loading preview
        </div>
      )}

      <iframe
        src={url}
        title={title}
        loading="lazy"
        onLoad={() => setLoaded(true)}
        tabIndex={interactive ? 0 : -1}
        className={`absolute left-0 top-0 border-0 bg-white ${
          interactive ? "pointer-events-auto" : "pointer-events-none"
        }`}
        style={{
          width: w,
          height: h,
          transform: `scale(${scale})`,
          transformOrigin: "top left",
        }}
      />

      {/* click-through to the live site while scroll is locked */}
      {!interactive && (
        <a
          href={url}
          target="_blank"
          rel="noopener noreferrer"
          aria-label={`Open ${title}`}
          className="absolute inset-0 z-20 block"
        >
          <span className="absolute bottom-3 right-3 rounded-full bg-accent px-3 py-1 font-mono text-[10px] uppercase tracking-widest text-white opacity-0 transition-opacity duration-300 group-hover:opacity-100">
            Open live ↗
          </span>
        </a>
      )}
    </div>
  );
}

function Slide({ project }: { project: Project }) {
  const [aspect, setAspect] = useState<"16:9" | "9:16">("16:9");
  const [interactive, setInteractive] = useState(false);

  return (
    <div className="cinema-slide relative flex w-full shrink-0 items-center px-6 py-14 md:px-10 lg:h-full lg:w-screen lg:py-0">
      {/* faint oversized index */}
      <span className="pointer-events-none absolute bottom-0 right-6 select-none font-display text-[26vw] leading-none text-ink/[0.04] lg:right-10">
        {project.index}
      </span>

      <div className="relative z-10 mx-auto grid w-full max-w-[1480px] grid-cols-1 items-center gap-10 lg:grid-cols-12 lg:gap-14">
        {/* ---------- copy ---------- */}
        <div className="lg:col-span-4">
          <p className="flex items-center gap-2 font-mono text-xs uppercase tracking-widest text-muted">
            <span className="h-2 w-2 rounded-full bg-accent" />
            {project.code} · 2026
          </p>

          <h3 className="mt-4 font-display text-5xl leading-[0.92] md:text-6xl xl:text-7xl">
            {project.name}
          </h3>
          <p className="mt-3 font-mono text-xs uppercase tracking-widest text-accent">
            {project.subtitle}
          </p>
          <p className="mt-5 max-w-md text-lg text-muted">{project.desc}</p>

          <ul className="mt-6 flex flex-wrap gap-2">
            {project.tech.map((t) => (
              <li
                key={t}
                className="rounded-full border border-ink/20 px-3 py-1 font-mono text-[11px] uppercase tracking-widest"
              >
                {t}
              </li>
            ))}
          </ul>

          <div className="mt-8 flex flex-wrap items-center gap-3">
            <a
              href={project.url}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-block rounded-full bg-ink px-6 py-3 text-sm text-bg"
            >
              Visit live site ↗
            </a>

            <button
              type="button"
              onClick={() => setInteractive((v) => !v)}
              className={`cursor-pointer rounded-full border px-5 py-3 font-mono text-[11px] uppercase tracking-widest transition-colors ${
                interactive
                  ? "border-accent bg-accent text-white"
                  : "border-ink/30 hover:border-ink"
              }`}
            >
              {interactive ? "● Interacting — click to lock" : "Interact with preview"}
            </button>
          </div>

          <div className="mt-5 inline-flex rounded-full border border-ink/20 p-1">
            {(["16:9", "9:16"] as const).map((a) => (
              <button
                key={a}
                type="button"
                onClick={() => setAspect(a)}
                className={`cursor-pointer rounded-full px-4 py-1.5 font-mono text-[11px] uppercase tracking-widest transition-colors ${
                  aspect === a ? "bg-ink text-bg" : "text-muted hover:text-ink"
                }`}
              >
                {a === "16:9" ? "16:9 Desktop" : "9:16 Mobile"}
              </button>
            ))}
          </div>
        </div>

        {/* ---------- monitor ---------- */}
        <div className="lg:col-span-8">
          <div
            className={`relative mx-auto bg-ink p-4 pt-3 text-bg md:p-5 md:pt-4 ${
              aspect === "16:9"
                ? "w-full lg:w-[min(100%,calc((100vh_-_340px)*1.7778))]"
                : "w-[min(300px,80vw)] lg:w-[min(300px,calc((100vh_-_330px)*0.4621))]"
            }`}
          >
            {/* viewfinder corners */}
            <i className="pointer-events-none absolute left-1.5 top-1.5 h-3 w-3 border-l border-t border-bg/50" />
            <i className="pointer-events-none absolute right-1.5 top-1.5 h-3 w-3 border-r border-t border-bg/50" />
            <i className="pointer-events-none absolute bottom-1.5 left-1.5 h-3 w-3 border-b border-l border-bg/50" />
            <i className="pointer-events-none absolute bottom-1.5 right-1.5 h-3 w-3 border-b border-r border-bg/50" />

            {/* telemetry strip */}
            <div className="mb-2 flex items-center justify-between gap-3 font-mono text-[10px] uppercase tracking-widest">
              <span className="flex items-center gap-2">
                <span className="h-2 w-2 animate-pulse rounded-full bg-accent" />
                Rec · {project.code}
              </span>
              <span className="truncate text-bg/50">
                {aspect === "16:9" ? "1920×1080" : "390×844"}
              </span>
            </div>

            {aspect === "16:9" ? (
              <Viewport
                key="16-9"
                url={project.url}
                title={`${project.name} desktop`}
                w={1920}
                h={1080}
                interactive={interactive}
              />
            ) : (
              <Viewport
                key="9-16"
                url={project.url}
                title={`${project.name} mobile`}
                w={390}
                h={844}
                interactive={interactive}
                radius="rounded-xl"
              />
            )}
          </div>
        </div>
      </div>
    </div>
  );
}

export default function Work() {
  const sectionRef = useRef<HTMLElement>(null);
  const triggerRef = useRef<HTMLDivElement>(null);
  const trackRef = useRef<HTMLDivElement>(null);

  useGSAP(
    () => {
      const mm = gsap.matchMedia();

      // desktop: pin the section and scrub the reel sideways
      mm.add("(min-width: 1024px)", () => {
        const trigger = triggerRef.current;
        const track = trackRef.current;
        if (!trigger || !track) return;

        const getScroll = () => track.scrollWidth - window.innerWidth;

        gsap.to(track, {
          x: () => -getScroll(),
          ease: "none",
          scrollTrigger: {
            trigger,
            start: "top top",
            end: () => `+=${getScroll() * 1.15}`,
            pin: true,
            scrub: 0.8,
            invalidateOnRefresh: true,
          },
        });
      });

      return () => mm.revert();
    },
    { scope: sectionRef }
  );

  return (
    <section ref={sectionRef} id="work" className="relative">
      <div
        ref={triggerRef}
        className="relative flex w-full flex-col justify-between overflow-hidden pt-24 lg:h-screen lg:pb-6 lg:pt-8"
      >
        {/* ---------- header ---------- */}
        <div className="mx-auto flex w-full max-w-[1480px] flex-wrap items-end justify-between gap-4 px-6 md:px-10">
          <div>
            <p className="flex items-center gap-2 font-mono text-xs uppercase tracking-widest text-muted">
              <span className="h-2 w-2 rounded-full bg-accent" />
              03 — Work
            </p>
            <h2 className="mt-3 font-display text-5xl leading-[0.95] md:text-6xl lg:text-7xl">
              Three live builds.
            </h2>
          </div>
          <p className="hidden font-mono text-xs uppercase tracking-widest text-muted lg:block">
            Scroll to scrub the reel →
          </p>
        </div>

        {/* ---------- film track ---------- */}
        <div className="relative flex flex-1 items-center lg:overflow-hidden">
          <div
            ref={trackRef}
            className="flex w-full flex-col will-change-transform lg:h-full lg:flex-row lg:items-center"
          >
            {projects.map((p) => (
              <Slide key={p.name} project={p} />
            ))}
          </div>
        </div>

      </div>
    </section>
  );
}
