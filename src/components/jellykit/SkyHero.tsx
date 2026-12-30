"use client";

import React, { useEffect, useRef, useState } from "react";
import { ArrowDown } from "lucide-react";
import { UniversalDropzone } from "./UniversalDropzone";

const ROLL_WORDS = ["Convert", "Compress", "Edit", "Solve"];

function SplitHoverWord({ text }: { text: string }) {
  return (
    <span dir="ltr" className="inline-block [unicode-bidi:isolate]">
      {Array.from(text).map((ch, idx) => (
        <span
          key={`${idx}-${ch}`}
          className={ch === " " ? "zk-h-letter whitespace-pre" : "zk-h-letter"}
        >
          {ch === " " ? "\u00A0" : ch}
        </span>
      ))}
    </span>
  );
}

export function SkyHero({
  onScrollToDrop,
}: {
  onScrollToDrop?: () => void;
}) {
  const heroRef = useRef<HTMLElement>(null);
  const contentRef = useRef<HTMLDivElement>(null);
  const meteorRef = useRef<HTMLDivElement>(null);
  const daySkyRef = useRef<HTMLDivElement>(null);
  const [wordIdx, setWordIdx] = useState(0);
  const [incomingIdx, setIncomingIdx] = useState<number | null>(null);
  const [rolling, setRolling] = useState(false);

  // Scroll-driven depth recede on hero content (ported from initHomeEffects.ts)
  useEffect(() => {
    const heroEl = heroRef.current;
    const contentEl = contentRef.current;
    if (!heroEl || !contentEl) return;

    const reduce = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    if (reduce) return;

    let raf = 0;
    let lastScale = "";

    const update = () => {
      raf = 0;
      const heroH = heroEl.offsetHeight || window.innerHeight;
      const y = window.scrollY || window.pageYOffset || 0;
      const progress = Math.min(Math.max(y / (heroH * 0.8), 0), 1);
      const eased = 1 - Math.pow(1 - progress, 3);
      const scale = 1 - eased * 0.10;
      const opacity = 1 - eased * 0.16;
      const t = y <= 1 ? "" : `scale(${scale.toFixed(4)})`;
      if (t !== lastScale) {
        contentEl.style.transform = t;
        contentEl.style.opacity = y <= 1 ? "1" : opacity.toFixed(3);
        lastScale = t;
      }
    };

    const schedule = () => {
      if (!raf) raf = requestAnimationFrame(update);
    };

    update();
    window.addEventListener("scroll", schedule, { passive: true });
    window.addEventListener("resize", schedule, { passive: true });
    return () => {
      if (raf) cancelAnimationFrame(raf);
      window.removeEventListener("scroll", schedule);
      window.removeEventListener("resize", schedule);
    };
  }, []);

  // Vertical slot roll through action verbs (Convert / Compress / Edit / Solve)
  useEffect(() => {
    const reduce = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    let holdTimer: ReturnType<typeof setTimeout>;
    let endTimer: ReturnType<typeof setTimeout>;

    const triggerNext = (current: number) => {
      const next = (current + 1) % ROLL_WORDS.length;
      if (reduce) {
        setWordIdx(next);
        holdTimer = setTimeout(() => triggerNext(next), 1800);
        return;
      }
      setIncomingIdx(next);
      setRolling(false);
      requestAnimationFrame(() => {
        requestAnimationFrame(() => {
          setRolling(true);
        });
      });
      endTimer = setTimeout(() => {
        setWordIdx(next);
        setIncomingIdx(null);
        setRolling(false);
        holdTimer = setTimeout(() => triggerNext(next), 1400);
      }, 560);
    };

    holdTimer = setTimeout(() => triggerNext(0), 1400);
    return () => {
      clearTimeout(holdTimer);
      clearTimeout(endTimer);
    };
  }, []);

  // Shooting star in dark mode + wind gust when switching back to day mode
  useEffect(() => {
    const hero = heroRef.current;
    const star = meteorRef.current;
    const daySky = daySkyRef.current;
    if (!hero || !star) return;

    const reduce = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    if (reduce) return;

    let timer: ReturnType<typeof setTimeout>;
    let flying = false;
    let wasNight = document.documentElement.classList.contains("dark");
    const rnd = (a: number, b: number) => a + Math.random() * (b - a);

    const schedule = (ms: number) => {
      clearTimeout(timer);
      timer = setTimeout(fire, ms);
    };

    const fire = () => {
      const isNight = document.documentElement.classList.contains("dark");
      const onHero = (window.scrollY || 0) < (hero.offsetHeight || window.innerHeight) * 0.9;
      if (!isNight || !onHero) {
        schedule(4000);
        return;
      }
      const h = hero.offsetHeight || window.innerHeight;
      const w = hero.offsetWidth || window.innerWidth;
      star.style.setProperty("--m-top", `${Math.round(rnd(0.06, 0.28) * h)}px`);
      star.style.setProperty("--m-len", `${Math.round(rnd(130, 250))}px`);
      star.style.setProperty("--m-angle", `${rnd(7, 13).toFixed(1)}deg`);
      star.style.setProperty("--m-travel", `${Math.round(w * 1.15 + 260)}px`);
      star.style.animation = "none";
      void star.offsetWidth;
      star.style.animation = `zk-meteor-fly ${rnd(1.15, 1.75).toFixed(2)}s linear`;
    };

    const onStart = () => {
      flying = true;
    };
    const onEnd = () => {
      flying = false;
      star.style.animation = "none";
      schedule(rnd(5200, 12000));
    };

    star.addEventListener("animationstart", onStart);
    star.addEventListener("animationend", onEnd);

    const mo = new MutationObserver(() => {
      const night = document.documentElement.classList.contains("dark");
      if (night && !wasNight && !flying) {
        schedule(600);
      } else if (!night && wasNight && daySky) {
        daySky.classList.remove("gust");
        void daySky.offsetWidth;
        daySky.classList.add("gust");
      }
      wasNight = night;
    });
    mo.observe(document.documentElement, {
      attributes: true,
      attributeFilter: ["class", "data-theme"],
    });

    schedule(1400);
    return () => {
      clearTimeout(timer);
      star.removeEventListener("animationstart", onStart);
      star.removeEventListener("animationend", onEnd);
      mo.disconnect();
    };
  }, []);

  const currentWord = ROLL_WORDS[wordIdx];
  const nextWord = incomingIdx !== null ? ROLL_WORDS[incomingIdx] : null;

  return (
    <section
      ref={heroRef}
      className="zk-hero"
      data-nav="dark"
      aria-label="DROP Local File Toolkit Hero"
    >
      {/* Background Shader Layers (Day / Night) */}
      <img
        className="zk-hero-shader dark:hidden"
        src="/sky/hero-shader.webp"
        fetchPriority="high"
        alt=""
        aria-hidden="true"
      />
      <img
        className="zk-hero-shader hidden dark:block"
        src="/sky/hero-shader-night.webp"
        fetchPriority="high"
        alt=""
        aria-hidden="true"
      />

      <div ref={daySkyRef} className="zk-hero-sky" aria-hidden="true" />
      <div className="zk-hero-stars" aria-hidden="true" />
      <div ref={meteorRef} className="zk-hero-meteor" aria-hidden="true" />
      <div className="zk-hero-noise" aria-hidden="true" />

      {/* Centerpiece Canvas */}
      <div ref={contentRef} className="zk-hero-content">
        {/* Sun (Day) & Moon (Night) + Wispy Clouds */}
        <img className="zk-sun-group" src="/sky/sun.svg" alt="" aria-hidden="true" />
        <div className="zk-moon-group" aria-hidden="true">
          <span className="zk-moon-glow" />
          <img className="zk-moon-disc" src="/sky/moon.svg" alt="" />
        </div>
        <img className="zk-hero-cloud cloud-a" src="/sky/cloud.svg" alt="" aria-hidden="true" />
        <img className="zk-hero-cloud cloud-b" src="/sky/cloud.svg" alt="" aria-hidden="true" />

        {/* Two-Column Hero Grid: Shifted-Left Headline + Right-Side Drop Box Below Sun */}
        <div className="relative z-20 h-full max-w-[1320px] mx-auto px-5 sm:px-10 pt-24 pb-24 lg:pt-20 lg:pb-24 flex items-center">
          <div className="w-full grid grid-cols-1 lg:grid-cols-[1.05fr_0.95fr] gap-8 lg:gap-10 items-center">
            {/* Left Column: Shifted Slightly Left to Leave Generous Space Under Sun */}
            <div className="relative ps-0 sm:ps-8 lg:-ms-4 xl:-ms-8">
              <span dir="ltr" className="zk-hero-vertical" aria-hidden="true">
                IMAGES / PDF / DATA / CODE
              </span>

              <p dir="ltr" className="zk-hero-eyebrow mb-2 sm:mb-3 [unicode-bidi:isolate]">
                <img src="/sky/imgEllipse14.svg" alt="" width={11} height={11} />
                <span>DROP &mdash; 548+ FREE LOCAL BROWSER TOOLS</span>
              </p>

              <h1 dir="ltr" className="m-0 [unicode-bidi:isolate]">
                <span className="sr-only">
                  DROP — 548+ free browser-local tools to convert, compress, edit, and solve files without uploads.
                </span>

                {/* Line 1: Display Serif Headline */}
                <span className="zk-h-line block whitespace-nowrap">
                  <SplitHoverWord text="Drop files to" />
                </span>

                {/* Line 2: Animated Cycling Word */}
                <span className="zk-h-line zk-h-roll block mt-1 sm:mt-2">
                  <span
                    className="block will-change-transform"
                    style={{
                      transition: rolling
                        ? "transform 560ms cubic-bezier(0.22, 1.15, 0.36, 1)"
                        : "none",
                      transform: rolling ? "translateY(-1.15em)" : "translateY(0)",
                    }}
                  >
                    <span className="block h-[1.15em] leading-[1.15]">
                      <SplitHoverWord text={currentWord} />
                    </span>
                    {nextWord !== null && (
                      <span className="block h-[1.15em] leading-[1.15]">
                        <SplitHoverWord text={nextWord} />
                      </span>
                    )}
                  </span>
                </span>
              </h1>

              {/* Action Cue Below Headline */}
              <div className="mt-5 sm:mt-7 flex flex-col items-start gap-2">
                <button
                  type="button"
                  onClick={onScrollToDrop}
                  className="group inline-flex items-center gap-2.5 px-5 py-2.5 rounded-full bg-white/20 hover:bg-white/30 border border-white/45 backdrop-blur-md text-[13.5px] font-medium text-[#fff9e9] shadow-[inset_0_2px_4px_rgba(255,255,255,0.25)] transition-all cursor-pointer"
                >
                  <ArrowDown className="w-4 h-4 transition-transform group-hover:translate-y-0.5" />
                  <span>Browse all 548 tools below</span>
                </button>
                <span
                  dir="ltr"
                  className="font-mono text-[11px] tracking-[0.08em] uppercase text-white/80 ps-1"
                >
                  Zero uploads · Press Ctrl+K to search
                </span>
              </div>
            </div>

            {/* Right Column: Universal File Drop Box Directly Below Sun Icon */}
            <div className="w-full max-w-[430px] mx-auto lg:ms-auto lg:me-0 lg:mt-28 xl:mt-32 overflow-visible relative z-30">
              <UniversalDropzone compact />
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
