import { motion, useReducedMotion } from 'framer-motion'
import {
  SiDart,
  SiExpress,
  SiFirebase,
  SiFlutter,
  SiJavascript,
  SiMongodb,
  SiNodedotjs,
  SiReact,
} from 'react-icons/si'
import { ArrowDownRight, ArrowUpRight } from 'lucide-react'
import { profileData, projectsData, skillsData } from '@/data'
import { SocialLinks } from '@/components/shared/SocialLinks'

const techOrbit = [
  { label: 'React', Icon: SiReact },
  { label: 'Node.js', Icon: SiNodedotjs },
  { label: 'Express', Icon: SiExpress },
  { label: 'MongoDB', Icon: SiMongodb },
  { label: 'Flutter', Icon: SiFlutter },
  { label: 'Dart', Icon: SiDart },
  { label: 'Firebase', Icon: SiFirebase },
  { label: 'JavaScript', Icon: SiJavascript },
]

export function Hero() {
  const reduceMotion = useReducedMotion()
  const technologyCount = skillsData.reduce((total, group) => total + group.items.length, 0)

  return (
    <section id="home" className="hero section-dark">
      <div className="hero-grid-lines" aria-hidden="true" />
      <div className="container hero-layout">
        <motion.div
          className="hero-copy"
          initial={reduceMotion ? false : { opacity: 0, y: 24 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.7, ease: [0.22, 1, 0.36, 1] }}
        >
          <p className="eyebrow hero-eyebrow"><span className="availability-dot" /> Available for opportunities</p>
          <p className="hero-name">Hi, I&apos;m <span>{profileData.name}</span></p>
          <h1 className="hero-title font-serif text-balance">Thoughtful software,<br />made with <em>care.</em></h1>
          <p className="hero-role">{profileData.role}</p>
          <p className="hero-intro">{profileData.intro}</p>

          <div className="hero-actions">
            <a className="button button-primary" href="#projects">View my work <ArrowUpRight aria-hidden="true" /></a>
            <a className="button button-secondary" href="#contact">Contact me <ArrowDownRight aria-hidden="true" /></a>
          </div>

          <div className="hero-social-row">
            <span className="eyebrow">Find me here</span>
            <SocialLinks />
          </div>

          <div className="hero-facts" aria-label="Portfolio highlights">
            <div><strong>{projectsData.length}</strong><span>Projects</span></div>
            <span className="hero-fact-divider" aria-hidden="true" />
            <div><strong>{technologyCount}</strong><span>Technologies</span></div>
          </div>
        </motion.div>

        <motion.div
          className="hero-art"
          initial={reduceMotion ? false : { opacity: 0, scale: 0.96, y: 18 }}
          animate={{ opacity: 1, scale: 1, y: 0 }}
          transition={{ duration: 0.8, delay: reduceMotion ? 0 : 0.15, ease: [0.22, 1, 0.36, 1] }}
        >
          <div className="hero-art-frame">
            <motion.img
              className="hero-art-image"
              src="/developer-duo.png"
              alt="Two stylized developer characters collaborating at a laptop"
              animate={reduceMotion ? undefined : { y: [0, -6, 0] }}
              transition={{ duration: 6, repeat: Infinity, ease: 'easeInOut' }}
            />
            <div className="hero-art-caption">
              <span className="art-caption-mark" aria-hidden="true">RG</span>
              <span><strong>Ideas, in good company.</strong><small>Curiosity looks good on everyone.</small></span>
            </div>
          </div>

          <ul className="technology-orbit" aria-label="Technologies I work with">
            {techOrbit.map(({ label, Icon }, index) => (
              <motion.li
                className={`technology-float technology-float-${index + 1}`}
                key={label}
                animate={reduceMotion ? undefined : { y: [0, index % 2 ? 8 : -8, 0] }}
                transition={{ duration: 4 + index % 3, delay: index * 0.15, repeat: Infinity, ease: 'easeInOut' }}
              >
                <Icon aria-hidden="true" />
                <span>{label}</span>
              </motion.li>
            ))}
          </ul>
          <span className="hero-index eyebrow">Portfolio · 2026</span>
        </motion.div>
      </div>
    </section>
  )
}
