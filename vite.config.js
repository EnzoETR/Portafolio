import react from '@vitejs/plugin-react'
import { createServer, defineConfig } from 'vite'

// Renderizar antes de que Vite resuelva las rutas de imágenes y hojas de estilo.
function prerender() {
  let buildServer
  return {
    name: 'portfolio-html',
    transformIndexHtml: {
      order: 'pre',
      async handler(html, context) {
        const server = context.server ?? await (buildServer ??= createServer({
          configFile: false,
          cacheDir: 'node_modules/.vite-prerender',
          plugins: [react()],
          appType: 'custom',
          server: { middlewareMode: true, hmr: false, watch: null },
          optimizeDeps: { noDiscovery: true },
        }))
        const { renderPage } = await server.ssrLoadModule('/src/entry-server.jsx')
        const { head, body } = renderPage(context.path.endsWith('/cv.html'))
        return html
          .replace('<!-- profile-head -->', () => head)
          .replace('<div id="root"></div>', () => '<div id="root">' + body + '</div>')
      },
    },
    async closeBundle() {
      if (buildServer) await (await buildServer).close()
    },
  }
}

export default defineConfig({
  plugins: [react(), prerender()],
  build: { rolldownOptions: { input: ['index.html', 'cv.html'] } },
})
