"use client";

import { useRef } from "react";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import { Draggable } from "gsap/Draggable";
import { useGSAP } from "@gsap/react";
import { profile } from "@/data/portfolio";

gsap.registerPlugin(ScrollTrigger, Draggable);

const magnet = (e: React.PointerEvent<HTMLAnchorElement>) => {
  const r = e.currentTarget.getBoundingClientRect();
  gsap.to(e.currentTarget, {
    x: (e.clientX - (r.left + r.width / 2)) * 0.3,
    y: (e.clientY - (r.top + r.height / 2)) * 0.3,
    duration: 0.3,
    ease: "power2.out",
  });
};
const unmagnet = (e: React.PointerEvent<HTMLAnchorElement>) => {
  gsap.to(e.currentTarget, {
    x: 0,
    y: 0,
    duration: 0.7,
    ease: "elastic.out(1, 0.4)",
  });
};

export default function Hero() {
  const root = useRef<HTMLElement>(null);

  useGSAP(
    () => {
      const section = root.current!;

      gsap.set(".hero-line", { yPercent: 110 });
      gsap.set(".char", { opacity: 0, filter: "blur(10px)", y: 24, rotate: 2 });
      gsap.set(".hero-fade", { opacity: 0, y: 20 });

      // ---------- intro ----------
      const intro = gsap.timeline({ paused: true });
      intro
        .to(".hero-line", {
          yPercent: 0,
          duration: 1.1,
          ease: "power4.out",
          stagger: 0.12,
        })
        .to(
          ".char",
          {
            opacity: 1,
            filter: "blur(0px)",
            y: 0,
            rotate: 0,
            duration: 0.9,
            ease: "power3.out",
            stagger: 0.018,
          },
          0.1
        )
        .to(
          ".hero-fade",
          { opacity: 1, y: 0, duration: 0.9, ease: "power3.out", stagger: 0.08 },
          0.4
        );

      const start = () => {
        intro.play();
      };
      window.addEventListener("loader:done", start);
      const fallback = gsap.delayedCall(7, start);

      // ---------- leaving the hero: it stays put, scales back and fades
      // while the next section slides over it ----------
      const next = section.nextElementSibling as HTMLElement | null; // grab BEFORE pinning wraps the hero
      if (next) {
        const bodyBg = getComputedStyle(document.body).backgroundColor;
        gsap.set(next, {
          position: "relative",
          zIndex: 2,
          backgroundColor:
            bodyBg && bodyBg !== "rgba(0, 0, 0, 0)" ? bodyBg : "#f4efe6",
          borderTopLeftRadius: "2rem",
          borderTopRightRadius: "2rem",
          boxShadow: "0 -24px 60px rgba(0,0,0,0.10)",
        });
      }

      const heroEnd = () => `+=${section.offsetHeight}`;

      ScrollTrigger.create({
        trigger: section,
        start: "top top",
        end: heroEnd,
        pin: true,
        pinSpacing: false,
        invalidateOnRefresh: true,
      });

      gsap.to(".hero-inner", {
        scale: 0.88,
        opacity: 0.15,
        yPercent: -5,
        transformOrigin: "50% 40%",
        ease: "none",
        scrollTrigger: {
          trigger: section,
          start: "top top",
          end: heroEnd,
          scrub: true,
          invalidateOnRefresh: true,
        },
      });

      // ---------- mouse: floating notes + glow ----------
      const chips = gsap.utils.toArray<HTMLElement>(".chip").map((el) => ({
        x: gsap.quickTo(el, "x", { duration: 0.9, ease: "power3.out" }),
        y: gsap.quickTo(el, "y", { duration: 0.9, ease: "power3.out" }),
        depth: Number(el.dataset.depth || 20),
      }));
      const glow = section.querySelector<HTMLElement>(".glow");
      const gx = glow ? gsap.quickTo(glow, "x", { duration: 1.4, ease: "power3.out" }) : null;
      const gy = glow ? gsap.quickTo(glow, "y", { duration: 1.4, ease: "power3.out" }) : null;

      const onMove = (e: MouseEvent) => {
        const nx = e.clientX / window.innerWidth - 0.5;
        const ny = e.clientY / window.innerHeight - 0.5;
        chips.forEach((c) => {
          c.x(nx * c.depth * 2);
          c.y(ny * c.depth * 2);
        });
        gx?.(nx * -90);
        gy?.(ny * -60);
      };
      window.addEventListener("mousemove", onMove);

      // ---------- notes gently breathe ----------
      gsap.utils.toArray<HTMLElement>(".chip").forEach((el, i) => {
        gsap.to(el, {
          rotate: i % 2 ? "+=1.2" : "-=1.2",
          duration: 2.6 + i * 0.5,
          ease: "sine.inOut",
          yoyo: true,
          repeat: -1,
        });
      });

      // ---------- notes are draggable ----------
      const wraps = gsap.utils.toArray<HTMLElement>(".chip-wrap");
      const drags = Draggable.create(".chip-drag", {
        type: "x,y",
        bounds: section,
        onPress: function (this: Draggable) {
          wraps.forEach((w) => gsap.set(w, { zIndex: 20 }));
          gsap.set(this.target.parentElement, { zIndex: 30 });
          gsap.to(this.target, { scale: 1.1, duration: 0.25, ease: "back.out(2)" });
        },
        onRelease: function (this: Draggable) {
          gsap.to(this.target, { scale: 1, duration: 0.5, ease: "elastic.out(1, 0.5)" });
        },
      });

      return () => {
        window.removeEventListener("loader:done", start);
        window.removeEventListener("mousemove", onMove);
        fallback.kill();
        drags.forEach((d) => d.kill());
      };
    },
    { scope: root }
  );

  return (
    <section ref={root} id="top" className="relative overflow-hidden">
      <div className="hero-inner relative flex min-h-screen flex-col justify-between px-6 pt-28 md:px-10">
        {/* faint dot grid, fading out toward the edges */}
        <div
          className="pointer-events-none absolute inset-0 -z-10 opacity-[0.22]"
          style={{
            backgroundImage:
              "radial-gradient(var(--ink) 1px, transparent 1px)",
            backgroundSize: "28px 28px",
            maskImage:
              "radial-gradient(ellipse 70% 60% at 35% 40%, black 0%, transparent 100%)",
            WebkitMaskImage:
              "radial-gradient(ellipse 70% 60% at 35% 40%, black 0%, transparent 100%)",
          }}
        />

        {/* soft accent glow that drifts against the mouse */}
        <div
          className="glow pointer-events-none absolute right-[4%] top-[18%] hidden h-[34rem] w-[34rem] rounded-full opacity-[0.14] lg:block"
          style={{
            background:
              "radial-gradient(circle, var(--accent) 0%, transparent 68%)",
          }}
        />

        {/* film grain */}
        <div
          className="pointer-events-none absolute inset-0 opacity-[0.05] mix-blend-multiply"
          style={{
            backgroundImage:
              "url(\"data:image/svg+xml,%3Csvg xmlns='http://www.w3.org/2000/svg' width='140' height='140'%3E%3Cfilter id='n'%3E%3CfeTurbulence baseFrequency='0.9' numOctaves='2'/%3E%3C/filter%3E%3Crect width='140' height='140' filter='url(%23n)' opacity='0.55'/%3E%3C/svg%3E\")",
          }}
        />

        {/* viewfinder corners */}
        <i className="hero-fade pointer-events-none absolute left-3 top-3 h-5 w-5 border-l border-t border-ink/40 md:left-5 md:top-5" />
        <i className="hero-fade pointer-events-none absolute right-3 top-3 h-5 w-5 border-r border-t border-ink/40 md:right-5 md:top-5" />
        <i className="hero-fade pointer-events-none absolute bottom-3 left-3 h-5 w-5 border-b border-l border-ink/40 md:bottom-3 md:left-5" />
        <i className="hero-fade pointer-events-none absolute bottom-3 right-3 h-5 w-5 border-b border-r border-ink/40 md:bottom-5 md:right-5" />

        <div>

          {/* headline + notes sitting to its right */}
          <div className="relative mt-6 w-fit max-w-full">
            <h1
              aria-label="I design. I edit. I build."
              className="font-display text-[clamp(3.5rem,13vw,12rem)] leading-[0.88]"
            >
              {["I design.", "I edit.", "I build."].map((t) => (
                <span key={t} className="-mb-[0.1em] block overflow-hidden pb-[0.18em]">
                  <span className="hero-line block" aria-hidden>
                    {[...t].map((c, i) => (
                      <span
                        key={i}
                        className={`char ${c === "." ? "text-accent" : ""}`}
                      >
                        {c === " " ? "\u00A0" : c}
                      </span>
                    ))}
                  </span>
                </span>
              ))}
            </h1>

            {/* draggable notes */}


          </div>


          <div className="hero-fade mt-8 flex flex-wrap gap-3">
            <a
              href="#tracks"
              onPointerMove={magnet}
              onPointerLeave={unmagnet}
              className="inline-block rounded-full bg-ink px-6 py-3 text-sm text-bg shadow-lg shadow-ink/20 transition-colors duration-300 hover:bg-accent"
            >
              See what I do ↓
            </a>
            <a
              href={`mailto:${profile.email}`}
              onPointerMove={magnet}
              onPointerLeave={unmagnet}
              className="inline-block rounded-full border border-ink/30 px-6 py-3 text-sm transition-colors duration-300 hover:border-ink hover:bg-ink hover:text-bg"
            >
              Say hi ↗
            </a>
          </div>
        </div>




        {/* notes: exact list, screenshot positions, inside frame */}
        {[
          ["Note 01", "B.Tech CSAI · Class of 2027", "#c5cfe0", "30%", "62%", "-rotate-2", 40, false],
          ["Note 02", "Open to internship roles", "#f7f3ec", "36.5%", "8%", "-rotate-3", 30, true],
          ["Note 03", "Open to fulltime roles", "#c9d4c5", "59%", "12%", "rotate-1", 22, true],
          ["Note 04", "Open to Design Engineer roles", "#e6dcae", "40.5%", "34%", "rotate-2", 34, true],
          ["Note 05", "Open to Full-Stack Developer roles", "#d9c7b0", "73.5%", "25%", "-rotate-1", 26, true],
          ["Note 06", "Open to Frontend Developer roles", "#e3c6c0", "62%", "50%", "rotate-2", 30, true],
          ["Note 07", "Open to ML/AI Engineer Roles", "#d3c5dc", "54%", "76%", "-rotate-2", 24, true],
        ].map(([label, text, bg, left, top, rot, depth, dot]) => (
          <div
            key={label as string}
            className="hero-fade chip-wrap absolute z-20 hidden lg:block"
            style={{ left: left as string, top: top as string }}
          >
            <div className="chip-drag cursor-grab select-none" data-cursor="Drag">
              <div
                data-depth={depth as number}
                className={`chip relative ${rot} rounded-sm border border-ink/10 px-5 pb-4 pt-5 font-mono text-xs shadow-[0_18px_40px_rgba(20,18,16,0.16)]`}
                style={{ backgroundColor: bg as string }}
              >
                <span className="absolute -top-2 left-1/2 h-4 w-12 -translate-x-1/2 rotate-2 bg-[#d9c58a]/70" />
                <p className="mb-2 text-[9px] uppercase tracking-widest text-ink/40">{label}</p>
                <p className="flex items-center whitespace-nowrap">
                  {dot ? (
                    <span className="mr-2 inline-block h-2 w-2 rounded-full bg-[#3fb950]" />
                  ) : null}
                  {text}
                </p>
              </div>
            </div>
          </div>
        ))}

        <div className="hero-fade pb-6 pt-10">
          <div className="mb-3 flex items-center justify-between font-mono text-xs uppercase tracking-widest text-muted">
            <span>{profile.title}</span>
            <span className="hidden items-center gap-2 sm:flex">
              <span className="h-px w-8 bg-ink/40" />
              Scroll
              <span className="inline-block animate-bounce">↓</span>
            </span>
          </div>
          <div
            className="h-4 opacity-50"
            style={{
              backgroundImage:
                "linear-gradient(to right, var(--ink) 1px, transparent 1px), linear-gradient(to right, var(--ink) 1px, transparent 1px)",
              backgroundSize: "20px 8px, 100px 16px",
              backgroundRepeat: "repeat-x",
              backgroundPosition: "left top",
            }}
          />
        </div>
      </div>
    </section>
  );
}