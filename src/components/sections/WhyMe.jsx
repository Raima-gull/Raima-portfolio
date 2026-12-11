import { motion } from 'framer-motion'
import { ArrowUpRight, HeartHandshake, Lightbulb, Rocket, Target, UserRound } from 'lucide-react'
import { Reveal } from '@/components/animations/Reveal'
import { SectionHeading } from '@/components/shared/SectionHeading'
import { reasonsData } from '@/data'

const approachIcons = [Target, Lightbulb, HeartHandshake, Rocket, UserRound, Target]

export function WhyMe() {
  return (
    <section className="section section-paper approach-section">
      <div className="container">
        <Reveal className="section-intro section-intro-centered">
          <SectionHeading eyebrow="How I work" title="Good work starts with care." />
          <p className="section-description">The principles I bring to each idea, each team and each line of code.</p>
        </Reveal>
        <div className="approach-grid">
          {reasonsData.map((item, index) => {
            const Icon = approachIcons[index % approachIcons.length]
            return (
              <Reveal key={item.slug} delay={index * 0.06}>
                <motion.article className="approach-card" whileHover={{ y: -4 }} transition={{ duration: 0.2 }}>
                  <Icon aria-hidden="true" /><span className="eyebrow">0{index + 1}</span><h3>{item.title}</h3><p>{item.description}</p>
                </motion.article>
              </Reveal>
            )
          })}
        </div>
        <a className="text-link approach-link" href="#contact">Let&apos;s build with purpose <ArrowUpRight aria-hidden="true" /></a>
      </div>
    </section>
  )
}
