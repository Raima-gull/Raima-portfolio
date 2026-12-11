import { motion } from 'framer-motion'
import { BookOpenCheck, Quote } from 'lucide-react'
import { Reveal } from '@/components/animations/Reveal'
import { SectionHeading } from '@/components/shared/SectionHeading'
import { educationData } from '@/data'

export function Education() {
  return (
    <section id="education" className="section section-paper education-section">
      <div className="container">
        <Reveal className="section-intro section-intro-centered">
          <SectionHeading eyebrow="The foundation" title="Learning by making." />
        </Reveal>
        <div className="education-grid">
          {educationData.map((item, index) => (
            <Reveal key={item.slug} delay={index * 0.1}>
              <motion.article className="education-card" whileHover={{ y: -5 }} transition={{ duration: 0.22 }}>
                <div className="education-card-icon"><BookOpenCheck aria-hidden="true" /></div>
                <span className="eyebrow education-status">{item.statusText}</span>
                <h3>{item.title}</h3>
                <p className="education-subtitle">{item.subtitle}</p>
                <p className="education-institution">{item.institution}</p>
                {item.items?.length > 0 && <ul className="education-topics">{item.items.map((topic) => <li key={topic}>{topic}</li>)}</ul>}
                {item.quote && <p className="education-quote"><Quote aria-hidden="true" />{item.quote}</p>}
              </motion.article>
            </Reveal>
          ))}
        </div>
      </div>
    </section>
  )
}
