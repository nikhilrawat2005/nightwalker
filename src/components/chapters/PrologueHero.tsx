import { useState } from 'react';
import { ArrowDownRight, Box, FileText, Mountain } from 'lucide-react';
import { motion } from 'motion/react';
import { PROFILE } from '../../data/portfolio';
import { HeroCanvas3D } from '../three/HeroCanvas3D';
import { PerspectiveCard3D } from '../ui/PerspectiveCard3D';
import { SplitHoverText } from '../ui/SplitHoverText';
import { jumpToSection } from '../ChapterMapNav';

export function PrologueHero({ onOpenResume }: { onOpenResume: () => void }) {
  const [stageMode, setStageMode] = useState<'peak' | 'orbit'>('peak');

  return (
    <section
      id="act-prologue"
      className="relative min-h-[100dvh] pt-20 pb-12 px-4 sm:px-6 flex items-center overflow-x-clip"
    >
      {/* Massive Faint Watermark Type inspired by editorial developer brutalism */}
      <div
        aria-hidden="true"
        className="pointer-events-none select-none hidden md:block absolute bottom-2 right-6 font-display font-extrabold text-[11vw] leading-none text-[#161411] tracking-tighter"
      >
        SYSTEMS
      </div>

      <div className="max-w-7xl mx-auto w-full grid grid-cols-1 md:grid-cols-2 lg:grid-cols-12 gap-8 lg:gap-10 items-center relative z-10">
        {/* Left: Giant Stacked Syne Typography + Mono Tagline */}
        <div className="md:col-span-1 lg:col-span-6 space-y-6">
          <motion.div
            initial={{ opacity: 0, y: 18 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6 }}
            className="space-y-0.5"
          >
            <h1 className="font-display font-extrabold tracking-tight leading-[0.9] text-6xl sm:text-7xl lg:text-[6.2rem] xl:text-[7.1rem]">
              <span className="block text-[#EDEADF]">Nikhil</span>
              <span className="block text-[#E8521A]">Rawat</span>
              <span className="block text-[#4A4840]">Builder</span>
            </h1>
          </motion.div>

          <motion.div
            initial={{ opacity: 0, y: 14 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.55, delay: 0.12 }}
            className="border-t border-[#242219] pt-5 space-y-4 max-w-xl"
          >
            <p className="font-mono-tech text-xs sm:text-sm text-[#9A9182] leading-relaxed lowercase">
              systems engineer building distributed ai platforms, vision pipelines, shipped freelance products, and mountain frames.
            </p>

            <div className="flex flex-wrap items-center gap-4 font-mono-tech text-[11px] uppercase tracking-[0.16em] text-[#9A9182]">
              <a
                href={PROFILE.links.github}
                target="_blank"
                rel="noopener noreferrer"
                className="cursor-pointer py-1 hover:text-[#EDEADF]"
              >
                <SplitHoverText text="GitHub" />
              </a>
              <span className="text-[#4A4840]">|</span>
              <a
                href={PROFILE.links.linkedin}
                target="_blank"
                rel="noopener noreferrer"
                className="cursor-pointer py-1 hover:text-[#EDEADF]"
              >
                <SplitHoverText text="LinkedIn" />
              </a>
              <span className="text-[#4A4840]">|</span>
              <a
                href={PROFILE.links.leetcode}
                target="_blank"
                rel="noopener noreferrer"
                className="cursor-pointer py-1 hover:text-[#EDEADF]"
              >
                <SplitHoverText text="LeetCode" />
              </a>
              <span className="text-[#4A4840]">|</span>
              <span className="text-[#9A9182]">Delhi NCR, India</span>
            </div>
          </motion.div>

          {/* Compact Proof Strip + CTAs */}
          <motion.div
            initial={{ opacity: 0, y: 16 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6, delay: 0.2 }}
            className="flex flex-wrap items-center gap-3 pt-1"
          >
            <button
              type="button"
              onClick={() => jumpToSection('act-work')}
              className="cursor-pointer inline-flex items-center gap-2 px-5 py-3 rounded-xl bg-[#E8521A] text-[#0C0B09] font-bold text-sm hover:bg-[#ff6d38] transition-colors"
            >
              <span>Explore Work (7)</span>
              <ArrowDownRight className="w-4 h-4" />
            </button>

            <button
              type="button"
              onClick={onOpenResume}
              className="cursor-pointer inline-flex items-center gap-2 px-5 py-3 rounded-xl bg-[#131210] border border-[#242219] text-[#EDEADF] text-sm font-semibold hover:border-[#E8521A] transition-colors"
            >
              <FileText className="w-4 h-4 text-[#E8521A]" />
              <span>Resume PDF</span>
            </button>
          </motion.div>
        </div>

        {/* Right: Mountain Top Portrait in Interactive 3D Frame + Instant 3D Orbit Stage */}
        <motion.div
          initial={{ opacity: 0, scale: 0.96 }}
          animate={{ opacity: 1, scale: 1 }}
          transition={{ duration: 0.7, delay: 0.14 }}
          className="md:col-span-1 lg:col-span-6 space-y-3"
        >
          {/* Mode Switcher Bar */}
          <div className="flex flex-wrap items-center justify-between gap-2 px-1">
            <span className="font-mono-tech text-[11px] uppercase tracking-[0.18em] text-[#9A9182]">
              {stageMode === 'peak' ? '// 00 // PEAK PORTRAIT FRAME' : '// 00 // 3D ARTIFACT ORBIT'}
            </span>
            <div className="inline-flex rounded-lg bg-[#131210] border border-[#242219] p-1 gap-1">
              <button
                type="button"
                onClick={() => setStageMode('peak')}
                className={`cursor-pointer inline-flex items-center gap-1.5 px-3 py-1.5 rounded-md font-mono-tech text-[10px] uppercase tracking-wider transition-colors ${
                  stageMode === 'peak'
                    ? 'bg-[#E8521A] text-[#0C0B09] font-bold'
                    : 'text-[#9A9182] hover:text-[#EDEADF]'
                }`}
              >
                <Mountain className="w-3.5 h-3.5" />
                <span>Peak Photo</span>
              </button>
              <button
                type="button"
                onClick={() => setStageMode('orbit')}
                className={`cursor-pointer inline-flex items-center gap-1.5 px-3 py-1.5 rounded-md font-mono-tech text-[10px] uppercase tracking-wider transition-colors ${
                  stageMode === 'orbit'
                    ? 'bg-[#E8521A] text-[#0C0B09] font-bold'
                    : 'text-[#9A9182] hover:text-[#EDEADF]'
                }`}
              >
                <Box className="w-3.5 h-3.5" />
                <span>3D Stage</span>
              </button>
            </div>
          </div>

          {stageMode === 'peak' ? (
            <PerspectiveCard3D intensity={9}>
              <div className="relative rounded-tl-[110px] rounded-br-[48px] rounded-tr-2xl rounded-bl-2xl overflow-hidden border border-[#242219] bg-[#131210] shadow-2xl group">
                <div className="aspect-[4/4.6] sm:aspect-[4/4.4] max-h-[540px] w-full overflow-hidden relative">
                  <img
                    src={PROFILE.mountainHero}
                    alt="Nikhil Rawat standing atop a snow-capped Himalayan mountain summit"
                    width={780}
                    height={1040}
                    className="w-full h-full object-cover object-[50%_58%] transition-transform duration-700 group-hover:scale-[1.03]"
                  />
                  {/* Warm Studio Vermilion Vignette Edge */}
                  <div
                    aria-hidden="true"
                    className="absolute inset-0 pointer-events-none"
                    style={{
                      background:
                        'linear-gradient(180deg, rgba(12,11,9,0.08) 0%, rgba(12,11,9,0) 45%, rgba(12,11,9,0.88) 100%), radial-gradient(circle at 85% 20%, rgba(232,82,26,0.22), transparent 55%)',
                    }}
                  />
                </div>

                {/* Floating Depth Meta Readout */}
                <div className="absolute inset-x-4 bottom-4 flex flex-wrap items-end justify-between gap-3">
                  <div className="rounded-xl bg-[#0C0B09]/88 backdrop-blur-md border border-[#242219] px-3.5 py-2.5">
                    <p className="font-mono-tech text-[10px] text-[#E8521A] uppercase tracking-widest">
                      ABESEC B.TECH CSE // {PROFILE.hometown}
                    </p>
                    <p className="font-display font-bold text-sm sm:text-base text-[#EDEADF] mt-0.5">
                      3 AI Flagships · Pookie Wishes · 3 Clients
                    </p>
                  </div>

                  <button
                    type="button"
                    onClick={() => setStageMode('orbit')}
                    className="cursor-pointer inline-flex items-center gap-1.5 px-3.5 py-2.5 rounded-xl bg-[#E8521A] text-[#0C0B09] font-mono-tech font-bold text-[11px] uppercase tracking-wider hover:bg-[#ff6d38] transition-colors shadow-lg"
                  >
                    <Box className="w-3.5 h-3.5" />
                    <span>Spin 3D Work</span>
                  </button>
                </div>
              </div>
            </PerspectiveCard3D>
          ) : (
            <HeroCanvas3D onJumpToSection={jumpToSection} />
          )}
        </motion.div>
      </div>
    </section>
  );
}
