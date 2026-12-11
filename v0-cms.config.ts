import { z } from 'zod'
import {
  defineCollection,
  defineConfig,
  fields,
} from 'v0-cms/config'

const publicationStatus = z.enum(['draft', 'published']).default('published')
const order = z.number().int().nonnegative().default(0)

export default defineConfig({
  collections: {
    profile: defineCollection({
      label: 'Portfolio profile',
      body: false,
      titleField: 'name',
      schema: z.object({
        title: z.string().min(1),
        name: fields.text(),
        role: fields.text(),
        headline: fields.text(),
        intro: fields.textarea(),
        aboutTitle: fields.text(),
        aboutFirst: fields.textarea(),
        aboutSecond: fields.textarea(),
        aboutNote: fields.text(),
        contactTitle: fields.text(),
        contactDescription: fields.textarea(),
        email: fields.email().optional(),
        github: fields.url().optional(),
        linkedin: fields.url().optional(),
      }),
    }),
    projects: defineCollection({
      label: 'Projects',
      body: false,
      schema: z.object({
        title: z.string().min(1),
        category: fields.text(),
        summary: fields.textarea(),
        tech: z.array(z.string()).default([]),
        github: fields.url().optional(),
        demo: fields.url().optional(),
        visual: z.string(),
        order,
        status: publicationStatus,
      }),
      sortBy: 'order',
      sortOrder: 'asc',
    }),
    skills: defineCollection({
      label: 'Skills',
      body: false,
      schema: z.object({
        title: z.string().min(1),
        group: z.enum(['Frontend', 'Backend', 'Data & Cloud', 'Mobile', 'AI & ML']),
        order,
        status: publicationStatus,
      }),
      sortBy: 'order',
      sortOrder: 'asc',
    }),
    services: defineCollection({
      label: 'Services',
      body: false,
      schema: z.object({
        title: z.string().min(1),
        description: fields.textarea(),
        icon: z.enum(['Code2', 'Smartphone', 'ServerCog', 'Workflow', 'PanelsTopLeft']),
        order,
        status: publicationStatus,
      }),
      sortBy: 'order',
      sortOrder: 'asc',
    }),
    education: defineCollection({
      label: 'Education',
      body: false,
      schema: z.object({
        title: z.string().min(1),
        subtitle: fields.text(),
        institution: fields.text(),
        statusText: fields.text(),
        items: z.array(z.string()).default([]),
        quote: fields.text().optional(),
        order,
        status: publicationStatus,
      }),
      sortBy: 'order',
      sortOrder: 'asc',
    }),
    experience: defineCollection({
      label: 'Journey',
      body: false,
      schema: z.object({
        title: z.string().min(1),
        year: fields.text(),
        description: fields.textarea(),
        icon: z.enum(['GraduationCap', 'Award', 'Coffee']),
        order,
        status: publicationStatus,
      }),
      sortBy: 'order',
      sortOrder: 'asc',
    }),
    approach: defineCollection({
      label: 'Working approach',
      body: false,
      schema: z.object({
        title: z.string().min(1),
        description: fields.textarea(),
        order,
        status: publicationStatus,
      }),
      sortBy: 'order',
      sortOrder: 'asc',
    }),
  },
})
