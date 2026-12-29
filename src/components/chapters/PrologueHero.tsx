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
  const leftSplitRef = useRef<HTMLDivElement>(null);
  const centerWordRef = useRef<HTMLSpanElement>(null);
  const rightSplitRef = useRef<HTMLDivElement>(null);
  const seamRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const reduced = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
    if (reduced) return;

    const section = sectionRef.current;
    if (!section) return;

    const ctx = gsap.context(() => {
      const tl = gsap.timeline({
        scrollTrigger: {
          trigger: section,
          start: 'top top',
          end: 'bottom top',
          scrub: 0.7,
        },
      });

      if (leftSplitRef.current) {
        tl.to(leftSplitRef.current, { xPercent: -22, y: -36, opacity: 0.12, ease: 'none' }, 0);
      }
      if (centerWordRef.current) {
        tl.to(centerWordRef.current, { scale: 1.08, letterSpacing: '0.08em', opacity: 0.18, ease: 'none' }, 0);
      }
      if (rightSplitRef.current) {
        tl.to(rightSplitRef.current, { xPercent: 22, y: 36, opacity: 0.12, ease: 'none' }, 0);
      }
      if (seamRef.current) {
        tl.to(seamRef.current, { scaleX: 1, opacity: 0.9, ease: 'none' }, 0);
      }
    }, sectionRef);

    return () => ctx.revert();
  }, []);

  return (
    <section
      ref={sectionRef}
      id="act-prologue"
      className="relative min-h-[100dvh] pt-24 pb-16 px-4 sm:px-6 flex flex-col justify-center items-center overflow-x-clip"
    >
      {/* Atmospheric Burgundy Spotlight */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-0"
        style={{
          background:
            'radial-gradient(ellipse 60% 45% at 50% 45%, rgba(100, 219, 232, 0.36), transparent 70%)',
        }}
      />

      {/* Massive Faint Watermark Type */}
      <div
        aria-hidden="true"
        className="pointer-events-none select-none hidden md:block absolute inset-x-0 top-1/2 -translate-y-1/2 text-center font-display font-extrabold text-[17vw] leading-none text-[#0A2638] tracking-tighter"
      >
        SYSTEMS
      </div>

      {/* Center Scroll-Split Seam */}
      <div
        ref={seamRef}
        aria-hidden="true"
        className="pointer-events-none absolute left-1/2 top-1/2 -translate-x-1/2 -translate-y-1/2 w-[min(92vw,72rem)] h-[2px] bg-gradient-to-r from-[#64DBE8] via-[#FF6D04] to-[#64DBE8] opacity-0 scale-x-0 z-10"
      />

      <div className="max-w-7xl mx-auto w-full relative z-10 flex flex-col items-center text-center space-y-10">
        <motion.div
          initial={{ opacity: 0, y: 12 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.55 }}
          className="font-mono-tech text-[11px] uppercase tracking-[0.28em] text-[#95BAC6]"
        >
          // 00 // PORTFOLIO 2026 · DELHI NCR &amp; RANIKHET
        </motion.div>

        {/* Grand Full-Width Split Typography */}
        <h1 className="font-display font-extrabold tracking-tight leading-[0.86] text-[15vw] sm:text-[12vw] lg:text-[9.5rem] xl:text-[11rem] select-none w-full">
          <div ref={leftSplitRef} className="will-change-transform">
            <span className="block text-[#F4F3EE]">Nikhil</span>
          </div>
          <span
            ref={centerWordRef}
            className="block text-[#64DBE8] drop-shadow-[0_0_32px_rgba(100, 219, 232,0.65)] will-change-transform my-1 sm:my-0"
          >
            Rawat
          </span>
          <div ref={rightSplitRef} className="will-change-transform">
            <span className="block text-[#F4F3EE]/30">Builder</span>
          </div>
        </h1>

        <motion.div
          initial={{ opacity: 0, y: 16 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6, delay: 0.14 }}
          className="border-t border-[#12384F] pt-6 space-y-5 max-w-2xl w-full flex flex-col items-center"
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

          <div className="flex flex-wrap items-center justify-center gap-3 pt-2">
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
