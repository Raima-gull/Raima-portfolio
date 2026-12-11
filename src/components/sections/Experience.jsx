import { motion } from 'framer-motion';
import { Reveal } from '@/components/animations/Reveal';
import { SectionHeading } from '@/components/shared/SectionHeading';
import { experienceData, progressData } from '@/data';

export function Experience() {
  return (
    <section id="experience" className="w-full py-24 lg:py-32 bg-[#1a1a1a] relative overflow-hidden">
      <div className="absolute inset-0 bg-gradient-to-b from-[#2a2a2a] to-[#1a1a1a]" />
      
      <div className="relative max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <Reveal direction="up" duration={0.7}>
          <SectionHeading
            number="05"
            eyebrow="The journey"
            title="My Journey"
            light
            center
          />
          <p className="mt-4 text-[#8d8d8d] max-w-xl mx-auto text-center text-lg">
            Every project is a new reason to learn a little deeper and make
            something a little better.
          </p>
        </Reveal>
        
        <div className="grid lg:grid-cols-2 gap-12 mt-12">
          <div className="space-y-8">
            {experienceData.map((item, index) => {
              const Icon = item.icon;
              return (
                <Reveal
                  key={item.title}
                  delay={index * 0.15}
                  direction="right"
                  duration={0.6}
                  distance={40}
                >
                  <motion.div
                    className="flex items-start gap-4 p-6 bg-white/5 rounded-2xl border border-white/5 hover:border-[#c9a45c]/20 transition-all duration-300"
                    whileHover={{ x: 6 }}
                  >
                    <div className="w-12 h-12 rounded-full bg-[#c9a45c]/10 flex items-center justify-center flex-shrink-0">
                      <Icon size={20} className="text-[#c9a45c]" />
                    </div>
                    <div>
                      <span className="font-code text-xs text-[#c9a45c] tracking-wider">{item.year}</span>
                      <h3 className="text-white font-display text-xl mt-1">{item.title}</h3>
                      <p className="text-[#8d8d8d] text-sm">{item.desc}</p>
                    </div>
                  </motion.div>
                </Reveal>
              );
            })}
          </div>
          
          <Reveal direction="left" duration={0.7} distance={50}>
            <div className="bg-white/5 rounded-2xl p-8 border border-white/5">
              <h3 className="text-white font-display text-2xl mb-6 text-center">Progress</h3>
              <div className="space-y-6">
                {progressData.map((item, index) => (
                  <div key={item.label}>
                    <div className="flex justify-between text-sm text-[#8d8d8d] mb-2">
                      <span>{item.label}</span>
                      <span className="text-[#c9a45c]">{item.value}%</span>
                    </div>
                    <div className="h-2 bg-white/10 rounded-full overflow-hidden">
                      <motion.div
                        className="h-full bg-[#c9a45c] rounded-full"
                        initial={{ width: 0 }}
                        whileInView={{ width: `${item.value}%` }}
                        transition={{ duration: 1.5, delay: index * 0.3, ease: [0.22, 1, 0.36, 1] }}
                        viewport={{ once: true }}
                      />
                    </div>
                  </div>
                ))}
              </div>
              <div className="mt-8 p-4 bg-[#c9a45c]/5 rounded-xl border border-[#c9a45c]/10">
                <p className="text-[#8d8d8d] text-sm text-center">
                  "The beautiful thing about learning is that nobody can take it away from you."
                </p>
              </div>
            </div>
          </Reveal>
        </div>
      </div>
    </section>
  );
}