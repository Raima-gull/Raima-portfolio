import { motion } from 'framer-motion';
import { ArrowRight, Quote } from 'lucide-react';
import { Reveal } from '@/components/animations/Reveal';
import { SectionHeading } from '@/components/shared/SectionHeading';
import { reasonsData, statsData } from '@/data';

export function WhyMe() {
  return (
    <section id="whyme" className="w-full py-24 lg:py-32 bg-[#f7f0e3] relative overflow-hidden">
      <div className="absolute inset-0 bg-gradient-to-br from-[#f7f0e3] to-[#e9dbc9]" />
      
      <div className="absolute inset-0 overflow-hidden">
        <div className="absolute -top-20 -right-20 w-96 h-96 bg-[#c9a45c]/5 rounded-full blur-3xl" />
        <div className="absolute -bottom-20 -left-20 w-96 h-96 bg-[#082c31]/5 rounded-full blur-3xl" />
      </div>

      <div className="relative max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <Reveal direction="up" duration={0.7}>
          <SectionHeading
            number="07"
            eyebrow="Why choose me"
            title="What Makes Me Different"
            center
          />
          <p className="mt-4 text-[#75645b] max-w-xl mx-auto text-center text-lg">
            Here's what sets me apart and why I'm the right choice for your next project.
          </p>
        </Reveal>

        <div className="mt-16 grid md:grid-cols-2 gap-10">
          {reasonsData.map((item, index) => {
            const Icon = item.icon;
            return (
              <Reveal
                key={item.title}
                delay={index * 0.1}
                direction={index % 2 === 0 ? 'left' : 'right'}
                duration={0.6}
                distance={40}
              >
                <motion.div
                  className="flex items-start gap-6 group"
                  whileHover={{ x: 8 }}
                  transition={{ duration: 0.3 }}
                >
                  <div className="flex-shrink-0">
                    <div 
                      className="w-14 h-14 rounded-2xl flex items-center justify-center shadow-lg transition-all duration-300 group-hover:scale-110 group-hover:shadow-xl"
                      style={{ 
                        background: index % 2 === 0 ? '#082c31' : '#c9a45c',
                      }}
                    >
                      <Icon size={24} className="text-white" />
                    </div>
                  </div>
                  <div>
                    <h3 className="font-display text-2xl text-[#2b2421]">{item.title}</h3>
                    <p className="text-[#675750] text-base leading-relaxed mt-1">{item.description}</p>
                    <div className="mt-2 flex items-center gap-2 text-sm font-medium text-[#082c31]">
                      <span className="w-8 h-0.5 bg-[#c9a45c]" />
                      <span className="opacity-0 group-hover:opacity-100 transition-opacity duration-300">Learn more</span>
                      <ArrowRight size={14} className="opacity-0 group-hover:opacity-100 transition-opacity duration-300" />
                    </div>
                  </div>
                </motion.div>
              </Reveal>
            );
          })}
        </div>

        <Reveal direction="up" duration={0.7} delay={0.3}>
          <div className="mt-20 pt-12 border-t border-[#082c31]/10">
            <div className="flex flex-wrap justify-center gap-12">
              {statsData.map((stat, index) => (
                <motion.div
                  key={stat.label}
                  className="text-center"
                  initial={{ opacity: 0, y: 20 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  transition={{ duration: 0.6, delay: index * 0.1 }}
                  viewport={{ once: true }}
                >
                  <div className="font-display text-4xl text-[#082c31]">{stat.value}</div>
                  <div className="font-code text-xs text-[#8d796d] uppercase tracking-wider">{stat.label}</div>
                </motion.div>
              ))}
            </div>
          </div>
        </Reveal>

        <Reveal direction="up" duration={0.7} delay={0.5}>
          <div className="mt-16 text-center max-w-3xl mx-auto">
            <Quote size={32} className="mx-auto text-[#c9a45c] opacity-50 mb-4" />
            <p className="font-display text-2xl text-[#2b2421] italic leading-relaxed">
              "I believe in building software that not only works but also delights. 
              Every project is an opportunity to create something meaningful."
            </p>
            <div className="mt-4 flex items-center justify-center gap-3">
              <div className="w-10 h-0.5 bg-[#c9a45c]" />
              <span className="font-code text-xs text-[#8d796d] uppercase tracking-wider">My Philosophy</span>
              <div className="w-10 h-0.5 bg-[#c9a45c]" />
            </div>
          </div>
        </Reveal>
      </div>
    </section>
  );
}