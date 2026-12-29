import { useState } from 'react';
import { Minus, Plus } from 'lucide-react';
import { AnimatePresence, motion } from 'motion/react';
import { PROFILE, TECHNICAL_SKILLS } from '../../data/portfolio';
import { jumpToSection } from '../ChapterMapNav';

export function SkillsChapter() {
  const [openIndex, setOpenIndex] = useState<number>(0);

  return (
    <section
      id="act-skills"
      className="relative py-20 sm:py-28 px-4 sm:px-6 bg-[#04141E] border-t border-[#0E2C3E]"
    >
      <div className="max-w-7xl mx-auto grid grid-cols-1 md:grid-cols-2 lg:grid-cols-12 gap-10 lg:gap-12 items-start">
        {/* Left Sticky Statement Block matching wishwa.site Skills left pane */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, margin: '-80px' }}
          transition={{ duration: 0.65, ease: [0.22, 1, 0.36, 1] }}
          className="md:col-span-1 lg:col-span-5 lg:sticky lg:top-24 space-y-6"
        >
          <span className="font-mono-tech text-xs uppercase tracking-[0.22em] text-[#95BAC6]">
            // 03 // SKILLS
          </span>
          <h2 className="font-display font-extrabold text-2xl sm:text-3xl lg:text-[2.15rem] uppercase leading-[1.12] tracking-tight text-[#F4F3EE]">
            Computer science engineer in Delhi NCR, building distributed AI systems, client platforms &amp; 3D web.
          </h2>

          <div className="space-y-1.5 text-xs font-mono-tech text-[#95BAC6] border-l-2 border-[#FF6D04] pl-4">
            <p className="text-[#F4F3EE]">{PROFILE.education.degree}</p>
            <p>{PROFILE.education.institution} ({PROFILE.education.period})</p>
            <p>{PROFILE.education.school12}</p>
            <p>{PROFILE.education.school10}</p>
          </div>

          <button
            type="button"
            onClick={() => jumpToSection('act-contact')}
            className="cursor-pointer inline-flex items-center gap-3 px-4 py-2.5 border border-[#64DBE8]/40 text-[#F4F3EE] font-mono-tech text-xs uppercase tracking-[0.18em] hover:border-[#FF6D04] hover:text-[#FF6D04] transition-colors"
          >
            <span>Contact Me</span>
            <Plus className="w-3.5 h-3.5 text-[#FF6D04]" />
          </button>
        </motion.div>

        {/* Right Smooth Expandable Accordion Stack */}
        <div className="md:col-span-1 lg:col-span-7 divide-y divide-[#12384F] border-t border-b border-[#12384F]">
          {TECHNICAL_SKILLS.map((cat, idx) => {
            const isOpen = openIndex === idx;
            return (
              <div key={cat.group} className="py-5 sm:py-6">
                <button
                  type="button"
                  onClick={() => setOpenIndex(isOpen ? -1 : idx)}
                  aria-expanded={isOpen}
                  className="w-full cursor-pointer flex items-center justify-between gap-4 text-left group py-1"
                >
                  <span
                    className={`font-display font-bold text-2xl sm:text-3xl transition-colors ${
                      isOpen ? 'text-[#F4F3EE]' : 'text-[#95BAC6] group-hover:text-[#F4F3EE]'
                    }`}
                  >
                    {cat.group}
                  </span>
                  <span className="p-2 rounded-lg border border-[#12384F] text-[#F4F3EE] group-hover:border-[#FF6D04] transition-colors">
                    {isOpen ? (
                      <Minus className="w-4 h-4 text-[#FF6D04]" />
                    ) : (
                      <Plus className="w-4 h-4 text-[#95BAC6] group-hover:text-[#FF6D04]" />
                    )}
                  </span>
                </button>

                <AnimatePresence initial={false}>
                  {isOpen && (
                    <motion.div
                      initial={{ height: 0, opacity: 0 }}
                      animate={{ height: 'auto', opacity: 1 }}
                      exit={{ height: 0, opacity: 0 }}
                      transition={{ duration: 0.32, ease: [0.22, 1, 0.36, 1] }}
                      className="overflow-hidden"
                    >
                      <div className="pt-4 pl-1 flex flex-wrap gap-2">
                        {cat.items.map((item) => (
                          <span
                            key={item}
                            className="px-3 py-1.5 rounded-md bg-[#071E2C] border border-[#12384F] font-mono-tech text-xs text-[#F4F3EE] hover:border-[#64DBE8]/60 transition-colors"
                          >
                            {item}
                          </span>
                        ))}
                      </div>
                    </motion.div>
                  )}
                </AnimatePresence>
              </div>
            );
          })}
        </div>
      </div>
    </section>
  );
}
