import {
  Award,
  BrainCircuit,
  Code2,
  Coffee,
  Database,
  GraduationCap,
  Home,
  Mail,
  PanelsTopLeft,
  Palette,
  Rocket,
  ServerCog,
  Smartphone,
  Target,
  Workflow,
} from 'lucide-react'
import content from 'virtual:portfolio-content'

export const profileData = content.profile
export const projectsData = content.projects
export const experienceData = content.experience
export const educationData = content.education
export const reasonsData = content.approach

export const navItems = [
  { label: 'Home', id: 'home', icon: Home },
  { label: 'About', id: 'about', icon: Target },
  { label: 'Skills', id: 'skills', icon: Code2 },
  { label: 'Projects', id: 'projects', icon: PanelsTopLeft },
  { label: 'Services', id: 'services', icon: Workflow },
  { label: 'Contact', id: 'contact', icon: Mail },
]

const serviceIcons = {
  Code2,
  Smartphone,
  ServerCog,
  Workflow,
  PanelsTopLeft,
}

export const servicesData = content.services.map((service) => ({
  ...service,
  icon: serviceIcons[service.icon] ?? Code2,
}))

const groupIcons = {
  Frontend: PanelsTopLeft,
  Backend: ServerCog,
  'Data & Cloud': Database,
  Mobile: Smartphone,
  'AI & ML': BrainCircuit,
}

export const skillsData = Array.from(new Set(content.skills.map(({ group }) => group))).map(
  (group) => ({
    title: group,
    icon: groupIcons[group] ?? Code2,
    items: content.skills.filter((skill) => skill.group === group),
  }),
)

export const journeyIcons = {
  GraduationCap,
  Award,
  Coffee,
}

export const approachIcons = [Target, Palette, Coffee, Rocket]
