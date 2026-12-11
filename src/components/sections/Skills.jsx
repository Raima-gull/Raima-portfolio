import { motion } from 'framer-motion'
import { Reveal } from '@/components/animations/Reveal'
import { SectionHeading } from '@/components/shared/SectionHeading'
import { skillsData } from '@/data'

export function Skills() {
  return (
    <section id="skills" className="section section-teal">
      <div className="container">
        <Reveal className="section-intro section-intro-centered">
          <SectionHeading eyebrow="The toolkit" title="Tools I reach for." tone="light" />
          <p className="section-description">A practical, growing toolkit for moving an idea from first sketch to finished experience.</p>
        </Reveal>

        <div className="skills-grid">
          {skillsData.map(({ title, icon: Icon, items }, index) => (
            <Reveal key={title} delay={index * 0.08}>
              <motion.article className="skill-card" whileHover={{ y: -5 }} transition={{ duration: 0.2 }}>
                <div className="skill-card-heading"><span className="skill-icon"><Icon aria-hidden="true" /></span><h3>{title}</h3></div>
                <ul className="skill-list">
                  {items.map(({ slug, title: skill }) => <li key={slug}>{skill}</li>)}
                </ul>
              </motion.article>
            </Reveal>
          ))}
        </div>
      </div>
    </section>
  )
}
