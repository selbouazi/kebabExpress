import { carta } from './src/data/menuData.js'
import { horario, local } from './src/data/restaurantData.js'

/* Dirección de la web. Si se compra un dominio propio, cambiarla solo aquí. */
export const SITIO = 'https://kebab-express-4va9.vercel.app'

const semana = ['Sunday', 'Monday', 'Tuesday', 'Wednesday', 'Thursday', 'Friday', 'Saturday']

const ficha = {
  '@context': 'https://schema.org',
  '@type': 'Restaurant',
  name: local.nombre,
  url: `${SITIO}/`,
  image: `${SITIO}/og-image.jpg`,
  telephone: local.telefonoEnlace,
  servesCuisine: ['Kebab', 'Pizza', 'Hamburguesas'],
  priceRange: '€',
  address: {
    '@type': 'PostalAddress',
    streetAddress: local.calle,
    addressLocality: 'Santa Oliva',
    addressRegion: 'Tarragona',
    addressCountry: 'ES',
  },
  geo: { '@type': 'GeoCoordinates', latitude: local.coordenadas.lat, longitude: local.coordenadas.lng },
  hasMap: local.googleMaps,
  openingHoursSpecification: horario.flatMap((h, d) =>
    h ? [{ '@type': 'OpeningHoursSpecification', dayOfWeek: semana[d], opens: h.abre, closes: h.cierra }] : []
  ),
  hasMenu: {
    '@type': 'Menu',
    hasMenuSection: carta.map((c) => ({
      '@type': 'MenuSection',
      name: c.nombre,
      hasMenuItem: c.platos.map((p) => ({
        '@type': 'MenuItem',
        name: p.nombre,
        ...(p.desc && { description: p.desc }),
        offers: { '@type': 'Offer', price: p.precio.toFixed(2), priceCurrency: 'EUR' },
      })),
    })),
  },
}

const paginas = ['/', '/aviso-legal', '/privacidad', '/cookies', '/terminos']

/** Rellena al compilar lo que leen Google y WhatsApp, a partir de los mismos datos que la web. */
export default function seo() {
  return {
    name: 'seo',
    transformIndexHtml: {
      order: 'post',
      handler(html, { bundle }) {
        const meta = (k, v, a = 'property') => ({ tag: 'meta', attrs: { [a]: k, content: v }, injectTo: 'head' })
        const titulo = html.match(/<title>(.*?)<\/title>/)[1]
        const desc = html.match(/name="description" content="(.*?)"/)[1]
        const letras = Object.keys(bundle ?? {}).filter((f) => /(bevan|barlow-latin-500).*woff2$/.test(f))
        return [
          ...letras.map((f) => ({
            tag: 'link',
            attrs: { rel: 'preload', as: 'font', type: 'font/woff2', href: `/${f}`, crossorigin: true },
            injectTo: 'head-prepend',
          })),
          meta('og:type', 'website'),
          meta('og:locale', 'es_ES'),
          meta('og:site_name', local.nombre),
          meta('og:title', titulo),
          meta('og:description', desc),
          meta('og:image', `${SITIO}/og-image.jpg`),
          meta('og:image:width', '1200'),
          meta('og:image:height', '630'),
          meta('og:image:alt', `Kebab de ${local.nombre}, en Santa Oliva`),
          meta('twitter:card', 'summary_large_image', 'name'),
          { tag: 'script', attrs: { type: 'application/ld+json' }, children: JSON.stringify(ficha), injectTo: 'head' },
        ]
      },
    },
    generateBundle() {
      const poner = (fileName, source) => this.emitFile({ type: 'asset', fileName, source })
      poner('robots.txt', `User-agent: *\nAllow: /\n\nSitemap: ${SITIO}/sitemap.xml\n`)
      poner(
        'sitemap.xml',
        `<?xml version="1.0" encoding="UTF-8"?>\n<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9">\n${paginas
          .map((p) => `  <url><loc>${SITIO}${p}</loc></url>`)
          .join('\n')}\n</urlset>\n`
      )
    },
  }
}
