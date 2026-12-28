import { defineConfig, loadEnv } from 'vite'
import react from '@vitejs/plugin-react'
import tailwindcss from '@tailwindcss/vite'

export default defineConfig(({ mode }) => {
  const configuredSiteUrl = loadEnv(mode, '.', 'VITE_').VITE_SITE_URL?.trim()
  let canonicalUrl: string | undefined

  if (configuredSiteUrl) {
    const UrlConstructor = (globalThis as unknown as {
      URL: new (value: string) => {
        protocol: string
        username: string
        password: string
        search: string
        hash: string
        href: string
      }
    }).URL
    const url = new UrlConstructor(configuredSiteUrl)
    if (!['http:', 'https:'].includes(url.protocol) || url.username || url.password) {
      throw new Error('VITE_SITE_URL must be a public HTTP or HTTPS URL without credentials.')
    }
    url.search = ''
    url.hash = ''
    canonicalUrl = url.href
  }

  return {
    plugins: [
      react(),
      tailwindcss(),
      {
        name: 'optional-canonical-url',
        transformIndexHtml(html: string) {
          if (!canonicalUrl) return html
          return html.replace('</head>', `    <link rel="canonical" href="${canonicalUrl}" />\n    <meta property="og:url" content="${canonicalUrl}" />\n  </head>`)
        },
      },
    ],
  }
})
