import { motion } from 'framer-motion';
import { User } from 'lucide-react';
import { Reveal } from '@/components/animations/Reveal';
import { SectionHeading } from '@/components/shared/SectionHeading';
import { aboutStatsData } from '@/data';

export function About() {
  return (
    <section id="about" className="w-full py-24 lg:py-32 bg-[#f7f0e3]">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="grid lg:grid-cols-5 gap-12 lg:gap-20">
          <div className="lg:col-span-3">
            <Reveal direction="left" duration={0.8} distance={60}>
              <SectionHeading
                number="01"
                eyebrow="A little about me"
                title="A Developer Who Loves Turning Ideas Into Reality."
              />
              <div className="mt-8 space-y-4 text-[#675750] text-lg leading-relaxed max-w-2xl">
                <p>
                  I&apos;m currently pursuing a{' '}
                  <strong className="text-[#082c31] font-semibold">
                    Higher Diploma in Software Engineering from Aptech
                  </strong>
                  , after completing my Intermediate education. I enjoy moving between
                  the logic of a system and the feeling of an interface.
                </p>
                <p>
                  My curiosity lives across software development, web development,
                  AI-powered applications and modern UI development. I care about
                  understanding the why, solving the hard parts, and building
                  practical software solutions that people can actually use.
                </p>
              </div>
              <div className="mt-8 flex items-start gap-4 p-6 bg-white/60 rounded-2xl border border-[#c9a45c]/20">
                <div className="w-12 h-12 rounded-full bg-[#082c31] flex items-center justify-center flex-shrink-0">
                  <User size={20} className="text-[#c9a45c]" />
                </div>
                <div>
                  <p className="font-medium text-[#082c31]">A thoughtful engineer in progress.</p>
                  <p className="text-[#8d796d] text-sm">Always learning. Always building.</p>
                </div>
              </div>
            </Reveal>
          </div>
          <div className="lg:col-span-2">
            <Reveal direction="right" delay={0.15} duration={0.8} distance={60}>
              <div className="grid gap-3">
                {aboutStatsData.map((item) => (
                  <motion.div
                    key={item.label}
                    className="bg-white p-6 rounded-2xl border border-[#082c31]/5 hover:border-[#c9a45c]/30 hover:shadow-lg transition-all duration-300"
                    whileHover={{ y: -4 }}
                  >
                    <div className="font-display text-2xl text-[#082c31]">{item.label}</div>
                    <div className="font-medium text-[#2b2421]">{item.desc}</div>
                    <div className="text-sm text-[#8d796d]">{item.sub}</div>
                  </motion.div>
                ))}
              </div>
            </Reveal>
          </div>
        </div>
      </div>
    </section>
  );
}