import { describe, it, expect } from 'vitest'
import { parseMediaLink, normalizeGallery } from '@/utils/mediaLinks'

describe('parseMediaLink: Instagram', () => {
  it('reconhece postagem com parâmetros de compartilhamento', () => {
    expect(parseMediaLink('https://www.instagram.com/p/C1a2B3c4D5e/?igsh=abc123')).toEqual({
      rede: 'instagram',
      permalink: 'https://www.instagram.com/p/C1a2B3c4D5e/',
    })
  })

  it('reconhece reels (reel e reels) e normaliza para /reel/', () => {
    expect(parseMediaLink('https://instagram.com/reel/Abc_123-xyz/').permalink)
      .toBe('https://www.instagram.com/reel/Abc_123-xyz/')
    expect(parseMediaLink('https://www.instagram.com/reels/Abc_123-xyz').permalink)
      .toBe('https://www.instagram.com/reel/Abc_123-xyz/')
  })

  it('trata IGTV antigo (/tv/) como postagem /p/', () => {
    expect(parseMediaLink('https://www.instagram.com/tv/ABC123xyz/').permalink)
      .toBe('https://www.instagram.com/p/ABC123xyz/')
  })

  it('aceita o link com o nome do perfil antes do /p/', () => {
    expect(parseMediaLink('https://www.instagram.com/umadgov/p/XYZ987/').permalink)
      .toBe('https://www.instagram.com/p/XYZ987/')
  })

  it('ignora o link do perfil, sem postagem', () => {
    expect(parseMediaLink('https://www.instagram.com/umadgov/')).toBeNull()
  })
})

describe('parseMediaLink: YouTube', () => {
  const id = 'dQw4w9WgXcQ'

  it('reconhece watch, youtu.be, embed e live', () => {
    for (const url of [
      `https://www.youtube.com/watch?v=${id}`,
      `https://youtube.com/watch?feature=share&v=${id}`,
      `https://youtu.be/${id}?si=xyz`,
      `https://www.youtube.com/embed/${id}`,
      `https://www.youtube.com/live/${id}?si=abc`,
      `https://m.youtube.com/watch?v=${id}`,
    ]) {
      expect(parseMediaLink(url)).toEqual({ rede: 'youtube', id, vertical: false })
    }
  })

  it('marca shorts como vertical', () => {
    expect(parseMediaLink(`https://youtube.com/shorts/${id}?si=1`)).toEqual({ rede: 'youtube', id, vertical: true })
  })

  it('ignora canal e links de outros sites', () => {
    expect(parseMediaLink('https://www.youtube.com/@umadgov')).toBeNull()
    expect(parseMediaLink('https://exemplo.com/video.mp4')).toBeNull()
    expect(parseMediaLink('')).toBeNull()
    expect(parseMediaLink(undefined)).toBeNull()
  })
})

describe('normalizeGallery', () => {
  it('aceita string ou { url, titulo }, mantém a ordem e descarta links inválidos', () => {
    const itens = normalizeGallery([
      'https://youtu.be/dQw4w9WgXcQ',
      { url: 'https://www.instagram.com/p/AAA111/', titulo: 'Culto de abertura' },
      'https://exemplo.com/nada',
    ])
    expect(itens).toHaveLength(2)
    expect(itens[0]).toMatchObject({ rede: 'youtube', id: 'dQw4w9WgXcQ' })
    expect(itens[1]).toMatchObject({ rede: 'instagram', titulo: 'Culto de abertura' })
    expect(new Set(itens.map(i => i.key)).size).toBe(2)
  })

  it('devolve lista vazia sem itens', () => {
    expect(normalizeGallery([])).toEqual([])
    expect(normalizeGallery(undefined)).toEqual([])
  })
})
