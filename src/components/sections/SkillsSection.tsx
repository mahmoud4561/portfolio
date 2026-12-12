import { motion } from 'motion/react';
import type { Locale } from '../../data/profile';
import { skills } from '../../data/experience';
import { EditorialStar } from '../common/BrandMarks';

interface SkillsSectionProps {
  locale: Locale;
}

export function SkillsSection({ locale }: SkillsSectionProps) {
  const isRtl = locale === 'ar';

  return (
    <section
      id="skills"
      className="mx-auto max-w-6xl scroll-mt-20 px-4 py-14 sm:px-6 md:py-20"
    >
      <div className="rounded-2xl border border-[#D8BC8E]/18 bg-[#12110F] p-6 sm:p-8 md:p-10">
        <div className="mb-8 flex flex-wrap items-end justify-between gap-4 border-b border-[#D8BC8E]/15 pb-5">
          <div>
            <p className="mb-2 text-xs font-medium text-[#D8BC8E]">
              {locale === 'ar' ? '03 · الأدوات التقنية' : '03 · Core Craft'}
            </p>
            <h2
              className={`font-display-editorial flex items-center gap-3 font-bold text-[#F5EFE4] ${
                isRtl ? 'text-2xl sm:text-3xl' : 'text-3xl sm:text-4xl tracking-wide'
              }`}
            >
              <span>{locale === 'ar' ? 'المهارات والأدوات' : 'SKILLS & TOOLS'}</span>
              <EditorialStar className="h-4 w-4 text-[#D8BC8E]" />
            </h2>
          </div>

          <p className="text-xs text-[#A49B8E]">
            {locale === 'ar'
              ? 'تقنيات حديثة لسرعة الأداء وسلاسة الواجهة'
              : 'Modern Front-End Engineering Stack'}
          </p>
        </div>

        <div className="grid grid-cols-2 gap-6 sm:grid-cols-3 lg:grid-cols-6">
          {skills.map((skill, idx) => (
            <motion.div
              key={skill.id}
              initial={{ opacity: 0, y: 12 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, amount: 0.25 }}
              transition={{
                duration: 0.45,
                delay: idx * 0.05,
                ease: [0.22, 1, 0.36, 1],
              }}
              className="group flex flex-col items-center text-center"
            >
              <div className="mb-3 flex h-16 w-16 items-center justify-center rounded-full border border-[#D8BC8E]/45 bg-[#0A0A0B] transition-colors duration-200 group-hover:border-[#D8BC8E] group-hover:bg-[#191713]">
                <span className="font-mono text-sm font-semibold tracking-wider text-[#D8BC8E]">
                  {skill.code}
                </span>
              </div>
              <p className="text-sm font-semibold text-[#F5EFE4]">{skill.name}</p>
              <p className="mt-0.5 text-xs text-[#A49B8E]">
                {skill.category[locale]}
              </p>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}
