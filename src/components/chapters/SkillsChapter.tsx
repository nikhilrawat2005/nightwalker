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
      className="relative py-20 sm:py-28 px-4 sm:px-6 bg-[#0C0B09] border-t border-[#1C1B14]"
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
          <span className="font-mono-tech text-xs uppercase tracking-[0.22em] text-[#9A9182]">
            // 03 // SKILLS
          </span>
          <h2 className="font-display font-extrabold text-2xl sm:text-3xl lg:text-[2.15rem] uppercase leading-[1.12] tracking-tight text-[#EDEADF]">
            Computer science engineer in Delhi NCR, building distributed AI systems, client platforms &amp; 3D web.
          </h2>

          <div className="space-y-1.5 text-xs font-mono-tech text-[#9A9182] border-l-2 border-[#E8521A] pl-4">
            <p className="text-[#EDEADF]">{PROFILE.education.degree}</p>
            <p>{PROFILE.education.institution} ({PROFILE.education.period})</p>
            <p>{PROFILE.education.school12}</p>
            <p>{PROFILE.education.school10}</p>
          </div>

          <button
            type="button"
            onClick={() => jumpToSection('act-contact')}
            className="cursor-pointer inline-flex items-center gap-3 px-4 py-2.5 border border-[#E8521A]/40 text-[#EDEADF] font-mono-tech text-xs uppercase tracking-[0.18em] hover:border-[#E8521A] hover:text-[#E8521A] transition-colors"
          >
            <span>Contact Me</span>
            <Plus className="w-3.5 h-3.5 text-[#E8521A]" />
          </button>
        </motion.div>

        {/* Right Smooth Expandable Accordion Stack */}
        <div className="md:col-span-1 lg:col-span-7 divide-y divide-[#242219] border-t border-b border-[#242219]">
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
                      isOpen ? 'text-[#EDEADF]' : 'text-[#9A9182] group-hover:text-[#EDEADF]'
                    }`}
                  >
                    {cat.group}
                  </span>
                  <span className="p-2 rounded-lg border border-[#242219] text-[#EDEADF] group-hover:border-[#E8521A] transition-colors">
                    {isOpen ? (
                      <Minus className="w-4 h-4 text-[#E8521A]" />
                    ) : (
                      <Plus className="w-4 h-4 text-[#9A9182] group-hover:text-[#E8521A]" />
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
                            className="px-3 py-1.5 rounded-md bg-[#131210] border border-[#242219] font-mono-tech text-xs text-[#EDEADF] hover:border-[#E8521A]/60 transition-colors"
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
