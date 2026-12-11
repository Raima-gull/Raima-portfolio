import { motion } from 'framer-motion';
import { ArrowRight } from 'lucide-react';
import { Reveal } from '@/components/animations/Reveal';
import { SectionHeading } from '@/components/shared/SectionHeading';
import { servicesData } from '@/data';

export function Services() {
  return (
    <section id="services" className="w-full py-24 lg:py-32 bg-gradient-to-br from-[#f7f0e3] to-[#e9dbc9] relative overflow-hidden">
      <div className="absolute inset-0 opacity-[0.03]">
        <div className="absolute top-10 left-10 w-64 h-64 border border-[#082c31]/10 rounded-full" />
        <div className="absolute bottom-10 right-10 w-80 h-80 border border-[#082c31]/10 rounded-full" />
        <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-96 h-96 border border-[#c9a45c]/10 rounded-full" />
      </div>

      <div className="relative max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <Reveal direction="up" duration={0.7}>
          <SectionHeading
            number="06"
            eyebrow="What I offer"
            title="Services I Provide"
            center
          />
          <p className="mt-4 text-[#75645b] max-w-xl mx-auto text-center text-lg">
            From concept to deployment, I deliver complete digital solutions
            tailored to your needs.
          </p>
        </Reveal>

        <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-6 mt-12">
          {servicesData.map((service, index) => (
            <Reveal
              key={service.title}
              delay={index * 0.08}
              direction={index % 2 === 0 ? 'left' : 'right'}
              duration={0.6}
              distance={40}
            >
              <motion.div
                className="group bg-white p-6 rounded-2xl border border-[#082c31]/5 hover:border-[#c9a45c]/40 hover:shadow-xl transition-all duration-500 hover:-translate-y-2 relative overflow-hidden"
              >
                <div className="absolute -right-10 -top-10 w-32 h-32 bg-[#c9a45c]/5 rounded-full group-hover:scale-150 transition-transform duration-500" />
                
                <motion.div
                  className="w-14 h-14 rounded-xl bg-[#082c31] flex items-center justify-center mb-4 relative z-10 group-hover:bg-[#c9a45c] transition-colors duration-300"
                  whileHover={{ rotate: -10, scale: 1.1 }}
                  transition={{ duration: 0.3 }}
                >
                  <service.icon size={24} className="text-white group-hover:text-[#082c31] transition-colors duration-300" />
                </motion.div>
                
                <h3 className="font-display text-xl text-[#2b2421] relative z-10">{service.title}</h3>
                <p className="text-[#8d796d] text-sm mt-2 relative z-10">{service.description}</p>
                
                <div className="flex flex-wrap gap-2 mt-4 relative z-10">
                  {service.features.map((feature) => (
                    <span
                      key={feature}
                      className="px-3 py-1 bg-[#f7f0e3] rounded-full text-xs font-code text-[#75645b]"
                    >
                      {feature}
                    </span>
                  ))}
                </div>

                <motion.div
                  className="mt-4 flex items-center gap-2 text-sm font-medium text-[#082c31] opacity-0 group-hover:opacity-100 transition-opacity duration-300 relative z-10"
                  whileHover={{ x: 4 }}
                >
                  Learn More <ArrowRight size={14} />
                </motion.div>
              </motion.div>
            </Reveal>
          ))}
        </div>
      </div>
    </section>
  );
}