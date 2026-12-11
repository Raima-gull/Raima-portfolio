import { motion } from 'framer-motion';
import { GraduationCap, BookOpen } from 'lucide-react';
import { Reveal } from '@/components/animations/Reveal';
import { SectionHeading } from '@/components/shared/SectionHeading';
import { educationData } from '@/data';

export function Education() {
  return (
    <section id="education" className="w-full py-24 lg:py-32 bg-gradient-to-br from-[#f0e8d8] to-[#e9dbc9]">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <Reveal direction="up" duration={0.7}>
          <SectionHeading
            number="04"
            eyebrow="The foundation"
            title="Learning by making."
            center
          />
        </Reveal>
        <div className="grid md:grid-cols-2 gap-6 mt-12">
          {educationData.map((item, index) => (
            <Reveal
              key={item.title}
              direction={index === 0 ? 'left' : 'right'}
              delay={index * 0.15}
              duration={0.7}
              distance={50}
            >
              <motion.div
                className="bg-white/80 backdrop-blur-sm p-8 lg:p-10 rounded-2xl border border-[#c9a45c]/20 hover:shadow-xl transition-all duration-300"
                whileHover={{ y: -6 }}
              >
                <div className="flex items-center gap-3 mb-4">
                  <item.icon size={28} className="text-[#082c31]" />
                  <h3 className="font-display text-2xl text-[#2b2421]">{item.title}</h3>
                </div>
                <p className="text-[#082c31] font-medium">{item.subtitle}</p>
                <p className="text-[#8d796d] text-sm">{item.institution}</p>
                {item.items ? (
                  <ul className="mt-6 space-y-2">
                    {item.items.map((listItem) => (
                      <li key={listItem} className="flex items-center gap-2 text-[#675750] text-sm">
                        <span className="w-1.5 h-1.5 bg-[#c9a45c] rounded-full" />
                        {listItem}
                      </li>
                    ))}
                  </ul>
                ) : (
                  <div className="mt-8 p-4 bg-[#082c31]/5 rounded-xl">
                    <p className="font-code text-xs uppercase tracking-[0.15em] text-[#082c31]/60 text-center">
                      {item.quote}
                    </p>
                  </div>
                )}
              </motion.div>
            </Reveal>
          ))}
        </div>
      </div>
    </section>
  );
}