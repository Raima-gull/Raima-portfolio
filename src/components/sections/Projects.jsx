import { motion } from 'framer-motion'
import { ArrowUpRight, Github } from 'lucide-react'
import { Reveal } from '@/components/animations/Reveal'
import { SectionHeading } from '@/components/shared/SectionHeading'
import { projectsData } from '@/data'

function ProjectPreview({ project, index }) {
  return (
    <div className={`project-preview project-preview-${project.visual}`} aria-hidden="true">
      <div className="preview-window">
        <div className="preview-window-bar"><span><i /><i /><i /></span><span className="preview-window-label">{project.category}</span><span className="preview-window-menu">•••</span></div>
        <div className="preview-window-content">
          <span className="preview-index">PROJECT / {String(index + 1).padStart(2, '0')}</span>
          <div className="preview-monogram">{project.title.slice(0, 2)}</div>
          <strong>{project.title}</strong>
          <span className="preview-rule" />
          <span className="preview-line preview-line-long" /><span className="preview-line" />
          <div className="preview-pills"><i /><i /><i /></div>
        </div>
      </div>
      <span className="preview-caption">Selected work · {String(index + 1).padStart(2, '0')}</span>
    </div>
  )
}

export function Projects() {
  return (
    <section id="projects" className="section section-dark projects-section">
      <div className="container">
        <Reveal className="section-intro section-intro-projects">
          <div><SectionHeading eyebrow="Selected work" title="Made to be useful." tone="light" /></div>
          <p className="section-description">A collection of ideas explored through software, small details and thoughtful problem-solving.</p>
        </Reveal>

        <div className="projects-grid">
          {projectsData.map((project, index) => (
            <Reveal key={project.slug} delay={(index % 2) * 0.08}>
              <motion.article className="project-card" whileHover={{ y: -6 }} transition={{ duration: 0.25 }}>
                <ProjectPreview project={project} index={index} />
                <div className="project-content">
                  <div className="project-meta"><span className="eyebrow">{project.category}</span><span className="project-number">{String(index + 1).padStart(2, '0')}</span></div>
                  <h3>{project.title}</h3>
                  <p>{project.summary}</p>
                  {project.tech?.length > 0 && <ul className="project-tech">{project.tech.map((item) => <li key={item}>{item}</li>)}</ul>}
                  <div className="project-links">
                    {project.github && <a href={project.github} target="_blank" rel="noreferrer"><Github aria-hidden="true" /> Source <ArrowUpRight aria-hidden="true" /></a>}
                    {project.demo && <a href={project.demo} target="_blank" rel="noreferrer"><ArrowUpRight aria-hidden="true" /> Live demo</a>}
                    {!project.github && !project.demo && <span className="project-link-note">More details coming soon</span>}
                  </div>
                </div>
              </motion.article>
            </Reveal>
          ))}
        </div>
      </div>
    </section>
  )
}
