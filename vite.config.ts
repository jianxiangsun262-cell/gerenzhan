import react from '@vitejs/plugin-react'
import fs from 'node:fs'
import path from 'node:path'
import { defineConfig, loadEnv, type Plugin } from 'vite'

// Serve the SPA shell for known pages, but keep the HTTP status honest on unknown URLs.
// The client still renders the designed 404 page because it boots from the same shell.
const knownRoutes = /^\/work\/(tuimen|shockwave|antifraud|e-class|space-field)\/?$/

function honest404(): Plugin {
  return {
    name: 'honest-404',
    configurePreviewServer(server) {
      server.middlewares.use((req, res, next) => {
        const url = (req.url || '/').split('?')[0]
        const isPageRequest = req.method === 'GET' || req.method === 'HEAD'
        const isKnownPage = url === '/' || url === '/index.html' || knownRoutes.test(url)
        if (!isPageRequest || isKnownPage) {
          next()
          return
        }
        const distDir = path.resolve(server.config.root, server.config.build.outDir)
        const isFile = url.startsWith('/assets/') || Boolean(path.extname(url))
        if (isFile) {
          const assetPath = path.resolve(distDir, `.${decodeURIComponent(url)}`)
          if (!assetPath.startsWith(distDir) || !fs.existsSync(assetPath)) {
            res.statusCode = 404
            res.setHeader('Content-Type', 'text/plain; charset=utf-8')
            res.end('Not found')
            return
          }
          next()
          return
        }
        fs.readFile(path.resolve(distDir, 'index.html'), (error, html) => {
          if (error) {
            next()
            return
          }
          res.statusCode = 404
          res.setHeader('Content-Type', 'text/html; charset=utf-8')
          res.end(req.method === 'HEAD' ? undefined : html)
        })
      })
    },
  }
}

// https://vite.dev/config/
export default defineConfig(({ mode }) => {
  const env = loadEnv(mode, process.cwd(), '')
  const requestedBase = process.env.VITE_BASE_PATH || env.VITE_BASE_PATH || '/'
  const base = `/${requestedBase.replace(/^\/+|\/+$/g, '')}/`.replace(/^\/\/$/, '/')
  const siteOrigin =
    (process.env.VITE_SITE_URL || env.VITE_SITE_URL || '').replace(/\/$/, '') || ''

  return {
    base,
    plugins: [
      react(),
      {
        name: 'inject-base-tokens',
        transformIndexHtml(html) {
          return html
            .replaceAll('__BASE__', base)
            .replaceAll('__SITE_ORIGIN__', siteOrigin)
        },
      },
      honest404(),
    ],
  }
})
