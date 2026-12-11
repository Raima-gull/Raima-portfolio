import path from 'path'
import react from '@vitejs/plugin-react'
import { createCms } from 'v0-cms'
import cmsConfig from './v0-cms.config'
import { defineConfig, type Plugin } from 'vite'

const contentDirectory = path.resolve(process.cwd(), '.v0-cms')
const virtualModuleId = 'virtual:portfolio-content'
const resolvedVirtualModuleId = `\0${virtualModuleId}`
const cms = createCms({ config: cmsConfig, dir: contentDirectory })

function publishedEntries(entries) {
  return entries
    .filter(({ data }) => data.status !== 'draft')
    .map(({ slug, title, body, data }) => ({ slug, title, body, ...data }))
}

function portfolioContentPlugin(): Plugin {
  return {
    name: 'portfolio-content',
    resolveId(id) {
      return id === virtualModuleId ? resolvedVirtualModuleId : null
    },
    async load(id) {
      if (id !== resolvedVirtualModuleId) return null

      const [profiles, projects, skills, services, education, experience, approach] =
        await Promise.all([
          cms.getEntries('profile'),
          cms.getEntries('projects'),
          cms.getEntries('skills'),
          cms.getEntries('services'),
          cms.getEntries('education'),
          cms.getEntries('experience'),
          cms.getEntries('approach'),
        ])

      const content = {
        profile: profiles[0]?.data ?? {},
        projects: publishedEntries(projects),
        skills: publishedEntries(skills),
        services: publishedEntries(services),
        education: publishedEntries(education),
        experience: publishedEntries(experience),
        approach: publishedEntries(approach),
      }

      return `export default ${JSON.stringify(content)};`
    },
    configureServer(server) {
      server.watcher.add(contentDirectory)
      const reloadPortfolio = (changedPath: string) => {
        if (!changedPath.startsWith(contentDirectory)) return
        const module = server.moduleGraph.getModuleById(resolvedVirtualModuleId)
        if (module) server.moduleGraph.invalidateModule(module)
        server.ws.send({ type: 'full-reload' })
      }
      server.watcher.on('add', reloadPortfolio)
      server.watcher.on('change', reloadPortfolio)
      server.watcher.on('unlink', reloadPortfolio)
    },
  }
}

export default defineConfig({
  plugins: [react(), portfolioContentPlugin()],
  resolve: {
    alias: {
      '@': path.resolve(process.cwd(), 'src'),
    },
  },
  server: {
    host: '0.0.0.0',
    port: 5173,
  },
  build: {
    outDir: 'dist',
    emptyOutDir: true,
  },
})
