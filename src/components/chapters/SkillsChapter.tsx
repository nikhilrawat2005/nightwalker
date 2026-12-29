import { useState } from 'react';
import { Minus, Plus } from 'lucide-react';
import { motion } from 'motion/react';
import { PROFILE, TECHNICAL_SKILLS } from '../../data/portfolio';
import { jumpToSection } from '../ChapterMapNav';

export function SkillsChapter() {
  const [openIndex, setOpenIndex] = useState<number>(0);

  return (
    <section
      id="act-skills"
      className="relative py-20 sm:py-28 px-4 sm:px-6 bg-[#080709] border-t border-[#1F121A]"
    >
      <div className="max-w-7xl mx-auto grid grid-cols-1 md:grid-cols-2 lg:grid-cols-12 gap-10 lg:gap-12 items-start">
        {/* Left Statement Block matching wishwa.site Skills left pane */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, margin: '-80px' }}
          transition={{ duration: 0.6 }}
          className="md:col-span-1 lg:col-span-5 space-y-6"
        >
          <span className="font-mono-tech text-xs uppercase tracking-[0.22em] text-[#A69FA4]">
            // 03 // SKILLS
          </span>
          <h2 className="font-display font-extrabold text-2xl sm:text-3xl lg:text-[2.15rem] uppercase leading-[1.12] tracking-tight text-[#F4F3EE]">
            Computer science engineer in Delhi NCR, building distributed AI systems, client platforms &amp; 3D web.
          </h2>

          <div className="space-y-1.5 text-xs font-mono-tech text-[#A69FA4] border-l-2 border-[#C8E61E] pl-4">
            <p className="text-[#F4F3EE]">{PROFILE.education.degree}</p>
            <p>{PROFILE.education.institution} ({PROFILE.education.period})</p>
            <p>{PROFILE.education.school12}</p>
            <p>{PROFILE.education.school10}</p>
          </div>

          <button
            type="button"
            onClick={() => jumpToSection('act-contact')}
            className="cursor-pointer inline-flex items-center gap-3 px-4 py-2.5 border border-[#F4F3EE]/35 text-[#F4F3EE] font-mono-tech text-xs uppercase tracking-[0.18em] hover:border-[#C8E61E] hover:text-[#C8E61E] transition-colors"
          >
            <span>Contact Me</span>
            <Plus className="w-3.5 h-3.5 text-[#C8E61E]" />
          </button>
        </motion.div>

        {/* Right Expandable Accordion Stack */}
        <div className="md:col-span-1 lg:col-span-7 divide-y divide-[#2C1824] border-t border-b border-[#2C1824]">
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
                      isOpen ? 'text-[#F4F3EE]' : 'text-[#A69FA4] group-hover:text-[#F4F3EE]'
                    }`}
                  >
                    {cat.group}
                  </span>
                  <span className="p-2 rounded-lg border border-[#2C1824] text-[#F4F3EE] group-hover:border-[#C8E61E] transition-colors">
                    {isOpen ? (
                      <Minus className="w-4 h-4 text-[#C8E61E]" />
                    ) : (
                      <Plus className="w-4 h-4 text-[#A69FA4] group-hover:text-[#C8E61E]" />
                    )}
                  </span>
                </button>

                {isOpen && (
                  <div className="pt-4 pl-1 flex flex-wrap gap-2">
                    {cat.items.map((item) => (
                      <span
                        key={item}
                        className="px-3 py-1.5 rounded-md bg-[#110C10] border border-[#2C1824] font-mono-tech text-xs text-[#F4F3EE]"
                      >
                        {item}
                      </span>
                    ))}
                  </div>
                )}
              </div>
            );
          })}
        </div>
      </div>
    </section>
  );
}
