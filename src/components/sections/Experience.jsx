import { motion } from 'framer-motion'
import { Reveal } from '@/components/animations/Reveal'
import { SectionHeading } from '@/components/shared/SectionHeading'
import { experienceData, journeyIcons } from '@/data'

export function Experience() {
  return (
    <section id="journey" className="section section-dark journey-section">
      <div className="container journey-layout">
        <Reveal className="journey-heading">
          <SectionHeading eyebrow="The journey" title="A path still unfolding." tone="light" />
          <p className="section-description">Small steps, real projects and a steady curiosity about what comes next.</p>
        </Reveal>
        <div className="journey-list">
          {experienceData.map((item, index) => {
            const Icon = journeyIcons[item.icon] ?? journeyIcons.Coffee
            return (
              <Reveal key={item.slug} delay={index * 0.08} direction="right">
                <motion.article className="journey-item" whileHover={{ x: 5 }} transition={{ duration: 0.2 }}>
                  <span className="journey-icon"><Icon aria-hidden="true" /></span>
                  <div><span className="eyebrow journey-year">{item.year}</span><h3>{item.title}</h3><p>{item.description}</p></div>
                </motion.article>
              </Reveal>
            )
          })}
        </div>
      </div>
    </section>
  )
}
