import { useEffect, useRef } from 'react';
import gsap from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';
import { ArrowRight } from 'lucide-react';
import { motion } from 'motion/react';
import { PROFILE } from '../../data/portfolio';
import { PerspectiveCard3D } from '../ui/PerspectiveCard3D';

gsap.registerPlugin(ScrollTrigger);

export function AboutChapter({ onOpenResume }: { onOpenResume: () => void }) {
  const sectionRef = useRef<HTMLElement>(null);
  const parallaxImgRef = useRef<HTMLImageElement>(null);

  useEffect(() => {
    const reduced = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
    if (reduced || !sectionRef.current || !parallaxImgRef.current) return;

    const ctx = gsap.context(() => {
      gsap.fromTo(
        parallaxImgRef.current,
        { yPercent: -10 },
        {
          yPercent: 10,
          ease: 'none',
          scrollTrigger: {
            trigger: sectionRef.current,
            start: 'top bottom',
            end: 'bottom top',
            scrub: 0.8,
          },
        }
      );
    }, sectionRef);

    return () => ctx.revert();
  }, []);

  return (
    <section
      ref={sectionRef}
      id="act-about"
      className="relative py-24 sm:py-32 px-4 sm:px-6 bg-[#04141E] border-t border-[#0E2C3E] overflow-hidden"
    >
      <div className="max-w-7xl mx-auto grid grid-cols-1 md:grid-cols-2 lg:grid-cols-12 gap-10 lg:gap-12 items-center">
        {/* Left Editorial Column matching wishwa.site About composition */}
        <motion.div
          initial={{ opacity: 0, y: 24 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, margin: '-80px' }}
          transition={{ duration: 0.65, ease: [0.22, 1, 0.36, 1] }}
          className="md:col-span-1 lg:col-span-6 space-y-8"
        >
          <div className="space-y-4">
            <span className="font-mono-tech text-xs uppercase tracking-[0.2em] text-[#95BAC6]">
              // 01 // ABOUT
            </span>
            <h2 className="font-display font-bold text-3xl sm:text-4xl lg:text-5xl text-[#F4F3EE] leading-[1.1] tracking-tight">
              As a{' '}
              <span className="font-editorial italic font-normal text-[#FF6D04]">
                systems builder
              </span>
              , I craft distributed web worlds, blending AI precision and{' '}
              <span className="font-editorial italic font-normal text-[#64DBE8]">real craft.</span>
            </h2>
          </div>

          <div className="flex items-start gap-6 pt-2">
            <span className="font-mono-tech text-xs text-[#456E7D] pt-1">(20)</span>
            <div className="space-y-4 max-w-md text-sm sm:text-base text-[#95BAC6] leading-relaxed">
              <p>
                My name is Nikhil Rawat. Studying Computer Science at ABES Engineering College while shipping multi-client AI platforms, ArcFace computer vision engines, and revenue-generating storefronts.
              </p>
              <p>
                From orchestrating 11 ephemeral 16 GB GitHub cloud runners in BoB to shipping Yagya Foods, The Falcon Tour, Abracore Global, and my own surprise commerce venture Pookie Wishes, I obsess over clean systems and unforgettable interfaces.
              </p>
              <div className="pt-2">
                <button
                  type="button"
                  onClick={onOpenResume}
                  className="cursor-pointer inline-flex items-center gap-2 font-mono-tech text-xs uppercase tracking-[0.2em] text-[#F4F3EE] hover:text-[#FF6D04] transition-colors py-2 group"
                >
                  <span>Full Resume Spec</span>
                  <ArrowRight className="w-3.5 h-3.5 text-[#FF6D04] transition-transform duration-300 group-hover:translate-x-1" />
                </button>
              </div>
            </div>
          </div>
        </motion.div>

        {/* Right Sweeping Curved Arch Cutout with Wishwa-Style Parallax */}
        <motion.div
          initial={{ opacity: 0, x: 24 }}
          whileInView={{ opacity: 1, x: 0 }}
          viewport={{ once: true, margin: '-80px' }}
          transition={{ duration: 0.7, ease: [0.22, 1, 0.36, 1] }}
          className="md:col-span-1 lg:col-span-6"
        >
          <PerspectiveCard3D intensity={7}>
            <div className="relative rounded-tl-[160px] rounded-bl-[160px] rounded-tr-3xl rounded-br-3xl overflow-hidden border border-[#12384F] bg-[#0A2638] max-w-lg ml-auto shadow-2xl">
              <div className="aspect-[4/4.8] w-full relative overflow-hidden">
                <img
                  ref={parallaxImgRef}
                  src={PROFILE.portrait}
                  alt="Nikhil Rawat on Himalayan mountain ridge"
                  width={760}
                  height={920}
                  className="w-full h-[124%] -top-[12%] relative object-cover object-top scale-105 will-change-transform"
                />
                <div
                  aria-hidden="true"
                  className="absolute inset-0 pointer-events-none"
                  style={{
                    background:
                      'radial-gradient(circle at 25% 50%, rgba(100, 219, 232, 0.24), transparent 65%), linear-gradient(180deg, rgba(4,20,30,0.05) 50%, rgba(4,20,30,0.88) 100%)',
                  }}
                />
              </div>

              <div className="absolute bottom-5 left-28 sm:left-32 right-5 flex items-center justify-between gap-2">
                <span className="font-mono-tech text-[11px] uppercase tracking-[0.2em] text-[#F4F3EE]">
                  GHZ · RANIKHET
                </span>
                <span className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-[#04141E]/85 border border-[#64DBE8]/50 font-mono-tech text-[10px] uppercase tracking-widest text-[#64DBE8]">
                  <span className="w-1.5 h-1.5 rounded-full bg-[#FF6D04] animate-pulse" />
                  OPEN TO WORK
                </span>
              </div>
            </div>
          </PerspectiveCard3D>
        </motion.div>
      </div>
    </section>
  );
}
