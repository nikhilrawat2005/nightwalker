import { useEffect, useRef } from 'react';
import gsap from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';
import { motion } from 'motion/react';
import { PROFILE } from '../../data/portfolio';
import { SplitHoverText } from '../ui/SplitHoverText';

gsap.registerPlugin(ScrollTrigger);

export function PrologueHero() {
  const sectionRef = useRef<HTMLElement>(null);
  const leftHalvesRef = useRef<Array<HTMLSpanElement | null>>([]);
  const rightHalvesRef = useRef<Array<HTMLSpanElement | null>>([]);
  const smokyRef = useRef<HTMLDivElement>(null);
  const seamRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const reduced = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
    const section = sectionRef.current;
    if (!section || reduced) return;

    const ctx = gsap.context(() => {
      const tl = gsap.timeline({
        scrollTrigger: {
          trigger: section,
          start: 'top top',
          end: '+=1150',
          pin: true,
          scrub: 0.9,
          anticipatePin: 1,
        },
      });

      leftHalvesRef.current.forEach((el, i) => {
        if (!el) return;
        tl.to(el, { xPercent: -(38 + i * 10), opacity: 0.08, ease: 'none' }, 0);
      });

      rightHalvesRef.current.forEach((el, i) => {
        if (!el) return;
        tl.to(el, { xPercent: 38 + i * 10, opacity: 0.08, ease: 'none' }, 0);
      });

      if (seamRef.current) {
        tl.to(seamRef.current, { scaleX: 1, opacity: 0.9, ease: 'none' }, 0);
      }

      if (smokyRef.current) {
        tl.fromTo(
          smokyRef.current,
          { opacity: 0, scale: 0.88, filter: 'blur(12px)' },
          { opacity: 1, scale: 1, filter: 'blur(0px)', ease: 'none' },
          0.18
        );
      }
    }, sectionRef);

    return () => ctx.revert();
  }, []);

  const words = [
    { left: 'Nik', right: 'hil', cls: 'text-[#EDEADF]' },
    { left: 'Ra', right: 'wat', cls: 'text-[#E8521A]' },
    { left: 'Buil', right: 'der', cls: 'text-[#4A4840]' },
  ];

  return (
    <section
      ref={sectionRef}
      id="act-prologue"
      className="relative h-[100dvh] pt-20 pb-12 px-4 sm:px-6 flex flex-col justify-center items-center overflow-hidden"
    >
      {/* Massive Faint Watermark Type */}
      <div
        aria-hidden="true"
        className="pointer-events-none select-none hidden md:block absolute bottom-2 right-6 font-display font-extrabold text-[12vw] leading-none text-[#18170F]/70 tracking-tighter"
      >
        SYSTEMS
      </div>

      {/* Center Scroll-Split Seam */}
      <div
        ref={seamRef}
        aria-hidden="true"
        className="pointer-events-none absolute left-1/2 top-1/2 -translate-x-1/2 -translate-y-1/2 w-[min(92vw,72rem)] h-px bg-gradient-to-r from-transparent via-[#E8521A] to-transparent opacity-0 scale-x-0 z-10"
      />

      {/* Smoky Center Overlay Revealed as Name Splits */}
      <div
        ref={smokyRef}
        aria-hidden="true"
        className="pointer-events-none select-none absolute inset-0 flex items-center justify-center z-20 opacity-0"
      >
        <p className="font-editorial italic text-3xl sm:text-5xl lg:text-6xl text-[#EDEADF] tracking-wide text-center px-6">
          Architecting AI &amp; Motion Worlds
        </p>
      </div>

      <div className="max-w-7xl mx-auto w-full relative z-10 flex flex-col items-center text-center space-y-8">
        {/* Grand Full-Width Split Typography matching wishwa.site */}
        <h1 className="font-display font-extrabold tracking-tight leading-[0.88] text-[14.5vw] sm:text-[11.5vw] lg:text-[9.2rem] xl:text-[10.8rem] select-none w-full">
          {words.map((w, idx) => (
            <span key={w.left} className={`flex justify-center whitespace-nowrap ${w.cls}`}>
              <span
                ref={(el) => {
                  leftHalvesRef.current[idx] = el;
                }}
                className="inline-block will-change-transform"
              >
                {w.left}
              </span>
              <span
                ref={(el) => {
                  rightHalvesRef.current[idx] = el;
                }}
                className="inline-block will-change-transform"
              >
                {w.right}
              </span>
            </span>
          ))}
        </h1>

        <motion.div
          initial={{ opacity: 0, y: 16 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6, delay: 0.14 }}
          className="border-t border-[#242219] pt-5 space-y-4 max-w-2xl w-full flex flex-col items-center"
        >
          <p className="font-mono-tech text-xs sm:text-sm text-[#9A9182] leading-relaxed lowercase">
            systems engineer building distributed ai platforms, vision pipelines, shipped freelance products, and mountain frames.
          </p>

          <div className="flex flex-wrap items-center justify-center gap-5 font-mono-tech text-[11px] uppercase tracking-[0.16em] text-[#9A9182]">
            <a
              href={PROFILE.links.github}
              target="_blank"
              rel="noopener noreferrer"
              className="cursor-pointer py-1 hover:text-[#EDEADF]"
            >
              <SplitHoverText text="GitHub" />
            </a>
            <span className="text-[#4A4840]">·</span>
            <a
              href={PROFILE.links.linkedin}
              target="_blank"
              rel="noopener noreferrer"
              className="cursor-pointer py-1 hover:text-[#EDEADF]"
            >
              <SplitHoverText text="LinkedIn" />
            </a>
            <span className="text-[#4A4840]">·</span>
            <a
              href={PROFILE.links.leetcode}
              target="_blank"
              rel="noopener noreferrer"
              className="cursor-pointer py-1 hover:text-[#EDEADF]"
            >
              <SplitHoverText text="LeetCode" />
            </a>
            <span className="text-[#4A4840]">·</span>
            <span className="text-[#9A9182]">Indirapuram, Ghaziabad</span>
          </div>
        </motion.div>
      </div>
    </section>
  );
}
