import { motion } from 'framer-motion'
import { ArrowUpRight } from 'lucide-react'
import { Reveal } from '@/components/animations/Reveal'
import { SectionHeading } from '@/components/shared/SectionHeading'
import { servicesData } from '@/data'

export function Services() {
  return (
    <section id="services" className="section section-teal services-section">
      <div className="container">
        <Reveal className="section-intro section-intro-centered">
          <SectionHeading eyebrow="What I can help with" title="From first thought to final detail." tone="light" />
          <p className="section-description">A focused set of services for building useful, responsive digital products.</p>
        </Reveal>
        <div className="services-grid">
          {servicesData.map(({ title, description, icon: Icon }, index) => (
            <Reveal key={title} delay={index * 0.07}>
              <motion.article className="service-card" whileHover={{ y: -6 }} transition={{ duration: 0.22 }}>
                <span className="service-index eyebrow">0{index + 1}</span>
                <span className="service-icon"><Icon aria-hidden="true" /></span>
                <h3>{title}</h3>
                <p>{description}</p>
                <a href="#contact" aria-label={`Discuss ${title}`}><ArrowUpRight aria-hidden="true" /></a>
              </motion.article>
            </Reveal>
          ))}
        </div>
      </div>
    </section>
  )
}
