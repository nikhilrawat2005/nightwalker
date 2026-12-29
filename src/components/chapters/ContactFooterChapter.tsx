import { ArrowUp, ExternalLink, FileText, Mail, Phone } from 'lucide-react';
import { PROFILE } from '../../data/portfolio';
import { SplitHoverText } from '../ui/SplitHoverText';
import { PerspectiveCard3D } from '../ui/PerspectiveCard3D';
import { jumpToSection } from '../ChapterMapNav';

export function ContactFooterChapter({ onOpenResume }: { onOpenResume: () => void }) {
  return (
    <div id="act-contact" className="relative bg-[#04141E] pt-10 overflow-x-clip">
      {/* Rising Turquoise Sea Circular Dome Transition */}
      <div className="relative">
        <div
          aria-hidden="true"
          className="h-24 sm:h-36 w-[130%] -ml-[15%] rounded-t-[100%] bg-[#64DBE8]"
        />
      </div>

      {/* High-Contrast Turquoise Sea Canvas */}
      <section className="bg-[#64DBE8] text-[#04141E] px-4 sm:px-6 pb-20 sm:pb-28 -mt-2">
        <div className="max-w-7xl mx-auto space-y-12">
          <h2 className="font-display font-extrabold text-5xl sm:text-7xl lg:text-[7.5rem] leading-[0.88] tracking-tighter text-[#04141E]">
            CONTACT
          </h2>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-12 gap-8 lg:gap-10 items-start pt-4 border-t border-[#04141E]/20">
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
                    className="cursor-pointer inline-flex items-center gap-2 font-display font-bold text-xl sm:text-2xl text-[#04141E] hover:text-[#FF6D04] transition-colors py-1"
                  >
                    <SplitHoverText text={social.label} />
                    <ExternalLink className="w-3.5 h-3.5 opacity-60" />
                  </a>
                ))}
              </div>

              <div className="space-y-2 pt-2 font-mono-tech text-xs sm:text-sm text-[#04141E]/85">
                <a
                  href={`mailto:${PROFILE.email}`}
                  className="cursor-pointer flex items-center gap-2 hover:text-[#FF6D04] transition-colors py-1"
                >
                  <Mail className="w-4 h-4 text-[#04141E]" />
                  <span>{PROFILE.email}</span>
                </a>
                <a
                  href={`tel:${PROFILE.phone}`}
                  className="cursor-pointer flex items-center gap-2 hover:text-[#FF6D04] transition-colors py-1"
                >
                  <Phone className="w-4 h-4 text-[#04141E]" />
                  <span>{PROFILE.phone}</span>
                </a>
              </div>
            </div>

            {/* Center Merged Horizon Portrait Frame */}
            <div className="md:col-span-1 lg:col-span-4">
              <PerspectiveCard3D intensity={8}>
                <div className="relative aspect-square max-w-sm mx-auto rounded-2xl overflow-hidden border border-[#04141E]/25 bg-[#04141E] shadow-2xl">
                  <img
                    src="./assets/media/nikhil-footer-horizon.jpg"
                    alt="Nikhil Rawat overlooking Himalayan sunrise peaks"
                    width={780}
                    height={1040}
                    className="w-full h-full object-cover object-center"
                  />
                  <div
                    aria-hidden="true"
                    className="absolute inset-0 pointer-events-none"
                    style={{
                      background:
                        'linear-gradient(160deg, rgba(100,219,232,0.22) 0%, rgba(255,109,4,0.12) 45%, rgba(4,20,30,0.5) 100%)',
                    }}
                  />
                </div>
              </PerspectiveCard3D>
            </div>

            {/* Right Availability Brief + Resume Button */}
            <div className="md:col-span-2 lg:col-span-4 space-y-6 lg:text-right">
              <p className="font-sans font-semibold text-lg sm:text-xl text-[#04141E] leading-snug">
                Available for SDE roles, AI systems architecture, and high-craft full-stack client builds.
              </p>
              <p className="font-mono-tech text-xs text-[#04141E]/80">
                {PROFILE.education.institution} · {PROFILE.location}
              </p>
              <div className="flex lg:justify-end">
                <button
                  type="button"
                  onClick={onOpenResume}
                  className="cursor-pointer inline-flex items-center gap-2 px-5 py-3.5 rounded-xl bg-[#04141E] text-[#F4F3EE] font-bold text-sm hover:bg-[#FF6D04] hover:text-[#04141E] transition-colors"
                >
                  <FileText className="w-4 h-4 text-[#64DBE8]" />
                  <span>Open Printable Resume Spec</span>
                </button>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Full-Bleed Merged Horizon Atmospheric Footer */}
      <footer className="relative bg-[#04141E] text-[#F4F3EE] overflow-hidden min-h-[520px] sm:min-h-[600px] flex flex-col justify-between px-4 sm:px-6 pt-20 pb-10">
        {/* Merged Horizon Background Image */}
        <img
          src="./assets/media/nikhil-footer-horizon.jpg"
          alt="Nikhil Rawat overlooking Himalayan sunrise peaks"
          aria-hidden="true"
          className="pointer-events-none select-none absolute inset-0 w-full h-full object-cover object-center opacity-70"
        />

        {/* Seamless Multi-Stop Gradient Blend into #04141E */}
        <div
          aria-hidden="true"
          className="pointer-events-none absolute inset-0"
          style={{
            background:
              'linear-gradient(180deg, #04141E 0%, rgba(4,20,30,0.52) 28%, rgba(4,20,30,0.28) 54%, rgba(4,20,30,0.8) 84%, #04141E 100%)',
          }}
        />

        {/* Wishwa-style Animated Aurora Gradient Blobs */}
        <div aria-hidden="true" className="pointer-events-none absolute inset-0 overflow-hidden opacity-45">
          <div className="aurora-blob-1 absolute -top-16 left-1/4 w-96 h-72 rounded-full bg-[#64DBE8]/20 blur-[110px]" />
          <div className="aurora-blob-2 absolute top-1/3 right-1/4 w-80 h-80 rounded-full bg-[#FF6D04]/18 blur-[120px]" />
          <div className="aurora-blob-3 absolute bottom-0 left-1/3 w-96 h-64 rounded-full bg-[#64DBE8]/16 blur-[100px]" />
          <div className="aurora-blob-4 absolute bottom-10 right-1/3 w-72 h-72 rounded-full bg-[#FF6D04]/14 blur-[110px]" />
        </div>

        <div className="relative z-10 max-w-7xl mx-auto w-full flex-1 flex flex-col justify-between space-y-16">
          <div className="grid grid-cols-1 sm:grid-cols-3 gap-6 font-mono-tech text-xs text-[#F4F3EE]/85">
            <div className="space-y-1">
              <p className="text-[#F4F3EE] font-semibold">{PROFILE.email}</p>
              <p className="text-[#F4F3EE]/65">2026 Portfolio Edition</p>
            </div>
            <div className="space-y-1 sm:text-center flex flex-col sm:items-center">
              <a href={PROFILE.links.github} target="_blank" rel="noopener noreferrer" className="hover:text-[#FF6D04] py-0.5 transition-colors">
                GitHub
              </a>
              <a href={PROFILE.links.linkedin} target="_blank" rel="noopener noreferrer" className="hover:text-[#FF6D04] py-0.5 transition-colors">
                LinkedIn
              </a>
              <a href={PROFILE.links.instaPhoto} target="_blank" rel="noopener noreferrer" className="hover:text-[#FF6D04] py-0.5 transition-colors">
                Instagram
              </a>
            </div>
            <div className="space-y-1 sm:text-right flex flex-col sm:items-end">
              <button type="button" onClick={() => jumpToSection('act-work')} className="cursor-pointer hover:text-[#FF6D04] py-0.5 transition-colors">
                Work
              </button>
              <button type="button" onClick={() => jumpToSection('act-skills')} className="cursor-pointer hover:text-[#FF6D04] py-0.5 transition-colors">
                Skills
              </button>
              <button type="button" onClick={() => jumpToSection('act-lens')} className="cursor-pointer hover:text-[#FF6D04] py-0.5 transition-colors">
                Gallery
              </button>
            </div>
          </div>

          <div className="text-center space-y-3 py-6">
            <p className="font-display font-extrabold text-5xl sm:text-7xl lg:text-8xl tracking-tight text-[#F4F3EE] drop-shadow-[0_6px_28px_rgba(4,20,30,0.85)]">
              NIKHIL RAWAT
            </p>
            <p className="font-mono-tech text-xs tracking-[0.28em] text-[#F4F3EE]/80 uppercase drop-shadow">
              || ABESEC GHAZIABAD · RANIKHET ||
            </p>
          </div>

          <div className="pt-6 border-t border-[#F4F3EE]/15 flex flex-wrap items-center justify-between gap-4 font-mono-tech text-[11px] text-[#F4F3EE]/80">
            <span>NR // ALL SYSTEMS VERIFIED</span>
            <button
              type="button"
              onClick={() => jumpToSection('act-prologue')}
              className="cursor-pointer inline-flex items-center gap-1.5 text-[#F4F3EE] hover:text-[#FF6D04] transition-colors py-1"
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
