import { motion } from 'framer-motion'
import { ArrowUpRight, BookOpenCheck, Sparkles } from 'lucide-react'
import { Reveal } from '@/components/animations/Reveal'
import { SectionHeading } from '@/components/shared/SectionHeading'
import { educationData, profileData, projectsData, skillsData } from '@/data'

export function About() {
  const technologyCount = skillsData.reduce((total, group) => total + group.items.length, 0)
  const diploma = educationData.find((item) => item.title === 'Higher Diploma')

  return (
    <section id="about" className="section section-paper">
      <div className="container">
        <div className="about-layout">
          <Reveal className="about-copy">
            <SectionHeading eyebrow="A little about me" title={profileData.aboutTitle} />
            <div className="about-prose">
              <p>{profileData.aboutFirst}</p>
              <p>{profileData.aboutSecond}</p>
            </div>
            <div className="about-note">
              <Sparkles aria-hidden="true" />
              <span>{profileData.aboutNote}</span>
            </div>
            <a className="text-link" href="#journey">A little more about my journey <ArrowUpRight aria-hidden="true" /></a>
          </Reveal>

          <Reveal className="about-side" direction="right" delay={0.12}>
            <motion.article className="education-feature" whileHover={{ y: -5 }} transition={{ duration: 0.25 }}>
              <div className="education-feature-top"><BookOpenCheck aria-hidden="true" /><span className="eyebrow">Currently learning</span></div>
              <h3>{diploma?.title ?? 'Higher Diploma'}</h3>
              <p>{diploma?.subtitle ?? 'Software Engineering'}</p>
              <div className="education-feature-footer"><span>{diploma?.institution ?? 'Aptech'}</span><span>{diploma?.statusText ?? 'In progress'}</span></div>
            </motion.article>

            <div className="about-metrics">
              <motion.div whileHover={{ y: -4 }}><strong>{projectsData.length.toString().padStart(2, '0')}</strong><span>Projects shared</span></motion.div>
              <motion.div whileHover={{ y: -4 }}><strong>{technologyCount.toString().padStart(2, '0')}</strong><span>Technologies explored</span></motion.div>
            </div>
          </Reveal>
        </div>
      </div>
    </section>
  )
}
