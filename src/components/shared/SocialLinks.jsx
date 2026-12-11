import { Github, Linkedin, Mail } from 'lucide-react'
import { profileData } from '@/data'

export function SocialLinks({ footer = false }) {
  const links = [
    profileData.github && { label: 'GitHub', href: profileData.github, Icon: Github, external: true },
    profileData.linkedin && { label: 'LinkedIn', href: profileData.linkedin, Icon: Linkedin, external: true },
    profileData.email && { label: 'Email', href: `mailto:${profileData.email}`, Icon: Mail, external: false },
  ].filter(Boolean)

  return (
    <div className={`social-links${footer ? ' social-links-footer' : ''}`}>
      {links.map(({ label, href, Icon, external }) => (
        <a key={label} href={href} aria-label={label} target={external ? '_blank' : undefined} rel={external ? 'noreferrer' : undefined}>
          <Icon aria-hidden="true" />
        </a>
      ))}
    </div>
  )
}
