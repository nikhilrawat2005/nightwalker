import { ArrowUp, ExternalLink, FileText, Mail, Phone } from 'lucide-react';
import { PROFILE } from '../../data/portfolio';
import { SplitHoverText } from '../ui/SplitHoverText';
import { PerspectiveCard3D } from '../ui/PerspectiveCard3D';
import { jumpToSection } from '../ChapterMapNav';

export function ContactFooterChapter({ onOpenResume }: { onOpenResume: () => void }) {
  return (
    <div id="act-contact" className="relative bg-[#0C0B09] pt-10 overflow-x-clip">
      {/* Rising Cream Circular Dome Transition matching wishwa-contact */}
      <div className="relative">
        <div
          aria-hidden="true"
          className="h-24 sm:h-36 w-[130%] -ml-[15%] rounded-t-[100%] bg-[#EDEADF]"
        />
      </div>

      {/* Inverted High-Contrast Light Cream Canvas */}
      <section className="bg-[#EDEADF] text-[#0C0B09] px-4 sm:px-6 pb-20 sm:pb-28 -mt-2">
        <div className="max-w-7xl mx-auto space-y-12">
          <h2 className="font-display font-extrabold text-5xl sm:text-7xl lg:text-[7.5rem] leading-[0.88] tracking-tighter text-[#0C0B09]">
            CONTACT
          </h2>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-12 gap-8 lg:gap-10 items-start pt-4 border-t border-[#0C0B09]/15">
            {/* Left Links Column */}
            <div className="md:col-span-1 lg:col-span-4 space-y-6">
              <div className="space-y-2.5 flex flex-col items-start">
                {[
                  { label: 'GitHub', href: PROFILE.links.github },
                  { label: 'LinkedIn', href: PROFILE.links.linkedin },
                  { label: 'LeetCode', href: PROFILE.links.leetcode },
                  { label: 'Photography', href: PROFILE.links.instaPhoto },
                ].map((social) => (
                  <a
                    key={social.label}
                    href={social.href}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="cursor-pointer inline-flex items-center gap-2 font-display font-bold text-xl sm:text-2xl text-[#0C0B09] py-1"
                  >
                    <SplitHoverText text={social.label} />
                    <ExternalLink className="w-3.5 h-3.5 opacity-50" />
                  </a>
                ))}
              </div>

              <div className="space-y-2 pt-2 font-mono-tech text-xs sm:text-sm text-[#4A4840]">
                <a
                  href={`mailto:${PROFILE.email}`}
                  className="cursor-pointer flex items-center gap-2 hover:text-[#E8521A] transition-colors py-1"
                >
                  <Mail className="w-4 h-4 text-[#E8521A]" />
                  <span>{PROFILE.email}</span>
                </a>
                <a
                  href={`tel:${PROFILE.phone}`}
                  className="cursor-pointer flex items-center gap-2 hover:text-[#E8521A] transition-colors py-1"
                >
                  <Phone className="w-4 h-4 text-[#E8521A]" />
                  <span>{PROFILE.phone}</span>
                </a>
              </div>
            </div>

            {/* Center Warm Duotone Portrait Frame */}
            <div className="md:col-span-1 lg:col-span-4">
              <PerspectiveCard3D intensity={8}>
                <div className="relative aspect-square max-w-sm mx-auto rounded-2xl overflow-hidden border border-[#0C0B09]/15 bg-[#18170F] shadow-2xl">
                  <img
                    src={PROFILE.mountainHero}
                    alt="Nikhil Rawat Himalayan summit frame"
                    width={780}
                    height={1040}
                    className="w-full h-full object-cover object-[50%_25%]"
                  />
                  <div
                    aria-hidden="true"
                    className="absolute inset-0 pointer-events-none"
                    style={{
                      background:
                        'linear-gradient(160deg, rgba(232,82,26,0.28) 0%, rgba(232,82,26,0.12) 45%, rgba(12,11,9,0.5) 100%)',
                    }}
                  />
                </div>
              </PerspectiveCard3D>
            </div>

            {/* Right Availability Brief + Resume Button */}
            <div className="md:col-span-2 lg:col-span-4 space-y-6 lg:text-right">
              <p className="font-sans font-semibold text-lg sm:text-xl text-[#0C0B09] leading-snug">
                Available for SDE roles, AI systems architecture, and high-craft full-stack client builds.
              </p>
              <p className="font-mono-tech text-xs text-[#4A4840]">
                {PROFILE.education.institution} · {PROFILE.location}
              </p>
              <div className="flex lg:justify-end">
                <button
                  type="button"
                  onClick={onOpenResume}
                  className="cursor-pointer inline-flex items-center gap-2 px-5 py-3.5 rounded-xl bg-[#0C0B09] text-[#EDEADF] font-bold text-sm hover:bg-[#E8521A] hover:text-[#0C0B09] transition-colors"
                >
                  <FileText className="w-4 h-4" />
                  <span>Open Printable Resume Spec</span>
                </button>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Dark Atmospheric Footer matching wishwa-footer */}
      <footer
        className="relative bg-[#0C0B09] text-[#EDEADF] px-4 sm:px-6 pt-16 pb-10 border-t border-[#1C1B14]"
        style={{
          backgroundImage:
            'radial-gradient(ellipse 60% 55% at 50% 45%, rgba(232, 82, 26, 0.16), transparent 70%)',
        }}
      >
        <div className="max-w-7xl mx-auto space-y-16">
          <div className="grid grid-cols-1 sm:grid-cols-3 gap-6 font-mono-tech text-xs text-[#9A9182]">
            <div className="space-y-1">
              <p className="text-[#EDEADF]">{PROFILE.email}</p>
              <p>2026 Portfolio Edition</p>
            </div>
            <div className="space-y-1 sm:text-center flex flex-col sm:items-center">
              <a href={PROFILE.links.github} target="_blank" rel="noopener noreferrer" className="hover:text-[#E8521A] py-0.5">
                GitHub
              </a>
              <a href={PROFILE.links.linkedin} target="_blank" rel="noopener noreferrer" className="hover:text-[#E8521A] py-0.5">
                LinkedIn
              </a>
              <a href={PROFILE.links.instaPhoto} target="_blank" rel="noopener noreferrer" className="hover:text-[#E8521A] py-0.5">
                Instagram
              </a>
            </div>
            <div className="space-y-1 sm:text-right flex flex-col sm:items-end">
              <button type="button" onClick={() => jumpToSection('act-work')} className="cursor-pointer hover:text-[#E8521A] py-0.5">
                Work
              </button>
              <button type="button" onClick={() => jumpToSection('act-skills')} className="cursor-pointer hover:text-[#E8521A] py-0.5">
                Skills
              </button>
              <button type="button" onClick={() => jumpToSection('act-lens')} className="cursor-pointer hover:text-[#E8521A] py-0.5">
                Gallery
              </button>
            </div>
          </div>

          <div className="text-center space-y-3 py-4">
            <p className="font-display font-extrabold text-4xl sm:text-6xl lg:text-7xl tracking-tight text-[#EDEADF]">
              NIKHIL RAWAT
            </p>
            <p className="font-mono-tech text-xs tracking-[0.25em] text-[#9A9182] uppercase">
              || ABESEC GHAZIABAD · RANIKHET ||
            </p>
          </div>

          <div className="pt-6 border-t border-[#1C1B14] flex flex-wrap items-center justify-between gap-4 font-mono-tech text-[11px] text-[#9A9182]">
            <span>NR // ALL SYSTEMS VERIFIED</span>
            <button
              type="button"
              onClick={() => jumpToSection('act-prologue')}
              className="cursor-pointer inline-flex items-center gap-1.5 text-[#EDEADF] hover:text-[#E8521A] transition-colors py-1"
            >
              <ArrowUp className="w-3.5 h-3.5" />
              <span>Top</span>
            </button>
          </div>
        </div>
      </footer>
    </div>
  );
}
