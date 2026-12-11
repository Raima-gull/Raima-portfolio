declare module 'virtual:portfolio-content' {
  type PublishedEntry<T> = T & { slug: string; title: string; body: string }

  const content: {
    profile: {
      name?: string
      role?: string
      headline?: string
      intro?: string
      aboutTitle?: string
      aboutFirst?: string
      aboutSecond?: string
      aboutNote?: string
      contactTitle?: string
      contactDescription?: string
      email?: string
      github?: string
      linkedin?: string
    }
    projects: PublishedEntry<{
      category: string
      summary: string
      tech: string[]
      github?: string
      demo?: string
      visual: string
      order: number
      status: 'draft' | 'published'
    }>[]
    skills: PublishedEntry<{
      group: string
      order: number
      status: 'draft' | 'published'
    }>[]
    services: PublishedEntry<{
      description: string
      icon: string
      order: number
      status: 'draft' | 'published'
    }>[]
    education: PublishedEntry<{
      subtitle: string
      institution: string
      statusText: string
      items: string[]
      quote?: string
      order: number
      status: 'draft' | 'published'
    }>[]
    experience: PublishedEntry<{
      year: string
      description: string
      icon: string
      order: number
      status: 'draft' | 'published'
    }>[]
    approach: PublishedEntry<{
      description: string
      order: number
      status: 'draft' | 'published'
    }>[]
  }

  export default content
}
