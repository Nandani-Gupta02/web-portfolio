"use client";

import { useRef } from "react";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import { useGSAP } from "@gsap/react";
import { tracks } from "@/data/portfolio";

gsap.registerPlugin(ScrollTrigger);

const colors = ["#d9c7b0", "#c9d4c5", "#e3c6c0", "#c5cfe0", "#e6dcae", "#d3c5dc"];
const pad = (n: number) => String(n).padStart(2, "0");

export default function Tracks() {
  const root = useRef<HTMLElement>(null);
  const overlay = useRef<HTMLDivElement>(null);
  const playhead = useRef<HTMLDivElement>(null);
  const label = useRef<HTMLSpanElement>(null);

  useGSAP(
    () => {
      gsap.from(".clip", {
        scaleX: 0,
        transformOrigin: "left center",
        duration: 0.8,
        ease: "power3.out",
        stagger: 0.04,
        scrollTrigger: { trigger: ".tracks-body", start: "top 75%" },
      });

      const mm = gsap.matchMedia();

      // Mouse devices: playhead follows the cursor, clips under it lift up
      mm.add("(hover: hover) and (pointer: fine)", () => {
        const box = overlay.current!;
        const head = playhead.current!;
        gsap.set(head, { x: box.clientWidth * 0.3 });

        const xTo = gsap.quickTo(head, "x", { duration: 0.35, ease: "power3.out" });
        const onMove = (e: MouseEvent) => {
          const r = box.getBoundingClientRect();
          const x = gsap.utils.clamp(0, r.width, e.clientX - r.left);
          xTo(x);
          const frames = Math.floor((x / r.width) * 900);
          if (label.current) {
            label.current.textContent = `00:${pad(Math.floor(frames / 30))}:${pad(frames % 30)}`;
          }
        };
        window.addEventListener("mousemove", onMove);

        const clips = gsap.utils.toArray<HTMLElement>(".clip");
        const active = new Set<HTMLElement>();
        const tick = () => {
          const px =
            box.getBoundingClientRect().left +
            (gsap.getProperty(head, "x") as number);
          clips.forEach((c) => {
            const r = c.getBoundingClientRect();
            const hit = px >= r.left && px <= r.right;
            const was = active.has(c);
            if (hit && !was) {
              active.add(c);
              gsap.to(c, {
                y: -8,
                boxShadow: "0 14px 24px -12px rgba(34,31,27,0.45)",
                duration: 0.25,
                ease: "power2.out",
                overwrite: "auto",
              });
            } else if (!hit && was) {
              active.delete(c);
              gsap.to(c, {
                y: 0,
                boxShadow: "0 0 0 0 rgba(34,31,27,0)",
                duration: 0.35,
                ease: "power2.out",
                overwrite: "auto",
              });
            }
          });
        };
        gsap.ticker.add(tick);

        return () => {
          window.removeEventListener("mousemove", onMove);
          gsap.ticker.remove(tick);
        };
      });

      // Touch devices: playhead moves as you scroll
      mm.add("(hover: none)", () => {
        gsap.fromTo(
          playhead.current,
          { left: "0%" },
          {
            left: "100%",
            ease: "none",
            scrollTrigger: {
              trigger: ".tracks-body",
              start: "top 70%",
              end: "bottom 30%",
              scrub: true,
            },
          }
        );
      });

      return () => mm.revert();
    },
    { scope: root }
  );

  return (
    <section ref={root} id="tracks" className="px-6 py-32 md:px-10 md:py-40">
      <p className="font-mono text-xs uppercase tracking-widest text-muted">
        02 — Tracks
      </p>
      <h2 className="mt-4 max-w-4xl font-display text-5xl leading-[0.95] md:text-7xl">
        Everything I do, laid out like a timeline.
      </h2>
      <p className="mt-4 font-mono text-xs uppercase tracking-widest text-muted">
        Move your cursor to scrub
      </p>

      <div className="tracks-body relative mt-12">
        {tracks.map((track, i) => (
          <div
            key={track.code}
            className="grid grid-cols-[72px_1fr] border-t border-ink/15 py-3 md:grid-cols-[120px_1fr]"
          >
            <div className="pt-2 font-mono text-xs uppercase tracking-widest text-muted">
              <span className="text-ink">{track.code}</span>
              <br />
              {track.name}
            </div>
            <div className="flex flex-wrap gap-2">
              {track.clips.map((clip) => (
                <div
                  key={clip.label}
                  className="clip rounded-sm px-3 py-3 text-sm md:text-base"
                  style={{
                    flex: `${clip.w} 1 auto`,
                    background: colors[i % colors.length],
                  }}
                >
                  {clip.label}
                </div>
              ))}
            </div>
          </div>
        ))}

        <div
          ref={overlay}
          className="pointer-events-none absolute inset-y-0 left-[72px] right-0 md:left-[120px]"
        >
          <div
            ref={playhead}
            className="absolute left-0 top-0 h-full w-px bg-accent"
          >
            <span
              ref={label}
              className="absolute -top-6 left-1 whitespace-nowrap bg-accent px-1.5 py-0.5 font-mono text-[10px] text-white"
            >
              00:00:00
            </span>
          </div>
        </div>
      </div>
    </section>
  );
}