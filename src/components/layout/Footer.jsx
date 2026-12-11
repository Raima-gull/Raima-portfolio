import { ArrowUpRight } from 'lucide-react'
import { navItems, profileData } from '@/data'
import { SocialLinks } from '@/components/shared/SocialLinks'

export function Footer() {
  return (
    <footer className="site-footer">
      <div className="container">
        <div className="footer-main">
          <a className="brand footer-brand" href="#home" aria-label={`${profileData.name}, back to top`}>
            <span className="brand-mark" aria-hidden="true">RG</span>
            <span className="brand-name">{profileData.name}<small>{profileData.role}</small></span>
          </a>
          <nav className="footer-nav" aria-label="Footer navigation">
            {navItems.map(({ label, id }) => <a key={id} href={`#${id}`}>{label}</a>)}
          </nav>
          <a className="back-to-top" href="#home">Back to top <ArrowUpRight aria-hidden="true" /></a>
        </div>
        <div className="footer-bottom"><span>© {new Date().getFullYear()} {profileData.name}. Made with intention.</span><SocialLinks footer /></div>
      </div>
    </footer>
  )
}
