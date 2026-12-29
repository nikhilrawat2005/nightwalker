import { useEffect, useRef } from 'react';
import gsap from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';
import { ArrowDownRight, FileText } from 'lucide-react';
import { motion } from 'motion/react';
import { PROFILE } from '../../data/portfolio';
import { SplitHoverText } from '../ui/SplitHoverText';
import { jumpToSection } from '../ChapterMapNav';

gsap.registerPlugin(ScrollTrigger);

export function PrologueHero({ onOpenResume }: { onOpenResume: () => void }) {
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
    { left: 'Nik', right: 'hil', cls: 'text-[#F4F3EE]' },
    { left: 'Ra', right: 'wat', cls: 'text-[#64DBE8] drop-shadow-[0_0_32px_rgba(100,219,232,0.45)]' },
    { left: 'Buil', right: 'der', cls: 'text-[#F4F3EE]/30' },
  ];

  return (
    <section
      ref={sectionRef}
      id="act-prologue"
      className="relative h-[100dvh] pt-20 pb-12 px-4 sm:px-6 flex flex-col justify-center items-center overflow-hidden"
    >
      {/* Atmospheric Turquoise Spotlight */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-0"
        style={{
          background:
            'radial-gradient(ellipse 60% 45% at 50% 45%, rgba(100, 219, 232, 0.2), transparent 70%)',
        }}
      />

      {/* Massive Faint Watermark Type */}
      <div
        aria-hidden="true"
        className="pointer-events-none select-none hidden md:block absolute bottom-2 right-6 font-display font-extrabold text-[12vw] leading-none text-[#0A2638]/70 tracking-tighter"
      >
        SYSTEMS
      </div>

      {/* Center Scroll-Split Seam */}
      <div
        ref={seamRef}
        aria-hidden="true"
        className="pointer-events-none absolute left-1/2 top-1/2 -translate-x-1/2 -translate-y-1/2 w-[min(92vw,72rem)] h-[2px] bg-gradient-to-r from-[#64DBE8] via-[#FF6D04] to-[#64DBE8] opacity-0 scale-x-0 z-10"
      />

      {/* Smoky Center Overlay Revealed as Name Splits */}
      <div
        ref={smokyRef}
        aria-hidden="true"
        className="pointer-events-none select-none absolute inset-0 flex items-center justify-center z-20 opacity-0"
      >
        <p className="font-editorial italic text-3xl sm:text-5xl lg:text-6xl text-[#FF6D04] tracking-wide text-center px-6">
          Architecting AI &amp; Motion Worlds
        </p>
      </div>

      <div className="max-w-7xl mx-auto w-full relative z-10 flex flex-col items-center text-center space-y-8">
        <motion.div
          initial={{ opacity: 0, y: 12 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.55 }}
          className="font-mono-tech text-[11px] uppercase tracking-[0.28em] text-[#95BAC6]"
        >
          // 00 // PORTFOLIO 2026 · DELHI NCR &amp; RANIKHET
        </motion.div>

        {/* Grand Full-Width Split Typography */}
        <h1 className="font-display font-extrabold tracking-tight leading-[0.86] text-[14.5vw] sm:text-[11.5vw] lg:text-[9.2rem] xl:text-[10.8rem] select-none w-full">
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
          className="border-t border-[#12384F] pt-5 space-y-4 max-w-2xl w-full flex flex-col items-center"
        >
          <p className="font-mono-tech text-xs sm:text-sm text-[#95BAC6] leading-relaxed lowercase">
            systems engineer building distributed ai platforms, vision pipelines, shipped freelance products, and mountain frames.
          </p>

          <div className="flex flex-wrap items-center justify-center gap-4 font-mono-tech text-[11px] uppercase tracking-[0.16em] text-[#95BAC6]">
            <a
              href={PROFILE.links.github}
              target="_blank"
              rel="noopener noreferrer"
              className="cursor-pointer py-1 hover:text-[#F4F3EE]"
            >
              <SplitHoverText text="GitHub" />
            </a>
            <span className="text-[#456E7D]">|</span>
            <a
              href={PROFILE.links.linkedin}
              target="_blank"
              rel="noopener noreferrer"
              className="cursor-pointer py-1 hover:text-[#F4F3EE]"
            >
              <SplitHoverText text="LinkedIn" />
            </a>
            <span className="text-[#456E7D]">|</span>
            <a
              href={PROFILE.links.leetcode}
              target="_blank"
              rel="noopener noreferrer"
              className="cursor-pointer py-1 hover:text-[#F4F3EE]"
            >
              <SplitHoverText text="LeetCode" />
            </a>
            <span className="text-[#456E7D]">|</span>
            <span className="text-[#95BAC6]">Delhi NCR, India</span>
          </div>

          <div className="flex flex-wrap items-center justify-center gap-3 pt-1">
            <button
              type="button"
              onClick={() => jumpToSection('act-work')}
              className="cursor-pointer inline-flex items-center gap-2 px-6 py-3.5 rounded-xl bg-[#FF6D04] text-[#04141E] font-bold text-sm hover:bg-[#ff852d] transition-colors"
            >
              <span>Explore Work (7)</span>
              <ArrowDownRight className="w-4 h-4" />
            </button>

            <button
              type="button"
              onClick={onOpenResume}
              className="cursor-pointer inline-flex items-center gap-2 px-6 py-3.5 rounded-xl bg-[#071E2C] border border-[#12384F] text-[#F4F3EE] text-sm font-semibold hover:border-[#FF6D04] transition-colors"
            >
              <FileText className="w-4 h-4 text-[#FF6D04]" />
              <span>Resume PDF</span>
            </button>
          </div>
        </motion.div>
      </div>
    </section>
  );
}
