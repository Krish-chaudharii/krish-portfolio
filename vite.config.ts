import { defineConfig, loadEnv } from 'vite'
import react from '@vitejs/plugin-react'
import tailwindcss from '@tailwindcss/vite'

const SOCIAL_IMAGE_PATH = 'images/krish-profile.jpeg'

function replaceAttribute(html: string, pattern: RegExp, value: string) {
  return html.replace(pattern, (_, prefix: string, suffix: string) => `${prefix}${value}${suffix}`)
}

export default defineConfig(({ mode }) => {
  const configuredSiteUrl = loadEnv(mode, '.', 'VITE_').VITE_SITE_URL?.trim()
  let siteUrl: string | undefined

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
    siteUrl = url.href
  }

  return {
    plugins: [
      react(),
      tailwindcss(),
      {
        name: 'site-url-metadata',
        transformIndexHtml(html: string) {
          if (!siteUrl) return html
          const socialImageUrl = `${siteUrl.endsWith('/') ? siteUrl : `${siteUrl}/`}${SOCIAL_IMAGE_PATH}`
          return replaceAttribute(
            replaceAttribute(
              replaceAttribute(
                replaceAttribute(html, /(<link rel="canonical" href=")[^"]*(")/, siteUrl),
                /(<meta property="og:url" content=")[^"]*(")/,
                siteUrl,
              ),
              /(<meta property="og:image" content=")[^"]*(")/,
              socialImageUrl,
            ),
            /(<meta name="twitter:image" content=")[^"]*(")/,
            socialImageUrl,
          )
        },
      },
    ],
  }
})
