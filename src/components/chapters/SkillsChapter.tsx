import { useState } from 'react';
import { Minus, Plus } from 'lucide-react';
import { AnimatePresence, motion } from 'motion/react';
import { TECHNICAL_SKILLS } from '../../data/portfolio';
import { jumpToSection } from '../ChapterMapNav';

export function SkillsChapter() {
  const [openIndex, setOpenIndex] = useState<number>(0);

  return (
    <section
      id="act-skills"
      className="relative py-20 sm:py-28 px-4 sm:px-6 bg-[#0C0B09] border-t border-[#1C1B14]"
    >
      <div className="max-w-7xl mx-auto grid grid-cols-1 lg:grid-cols-12 gap-12 lg:gap-20 items-start">
        {/* Left Sticky Statement Block matching wishwa.site */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, margin: '-80px' }}
          transition={{ duration: 0.65, ease: [0.22, 1, 0.36, 1] }}
          className="lg:col-span-6 lg:sticky lg:top-24 flex flex-col gap-10 items-start"
        >
          <span className="font-mono-tech text-xs uppercase tracking-[0.22em] text-[#9A9182]">
            // 03 // SKILLS
          </span>

          <h2 className="font-display font-black text-2xl sm:text-3xl lg:text-[2.25rem] uppercase leading-[1.18] tracking-tight text-[#EDEADF] max-w-[540px]">
            Computer science undergraduate at ABES Engineering College, based in Indirapuram, Ghaziabad — building distributed AI systems, full-stack products, and 3D web.
          </h2>

          <button
            type="button"
            onClick={() => jumpToSection('act-contact')}
            className="cursor-pointer inline-flex items-center gap-3 px-4 py-2.5 border border-[#EDEADF]/35 text-[#EDEADF] font-mono-tech text-xs uppercase tracking-[0.18em] hover:border-[#E8521A] hover:text-[#E8521A] transition-colors"
          >
            <span>Contact Me</span>
            <Plus className="w-3.5 h-3.5 text-[#E8521A]" />
          </button>
        </motion.div>

        {/* Right Smooth Expandable Accordion Stack matching wishwa.site */}
        <div className="lg:col-span-6 flex flex-col divide-y divide-[#242219] border-t border-b border-[#242219]">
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
                    className={`font-display font-bold text-2xl sm:text-3xl tracking-tight transition-colors duration-300 ${
                      isOpen ? 'text-[#EDEADF]' : 'text-[#9A9182] group-hover:text-[#EDEADF]'
                    }`}
                  >
                    {cat.group}
                  </span>
                  <span className="text-2xl font-light text-[#EDEADF] transition-colors">
                    {isOpen ? (
                      <Minus className="w-5 h-5 text-[#E8521A]" />
                    ) : (
                      <Plus className="w-5 h-5 text-[#9A9182] group-hover:text-[#E8521A]" />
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
                      <div className="flex flex-col gap-3 pt-4 pb-2 pl-2">
                        {cat.items.map((item) => (
                          <span
                            key={item}
                            className="text-sm sm:text-base font-medium text-[#9A9182] hover:text-[#E8521A] transition-colors duration-300 w-fit"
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
