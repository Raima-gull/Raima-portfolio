import { Navbar } from '@/components/layout/Navbar'
import { Footer } from '@/components/layout/Footer'
import { Hero } from '@/components/sections/Hero'
import { About } from '@/components/sections/About'
import { Skills } from '@/components/sections/Skills'
import { Projects } from '@/components/sections/Projects'
import { Education } from '@/components/sections/Education'
import { Experience } from '@/components/sections/Experience'
import { Services } from '@/components/sections/Services'
import { WhyMe } from '@/components/sections/WhyMe'
import { Contact } from '@/components/sections/Contact'

export default function App() {
  return (
    <div className="portfolio-app font-sans">
      <Navbar />
      <main>
        <Hero />
        <About />
        <Skills />
        <Projects />
        <Education />
        <Experience />
        <Services />
        <WhyMe />
        <Contact />
      </main>
      <Footer />
    </div>
  )
}
