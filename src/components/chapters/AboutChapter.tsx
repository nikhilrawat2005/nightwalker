import { useEffect, useRef } from 'react';
import gsap from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';
import { ArrowRight } from 'lucide-react';
import { motion } from 'motion/react';
import { PROFILE } from '../../data/portfolio';
import { jumpToSection } from '../ChapterMapNav';

gsap.registerPlugin(ScrollTrigger);

export function AboutChapter() {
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
      className="relative min-h-[100dvh] bg-[#0C0B09] border-t border-[#1C1B14] overflow-hidden flex items-center py-20 lg:py-28"
    >
      <div className="max-w-7xl mx-auto px-4 sm:px-6 w-full grid grid-cols-1 lg:grid-cols-12 gap-12 items-center relative z-20">
        {/* Left Editorial Column matching wishwa.site */}
        <motion.div
          initial={{ opacity: 0, y: 24 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, margin: '-80px' }}
          transition={{ duration: 0.65, ease: [0.22, 1, 0.36, 1] }}
          className="lg:col-span-7 flex flex-col gap-10"
        >
          <div className="space-y-4">
            <span className="font-mono-tech text-xs uppercase tracking-[0.2em] text-[#9A9182]">
              // 01 // ABOUT
            </span>
            <h2 className="font-display font-light text-3xl sm:text-4xl lg:text-5xl text-[#EDEADF] leading-[1.15] tracking-tight">
              As a{' '}
              <span className="font-editorial italic font-normal text-[#E8521A]">
                systems builder
              </span>
              , I craft tailor-made web experiences, blending AI precision and{' '}
              <span className="font-editorial italic font-normal">real craft.</span>
            </h2>
          </div>

          <div className="flex items-start gap-8 mt-2">
            <span className="font-mono-tech text-xs text-[#4A4840] shrink-0 pt-1">(20)</span>
            <div className="flex flex-col gap-5 max-w-[400px]">
              <p className="text-sm sm:text-base text-[#EDEADF] font-normal leading-[1.7]">
                My name is Nikhil Rawat. Based in Indirapuram, Ghaziabad and studying Computer Science at ABES Engineering College, I build distributed AI platforms, ArcFace computer vision engines, and production client websites.
              </p>
              <p className="text-sm sm:text-base text-[#9A9182] font-normal leading-[1.7]">
                Originally from Ranikhet, Uttarakhand, I split my time between engineering systems—from 11 cloud runners in BoB to shipping Yagya Foods, The Falcon Tour, Abracore Global, and Pookie Wishes—and capturing mountain frames.
              </p>
              <button
                type="button"
                onClick={() => jumpToSection('act-contact')}
                className="cursor-pointer inline-flex items-center gap-2 font-mono-tech text-xs uppercase tracking-[0.2em] text-[#EDEADF] hover:text-[#E8521A] transition-colors mt-2 w-fit group"
              >
                <span>Get in touch</span>
                <ArrowRight className="w-3.5 h-3.5 text-[#E8521A] transition-transform duration-300 group-hover:translate-x-1" />
              </button>
            </div>
          </div>
        </motion.div>

        {/* Mobile/Tablet Portrait */}
        <div className="lg:hidden w-full overflow-hidden rounded-xl border border-[#242219]">
          <div className="relative aspect-[4/5] w-full">
            <img
              src={PROFILE.portrait}
              alt="Nikhil Rawat on Himalayan mountain ridge"
              className="w-full h-full object-cover object-top"
            />
          </div>
        </div>
      </div>

      {/* Desktop Edge-Bleeding Tall Parallax Portrait matching wishwa.site */}
      <div className="hidden lg:block absolute top-0 right-0 h-full w-[42%] overflow-hidden z-10 pointer-events-none">
        <div className="relative w-full h-[140%] -top-[20%]">
          <img
            ref={parallaxImgRef}
            src={PROFILE.portrait}
            alt="Nikhil Rawat on Himalayan mountain ridge"
            className="w-full h-full object-cover object-center scale-105 will-change-transform"
          />
        </div>
        <div
          aria-hidden="true"
          className="absolute inset-0 bg-gradient-to-r from-[#0C0B09] via-[#0C0B09]/25 to-transparent"
        />
        <div
          aria-hidden="true"
          className="absolute bottom-0 left-0 right-0 h-1/3 bg-gradient-to-t from-[#0C0B09] to-transparent"
        />
        <div className="absolute bottom-8 left-10 flex items-center gap-2.5 font-mono-tech text-[11px] uppercase tracking-[0.2em] text-[#EDEADF]">
          <span className="w-2 h-2 rounded-full bg-[#4ADE80] animate-pulse" />
          <span>OPEN TO WORK</span>
        </div>
      </div>
    </section>
  );
}
