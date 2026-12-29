import { ArrowUpRight } from 'lucide-react';
import { motion } from 'motion/react';
import { PROFILE } from '../../data/portfolio';

/**
 * Looping animated GitHub Octocat motion stage styled like an embedded film card.
 */
export function GitHubOctocatStage() {
  return (
    <a
      href={PROFILE.links.github}
      target="_blank"
      rel="noopener noreferrer"
      aria-label="Visit Nikhil Rawat on GitHub"
      className="group relative block rounded-2xl overflow-hidden border border-[#12384F] bg-[#051824] p-5 sm:p-7 hover:border-[#FF6D04]/60 transition-colors duration-300"
    >
      {/* Subtle radial glow */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-0 opacity-70 group-hover:opacity-100 transition-opacity duration-500"
        style={{
          background:
            'radial-gradient(circle at 50% 55%, rgba(100, 219, 232, 0.16), transparent 65%)',
        }}
      />

      <div className="relative z-10 flex flex-col sm:flex-row items-center justify-between gap-6">
        {/* Left: Looping Animated Octocat SVG */}
        <div className="relative w-36 h-36 sm:w-44 sm:h-44 shrink-0 flex items-center justify-center rounded-2xl bg-[#071E2C] border border-[#12384F] overflow-hidden">
          {/* Subtle grid */}
          <div
            aria-hidden="true"
            className="absolute inset-0 opacity-20"
            style={{
              backgroundImage:
                'linear-gradient(to right, #12384F 1px, transparent 1px), linear-gradient(to bottom, #12384F 1px, transparent 1px)',
              backgroundSize: '18px 18px',
            }}
          />

          {/* Floating commit sparks */}
          <motion.span
            animate={{ y: [8, -14, 8], opacity: [0.25, 0.9, 0.25] }}
            transition={{ duration: 3.2, repeat: Infinity, ease: 'easeInOut' }}
            className="absolute top-3 left-3 font-mono-tech text-[9px] text-[#FF6D04]"
          >
            git push
          </motion.span>
          <motion.span
            animate={{ y: [-6, 10, -6], opacity: [0.2, 0.85, 0.2] }}
            transition={{ duration: 2.7, repeat: Infinity, ease: 'easeInOut', delay: 0.4 }}
            className="absolute bottom-3 right-3 font-mono-tech text-[9px] text-[#F4F3EE]/70"
          >
            &lt;/&gt;
          </motion.span>

          {/* Animated Cat Silhouette */}
          <motion.svg
            viewBox="0 0 120 120"
            className="w-28 h-28 relative z-10"
            animate={{ y: [0, -5, 0] }}
            transition={{ duration: 2.6, repeat: Infinity, ease: 'easeInOut' }}
          >
            {/* Wagging Tail */}
            <motion.path
              d="M 34 86 C 14 86, 10 66, 22 58 C 28 54, 30 62, 24 67 C 19 72, 24 80, 35 80"
              fill="none"
              stroke="#FF6D04"
              strokeWidth="4.5"
              strokeLinecap="round"
              style={{ transformOrigin: '35px 83px' }}
              animate={{ rotate: [-12, 14, -12] }}
              transition={{ duration: 1.8, repeat: Infinity, ease: 'easeInOut' }}
            />

            {/* Body */}
            <path
              d="M 38 98 C 38 74, 46 66, 60 66 C 74 66, 82 74, 82 98 Z"
              fill="#F4F3EE"
            />

            {/* Head + Ears */}
            <motion.g
              style={{ transformOrigin: '60px 48px' }}
              animate={{ rotate: [-2, 2.5, -2] }}
              transition={{ duration: 3.4, repeat: Infinity, ease: 'easeInOut' }}
            >
              {/* Left Ear */}
              <path d="M 36 40 L 34 20 L 50 31 Z" fill="#F4F3EE" />
              {/* Right Ear */}
              <path d="M 84 40 L 86 20 L 70 31 Z" fill="#F4F3EE" />
              {/* Inner Ears */}
              <path d="M 38 37 L 37 25 L 47 32 Z" fill="#64DBE8" />
              <path d="M 82 37 L 83 25 L 73 32 Z" fill="#64DBE8" />

              {/* Head Circle */}
              <ellipse cx="60" cy="48" rx="26" ry="21" fill="#F4F3EE" />

              {/* Face Visor */}
              <rect x="40" y="39" width="40" height="17" rx="8.5" fill="#071E2C" />

              {/* Blinking Eyes */}
              <motion.ellipse
                cx="50"
                cy="47.5"
                rx="3.2"
                ry="4"
                fill="#FF6D04"
                animate={{ scaleY: [1, 1, 0.1, 1, 1] }}
                transition={{ duration: 3.6, repeat: Infinity, times: [0, 0.88, 0.92, 0.96, 1] }}
              />
              <motion.ellipse
                cx="70"
                cy="47.5"
                rx="3.2"
                ry="4"
                fill="#FF6D04"
                animate={{ scaleY: [1, 1, 0.1, 1, 1] }}
                transition={{ duration: 3.6, repeat: Infinity, times: [0, 0.88, 0.92, 0.96, 1] }}
              />
            </motion.g>
          </motion.svg>
        </div>

        {/* Right: Editorial Copy & Link */}
        <div className="flex-1 space-y-3 text-center sm:text-left">
          <div className="inline-flex items-center gap-2 px-2.5 py-1 rounded-full bg-[#071E2C] border border-[#12384F] font-mono-tech text-[10px] uppercase tracking-[0.2em] text-[#FF6D04]">
            <span className="w-1.5 h-1.5 rounded-full bg-[#FF6D04] motion-safe:animate-pulse" />
            <span>OPEN SOURCE // GITHUB</span>
          </div>
          <p className="font-display font-semibold text-xl sm:text-2xl text-[#F4F3EE] leading-snug">
            Every system is built to bridge real distributed engineering, sharp motion, and production reliability.
          </p>
          <div className="inline-flex items-center gap-2 font-mono-tech text-xs uppercase tracking-[0.18em] text-[#FF6D04] group-hover:text-[#F4F3EE] transition-colors pt-1">
            <span>View All Repositories on GitHub</span>
            <ArrowUpRight className="w-4 h-4 transition-transform duration-300 group-hover:translate-x-0.5 group-hover:-translate-y-0.5" />
          </div>
        </div>
      </div>
    </a>
  );
}
