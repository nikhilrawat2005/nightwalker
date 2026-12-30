import { useState } from 'react';
import { motion } from 'motion/react';
import { ArrowRight, ArrowUp, ExternalLink, Mail, MessageCircle, Phone, RotateCw } from 'lucide-react';
import { PROFILE } from '../../data/portfolio';
import { SplitHoverText } from '../ui/SplitHoverText';
import { jumpToSection } from '../ChapterMapNav';

const POETRY_LINES = [
  'एक पंछी की मैं ख़्वाहिश लिए बैठा हूँ,',
  'खुले आसमान का जो ख़्वाब है लिए बैठा हूँ।',
  'तक़दीर बदल दूँ ख़ुद की इन पंखों से,',
  'ये आस लिए बैठा हूँ।',
  'अपनी ख़ामोश सी आवाज़ में ये अल्फ़ाज़ लिए बैठा हूँ,',
  'मुक़द्दर बदल दे फिर वो ख़ुदा —',
  'इस ज़मीन का मैं आसमान लिए बैठा हूँ।',
];

export function ContactFooterChapter() {
  const [flipped, setFlipped] = useState(false);

  const whatsappDigits = PROFILE.phone.replace(/\D/g, '');
  const whatsappUrl = `https://wa.me/${whatsappDigits}?text=${encodeURIComponent(
    'Hi Nikhil, I visited your portfolio and would love to connect!'
  )}`;

  return (
    <div id="act-contact" className="relative bg-[#0C0B09] pt-10 overflow-x-clip">
      {/* Rising Cream Circular Dome Transition */}
      <div className="relative">
        <div
          aria-hidden="true"
          className="h-24 sm:h-36 w-[130%] -ml-[15%] rounded-t-[100%] bg-[#EDEADF]"
        />
      </div>

      {/* Inverted High-Contrast Light Cream Canvas */}
      <section className="bg-[#EDEADF] text-[#0C0B09] px-4 sm:px-6 pb-20 sm:pb-28 -mt-2">
        <div className="max-w-7xl mx-auto space-y-12">
          <h2 className="font-display font-black uppercase text-5xl sm:text-7xl lg:text-[7.5rem] leading-[0.88] tracking-tight text-[#0C0B09]">
            CONTACT
          </h2>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-12 gap-8 lg:gap-10 items-start pt-4 border-t border-[#0C0B09]/15">
            {/* Left Links Column */}
            <div className="md:col-span-1 lg:col-span-4 space-y-6">
              <div className="space-y-1.5 flex flex-col items-start">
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
                    className="cursor-pointer inline-flex items-center gap-2 font-display font-bold text-xl sm:text-2xl text-[#0C0B09] hover:text-[#E8521A] transition-colors py-1"
                  >
                    <SplitHoverText text={social.label} />
                    <ExternalLink className="w-3.5 h-3.5 opacity-55" />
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

            {/* Center 3D Flipping Card (Front: B&W Photo | Back: Hindi Poetry) + Aesthetic Nightwalker Line */}
            <div className="md:col-span-1 lg:col-span-4 flex flex-col items-center space-y-5">
              <div
                className="w-full max-w-sm"
                style={{ perspective: '1200px' }}
                onMouseEnter={() => setFlipped(true)}
                onMouseLeave={() => setFlipped(false)}
              >
                <button
                  type="button"
                  onClick={() => setFlipped((f) => !f)}
                  aria-label={flipped ? 'Flip card back to photograph' : 'Flip card to read poetry'}
                  className="cursor-pointer relative w-full aspect-[4/5] text-left transition-transform duration-700 ease-[cubic-bezier(0.22,1,0.36,1)] preserve-3d"
                  style={{
                    transformStyle: 'preserve-3d',
                    transform: flipped ? 'rotateY(180deg)' : 'rotateY(0deg)',
                  }}
                >
                  {/* Front: B&W Portrait */}
                  <div
                    className="absolute inset-0 rounded-lg overflow-hidden border border-[#242219]/15 bg-[#131210] shadow-xl"
                    style={{ backfaceVisibility: 'hidden' }}
                  >
                    <img
                      src="./assets/media/nikhil-footer-bg.webp"
                      alt="Nikhil Rawat monochrome portrait"
                      width={780}
                      height={1040}
                      className="w-full h-full object-cover object-center grayscale"
                    />
                    <span className="absolute bottom-3 right-3 inline-flex items-center gap-1.5 px-2.5 py-1 rounded-full bg-[#0C0B09]/80 text-[#EDEADF] font-mono-tech text-[10px] uppercase tracking-wider">
                      <RotateCw className="w-3 h-3 text-[#E8521A]" />
                      <span>Flip</span>
                    </span>
                  </div>

                  {/* Back: Hindi Poetry */}
                  <div
                    className="absolute inset-0 rounded-lg overflow-hidden border border-[#E8521A]/40 bg-[#0C0B09] text-[#EDEADF] p-6 sm:p-7 flex flex-col justify-between shadow-xl"
                    style={{
                      backfaceVisibility: 'hidden',
                      transform: 'rotateY(180deg)',
                      backgroundImage:
                        'radial-gradient(circle at 80% 15%, rgba(232, 82, 26, 0.16), transparent 55%)',
                    }}
                  >
                    <div className="space-y-1 border-b border-[#242219] pb-3">
                      <span className="font-mono-tech text-[10px] uppercase tracking-[0.22em] text-[#E8521A]">
                        // ज़मीन का आसमान
                      </span>
                      <p className="font-editorial italic text-lg text-[#EDEADF]/85">
                        Let Me Be Alive
                      </p>
                    </div>

                    <div
                      className="space-y-2.5 text-[14px] sm:text-[15px] leading-[1.75] text-[#EDEADF]/95 my-auto py-2"
                      style={{ fontFamily: "'Noto Serif Devanagari', Georgia, serif" }}
                    >
                      {POETRY_LINES.map((line, i) => (
                        <p key={i} className={i === 3 || i === 6 ? 'pb-1.5' : ''}>
                          {line}
                        </p>
                      ))}
                    </div>

                    <div className="pt-3 border-t border-[#242219] flex items-center justify-between">
                      <span className="font-mono-tech text-[10px] uppercase tracking-widest text-[#9A9182]">
                        Tap to return
                      </span>
                      <span className="font-editorial italic text-base text-[#E8521A]">
                        — by Nightwalker
                      </span>
                    </div>
                  </div>
                </button>
              </div>

              {/* Aesthetic Mixed-Font Nightwalker Line */}
              <p className="text-center leading-relaxed px-2">
                <span className="font-mono-tech text-[11px] uppercase tracking-[0.2em] text-[#4A4840]">
                  Sometimes,{' '}
                </span>
                <span className="font-editorial italic text-xl text-[#0C0B09]/85">
                  you can also call me{' '}
                </span>
                <span className="font-display font-extrabold text-xl tracking-tight text-[#E8521A]">
                  Nightwalker.
                </span>
              </p>
            </div>

            {/* Right Availability Brief */}
            <div className="md:col-span-2 lg:col-span-4 space-y-6 lg:text-right">
              <p className="font-sans font-semibold text-lg sm:text-xl text-[#0C0B09] leading-snug">
                Available for SDE roles, <span className="font-editorial italic font-semibold">AI systems</span>, and high-craft full-stack builds.
              </p>
              <div className="space-y-1 font-mono-tech text-xs text-[#4A4840]">
                <p>Based in {PROFILE.location}</p>
                <p>{PROFILE.education.institution}</p>
                <p>Hometown: {PROFILE.hometown}</p>
              </div>
              <div className="flex lg:justify-end">
                <a
                  href={whatsappUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  aria-label="Say Hello to Nikhil on WhatsApp"
                  className="cursor-pointer inline-flex items-center gap-2.5 px-5 py-2.5 rounded-full bg-[#0C0B09] text-[#EDEADF] font-mono-tech text-xs uppercase tracking-[0.2em] hover:bg-[#E8521A] hover:text-[#0C0B09] transition-colors group"
                >
                  <MessageCircle className="w-4 h-4" />
                  <span>Say Hello</span>
                  <ArrowRight className="w-4 h-4 transition-transform duration-300 group-hover:translate-x-1" />
                </a>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Full-Bleed Merged Horizon Atmospheric Footer with Aurora Flow */}
      <footer className="relative bg-[#0C0B09] text-[#EDEADF] overflow-hidden min-h-[520px] sm:min-h-[600px] flex flex-col justify-between px-4 sm:px-6 pt-20 pb-10">
        <img
          src="./assets/media/nikhil-footer-horizon.webp"
          alt="Nikhil Rawat overlooking Himalayan sunrise peaks"
          aria-hidden="true"
          className="pointer-events-none select-none absolute inset-0 w-full h-full object-cover object-center opacity-70"
        />

        <div
          aria-hidden="true"
          className="pointer-events-none absolute inset-0"
          style={{
            background:
              'linear-gradient(180deg, #0C0B09 0%, rgba(12,11,9,0.52) 28%, rgba(12,11,9,0.28) 54%, rgba(12,11,9,0.8) 84%, #0C0B09 100%)',
          }}
        />

        {/* Animated Aurora Gradient Blobs */}
        <div aria-hidden="true" className="pointer-events-none absolute inset-0 overflow-hidden opacity-45">
          <div className="aurora-blob-1 absolute -top-16 left-1/4 w-96 h-72 rounded-full bg-[#E8521A]/20 blur-[110px]" />
          <div className="aurora-blob-2 absolute top-1/3 right-1/4 w-80 h-80 rounded-full bg-[#E8521A]/18 blur-[120px]" />
          <div className="aurora-blob-3 absolute bottom-0 left-1/3 w-96 h-64 rounded-full bg-[#E8521A]/16 blur-[100px]" />
          <div className="aurora-blob-4 absolute bottom-10 right-1/3 w-72 h-72 rounded-full bg-[#E8521A]/14 blur-[110px]" />
        </div>

        <div className="relative z-10 max-w-7xl mx-auto w-full flex-1 flex flex-col justify-between space-y-16">
          <div className="grid grid-cols-1 sm:grid-cols-3 gap-6 font-mono-tech text-xs text-[#EDEADF]/85">
            <div className="space-y-1">
              <p className="text-[#EDEADF] font-semibold">{PROFILE.email}</p>
              <p className="text-[#EDEADF]/65">2026 Portfolio Edition</p>
            </div>
            <div className="space-y-1 sm:text-center flex flex-col sm:items-center">
              <a href={PROFILE.links.github} target="_blank" rel="noopener noreferrer" className="hover:text-[#E8521A] py-0.5 transition-colors">
                GitHub
              </a>
              <a href={PROFILE.links.linkedin} target="_blank" rel="noopener noreferrer" className="hover:text-[#E8521A] py-0.5 transition-colors">
                LinkedIn
              </a>
              <a href={PROFILE.links.instaPhoto} target="_blank" rel="noopener noreferrer" className="hover:text-[#E8521A] py-0.5 transition-colors">
                Instagram
              </a>
            </div>
            <div className="space-y-1 sm:text-right flex flex-col sm:items-end">
              <button type="button" onClick={() => jumpToSection('act-work')} className="cursor-pointer hover:text-[#E8521A] py-0.5 transition-colors">
                Work
              </button>
              <button type="button" onClick={() => jumpToSection('act-skills')} className="cursor-pointer hover:text-[#E8521A] py-0.5 transition-colors">
                Skills
              </button>
              <button type="button" onClick={() => jumpToSection('act-lens')} className="cursor-pointer hover:text-[#E8521A] py-0.5 transition-colors">
                Gallery
              </button>
            </div>
          </div>

          {/* Hindi Fade-In Transition Signature */}
          <motion.div
            initial={{ opacity: 0, y: 28, filter: 'blur(8px)' }}
            whileInView={{ opacity: 1, y: 0, filter: 'blur(0px)' }}
            viewport={{ once: true, margin: '-40px' }}
            transition={{ duration: 1.05, ease: [0.22, 1, 0.36, 1] }}
            className="text-center space-y-3 py-6"
          >
            <p
              className="text-5xl sm:text-7xl lg:text-8xl tracking-wide text-[#EDEADF] drop-shadow-[0_6px_28px_rgba(12,11,9,0.85)]"
              style={{ fontFamily: "'Rozha One', 'Noto Serif Devanagari', Georgia, serif" }}
            >
              निखिल रावत
            </p>
            <p className="font-mono-tech text-xs tracking-[0.24em] text-[#EDEADF]/80 uppercase drop-shadow">
              || RANIKHET, UTTARAKHAND ||
            </p>
          </motion.div>

          <div className="pt-6 border-t border-[#EDEADF]/15 flex flex-wrap items-center justify-between gap-4 font-mono-tech text-[11px] text-[#EDEADF]/80">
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
