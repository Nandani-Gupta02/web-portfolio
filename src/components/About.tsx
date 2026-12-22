"use client";

import { useRef, useState } from "react";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import { useGSAP } from "@gsap/react";

gsap.registerPlugin(ScrollTrigger);

// Put your photo at public/nandani.jpg and it shows up automatically.
const PHOTO = "/nandani.jpg";

const stats = [
  { end: 3, suffix: "+", label: "Years freelancing, on and off" },
  { end: 500, suffix: "+", label: "Videos edited" },
  { end: 150, suffix: "+", label: "Deliverables" },
  { end: 3, suffix: "", label: "Live projects shipped" },
  { end: 0, suffix: "", label: "B.Tech, graduating May 2027", fixed: "2027" },
];

const tracks = [
  {
    code: "V1",
    name: "Design",
    items: ["Figma", "Canva Pro", "PhotoRoom AI", "CapCut PC"],
  },
  {
    code: "V2",
    name: "Development",
    items: ["Next.js", "React", "Tailwind CSS", "Framer Motion", "Firebase Firestore"],
  },
  {
    code: "A1",
    name: "Languages",
    items: [
      "Python (NumPy, Pandas, Scikit-learn)",
      "JavaScript",
      "C / C++",
      "HTML5",
      "CSS3",
      "SQL",
    ],
  },
];

export default function About() {
  const root = useRef<HTMLElement>(null);
  const [hasPhoto, setHasPhoto] = useState(true);

  useGSAP(
    () => {
      gsap.utils.toArray<HTMLElement>(".ab-fade").forEach((el) => {
        gsap.from(el, {
          opacity: 0,
          y: 50,
          duration: 1,
          ease: "power3.out",
          scrollTrigger: { trigger: el, start: "top 85%", once: true },
        });
      });

      // count-up numbers
      gsap.utils.toArray<HTMLElement>(".stat-num").forEach((el) => {
        const end = Number(el.dataset.end || 0);
        if (!end) return;
        const o = { v: 0 };
        gsap.to(o, {
          v: end,
          duration: 1.6,
          ease: "power2.out",
          scrollTrigger: { trigger: el, start: "top 90%", once: true },
          onUpdate: () => {
            el.textContent = String(Math.round(o.v));
          },
        });
      });
    },
    { scope: root }
  );

  return (
    <section ref={root} id="about" className="px-6 py-28 md:px-10 md:py-40">
      <p className="ab-fade flex items-center gap-2 font-mono text-xs uppercase tracking-widest text-muted">
        <span className="h-2 w-2 rounded-full bg-accent" />
        About
      </p>

      <div className="mt-8 grid items-start gap-10 lg:grid-cols-12 lg:gap-8">
        {/* ---------- sketch portrait ---------- */}
        <div className="ab-fade lg:col-span-4">
          <div className="relative mx-auto w-full max-w-sm -rotate-2 lg:ml-10">
            {/* hand-drawn wobbly border */}
            <svg
              aria-hidden
              viewBox="0 0 300 400"
              preserveAspectRatio="none"
              className="pointer-events-none absolute -inset-2 z-10 h-[calc(100%+16px)] w-[calc(100%+16px)] text-ink"
            >
              <path
                d="M8 14 C 70 6, 150 10, 292 8 C 296 90, 290 210, 294 392 C 200 397, 90 391, 10 394 C 5 300, 11 160, 8 14 Z"
                fill="none"
                stroke="currentColor"
                strokeWidth="2.5"
                strokeLinecap="round"
              />
            </svg>
            <div className="relative aspect-[3/4] overflow-hidden bg-[#f7f3ec] shadow-[6px_8px_0_rgba(27,27,27,0.08)]">
              {hasPhoto ? (
                // eslint-disable-next-line @next/next/no-img-element
                <img
                  src={PHOTO}
                  alt="Nandani Gupta"
                  onError={() => setHasPhoto(false)}
                  className="h-full w-full object-cover"
                />
              ) : (
                <div className="flex h-full w-full flex-col items-center justify-center gap-3 text-center">
                  <span className="font-display text-[7rem] leading-none text-ink/20">
                    NG
                  </span>
                  <span className="px-6 font-mono text-[10px] uppercase tracking-widest text-ink/40">
                    Add your photo at public/nandani.jpg
                  </span>
                </div>
              )}
            </div>

          </div>
        </div>

        {/* ---------- story ---------- */}
        <div className="lg:col-span-8 lg:pt-4">
          <h2 className="ab-fade font-display text-5xl leading-[0.95] md:text-7xl">
            Part designer, part editor, part developer.
          </h2>

          <div className="ab-fade mt-8 max-w-2xl space-y-5 text-lg text-muted">
            <p>
              I’m Nandani, a final-year B.Tech student in Computer Science &amp; AI
              at PSIT Kanpur. For 3+ years I’ve worked on and off as a freelance
              video editor and visual designer across multiple platforms,
              editing 500+ videos, with 150+ deliverables across projects.
            </p>
            <p>
              I also build for the web. AWAAZ is a student grievance platform
              with role-based dashboards, and The Live Invite is a pair of
              digital wedding invitations, all live and made with Next.js.
            </p>
            <p>
              Design, motion and code all feed each other in my work, and that’s
              how I like to build.
            </p>
          </div>
        </div>
      </div>

      {/* ---------- stats ---------- */}
      <div className="ab-fade mt-24 grid grid-cols-2 border-y border-ink/15 md:grid-cols-5">
        {stats.map((s, i) => (
          <div
            key={s.label}
            className={`px-2 py-8 md:px-6 ${i === stats.length - 1 ? "col-span-2 md:col-span-1" : ""} ${i > 0 ? "md:border-l md:border-ink/15" : ""} ${
              i % 2 === 1 ? "border-l border-ink/15 md:border-l" : ""
            }`}
          >
            <p className="font-display text-6xl leading-none md:text-7xl">
              {s.fixed ? (
                s.fixed
              ) : (
                <>
                  <span className="stat-num" data-end={s.end}>
                    0
                  </span>
                  <span className="text-accent">{s.suffix}</span>
                </>
              )}
            </p>
            <p className="mt-3 font-mono text-[11px] uppercase tracking-widest text-muted">
              {s.label}
            </p>
          </div>
        ))}
      </div>

      {/* ---------- toolkit as editor tracks ---------- */}
      <div className="mt-20">
        <p className="ab-fade font-mono text-xs uppercase tracking-widest text-muted">
          Toolkit
        </p>
        <div className="mt-6 space-y-2">
          {tracks.map((t) => (
            <div
              key={t.code}
              className="ab-fade flex flex-col gap-3 border border-ink/15 p-3 md:flex-row md:items-center md:gap-6"
            >
              <div className="flex shrink-0 items-center gap-3 font-mono text-[11px] uppercase tracking-widest md:w-48">
                <span className="rounded-sm bg-ink px-2 py-1 text-bg">{t.code}</span>
                <span>{t.name}</span>
              </div>
              <ul className="flex flex-wrap gap-2">
                {t.items.map((item) => (
                  <li
                    key={item}
                    className="rounded-sm border border-ink/20 px-3 py-1.5 font-mono text-[11px] uppercase tracking-widest transition-colors duration-300 hover:border-accent hover:text-accent"
                  >
                    {item}
                  </li>
                ))}
              </ul>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
