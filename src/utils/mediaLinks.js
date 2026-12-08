// Reconhece os links colados em src/data/galeria2026.js.
// Aceita postagens e reels do Instagram e vídeos/shorts do YouTube, no formato
// que o app de cada rede copia (com ou sem www, com parâmetros como ?igsh=).
// Devolve null para qualquer outro link, que a galeria simplesmente ignora.

const INSTAGRAM = /^https?:\/\/(?:www\.)?(?:instagram\.com|instagr\.am)\/(?:[\w.]+\/)?(p|reel|reels|tv)\/([\w-]+)/i
const YOUTUBE_ID = '([\\w-]{11})'
const YOUTUBE = [
  new RegExp(`^https?://(?:www\\.|m\\.)?youtube\\.com/watch\\?(?:.*&)?v=${YOUTUBE_ID}`, 'i'),
  new RegExp(`^https?://youtu\\.be/${YOUTUBE_ID}`, 'i'),
  new RegExp(`^https?://(?:www\\.|m\\.)?youtube\\.com/(?:embed|live)/${YOUTUBE_ID}`, 'i'),
]
const YOUTUBE_SHORTS = new RegExp(`^https?://(?:www\\.|m\\.)?youtube\\.com/shorts/${YOUTUBE_ID}`, 'i')

export function parseMediaLink(url) {
  if (typeof url !== 'string') return null
  const link = url.trim()

  const ig = link.match(INSTAGRAM)
  if (ig) {
    // Só reels usam /reel/; postagem e IGTV antigo (/tv/) usam /p/.
    const tipo = ig[1].toLowerCase().startsWith('reel') ? 'reel' : 'p'
    return { rede: 'instagram', permalink: `https://www.instagram.com/${tipo}/${ig[2]}/` }
  }

  const short = link.match(YOUTUBE_SHORTS)
  if (short) return { rede: 'youtube', id: short[1], vertical: true }

  for (const re of YOUTUBE) {
    const m = link.match(re)
    if (m) return { rede: 'youtube', id: m[1], vertical: false }
  }

  return null
}

// Cada item da galeria pode ser só o link (string) ou { url, titulo }.
export function normalizeGallery(items) {
  return (items || [])
    .map((item, i) => {
      const url = typeof item === 'string' ? item : item?.url
      const titulo = typeof item === 'string' ? undefined : item?.titulo
      const media = parseMediaLink(url)
      return media ? { ...media, titulo, key: `${media.rede}-${media.id || media.permalink}-${i}` } : null
    })
    .filter(Boolean)
}
