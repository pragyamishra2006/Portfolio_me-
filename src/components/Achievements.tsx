import { Award, Briefcase, Code2, Sparkles, Trophy } from 'lucide-react';
import { motion } from 'framer-motion';
import { ACHIEVEMENTS, type AchievementEntry } from '../data/portfolio';
import { SectionHeading } from './SectionHeading';

const ICON_MAP: Record<AchievementEntry['icon'], typeof Award> = {
  award: Award,
  briefcase: Briefcase,
  trophy: Trophy,
  sparkles: Sparkles,
  code: Code2,
};

export function Achievements() {
  return (
    <section
      id="achievements"
      className="py-24 sm:py-32 bg-[#fffdf9] border-y border-[#1d1714]/8"
    >
      <div className="max-w-6xl mx-auto px-6">
        <SectionHeading
          index="05 · Achievements & Experience"
          title="Milestones along the way."
          description="Selections, leadership roles, and competitive moments—presented accurately without invented dates or titles."
        />

        {/* Editorial Timeline */}
        <div className="relative">
          {/* Vertical Warm Guide Line on Desktop */}
          <div
            aria-hidden="true"
            className="hidden md:block absolute left-[22px] top-4 bottom-4 w-px bg-[#1d1714]/10"
          />

          <div className="space-y-5">
            {ACHIEVEMENTS.map((item, idx) => {
              const Icon = ICON_MAP[item.icon];
              return (
                <motion.article
                  key={item.id}
                  initial={{ opacity: 0, y: 16 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  viewport={{ once: true, margin: '-70px' }}
                  transition={{
                    duration: 0.45,
                    delay: idx * 0.05,
                    ease: [0.16, 1, 0.3, 1],
                  }}
                  className="relative md:pl-16"
                >
                  {/* Timeline Node Icon */}
                  <div className="hidden md:flex absolute left-0 top-6 w-11 h-11 rounded-full bg-[#fbe8da] border border-[#c44a22]/25 text-[#c44a22] items-center justify-center shadow-sm">
                    <Icon className="w-5 h-5" aria-hidden="true" />
                  </div>

                  <div className="editorial-card rounded-3xl p-6 sm:p-7 flex flex-col sm:flex-row sm:items-center justify-between gap-4 hover:-translate-y-0.5">
                    <div className="flex items-start gap-4">
                      <div className="md:hidden w-10 h-10 rounded-xl bg-[#fbe8da] text-[#c44a22] flex items-center justify-center shrink-0">
                        <Icon className="w-5 h-5" aria-hidden="true" />
                      </div>
                      <div>
                        <p className="font-mono text-xs text-[#b5421c] mb-1">
                          {item.category}
                        </p>
                        <h3 className="font-display text-xl sm:text-2xl font-semibold text-[#1d1714]">
                          {item.title}
                        </h3>
                        <p className="mt-1.5 text-sm sm:text-base text-[#5b4e45] leading-relaxed">
                          {item.description}
                        </p>
                      </div>
                    </div>

                    <span className="font-mono text-xs text-[#a59385] tabular-nums self-start sm:self-center shrink-0">
                      0{idx + 1}
                    </span>
                  </div>
                </motion.article>
              );
            })}
          </div>
        </div>
      </div>
    </section>
  );
}
