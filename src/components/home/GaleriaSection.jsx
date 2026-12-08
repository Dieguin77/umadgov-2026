import { useEffect, useState } from 'react'
import { Instagram, Play } from 'lucide-react'
import { GALERIA_2026 } from '@/data/galeria2026'
import { normalizeGallery } from '@/utils/mediaLinks'
import { IG_USER } from '@/data/contact'

const ITENS = normalizeGallery(GALERIA_2026)
const VIDEOS_LARGOS = ITENS.filter(i => i.rede === 'youtube' && !i.vertical)
const MOSAICO = ITENS.filter(i => !(i.rede === 'youtube' && !i.vertical))
const TEM_INSTAGRAM = ITENS.some(i => i.rede === 'instagram')

// Carrega o script oficial de incorporação do Instagram uma única vez; ele
// troca cada <blockquote class="instagram-media"> pela postagem.
function useInstagramEmbeds(enabled) {
  useEffect(() => {
    if (!enabled) return
    const processar = () => window.instgrm?.Embeds?.process()
    if (window.instgrm) {
      processar()
      return
    }
    let script = document.getElementById('instagram-embed-js')
    if (!script) {
      script = document.createElement('script')
      script.id = 'instagram-embed-js'
      script.async = true
      script.src = 'https://www.instagram.com/embed.js'
      document.body.appendChild(script)
    }
    script.addEventListener('load', processar)
    return () => script.removeEventListener('load', processar)
  }, [enabled])
}

// Mostra só a capa do vídeo; o player do YouTube carrega ao clicar, para a
// página não baixar vários players de uma vez.
function VideoYouTube({ id, vertical, title }) {
  const [tocando, setTocando] = useState(false)
  const nome = title || 'Vídeo da UMADGOV 2026'

  return (
    <div className={`relative overflow-hidden rounded-lg bg-neutral-900 ${vertical ? 'aspect-[9/16]' : 'aspect-video'}`}>
      {tocando ? (
        <iframe
          src={`https://www.youtube-nocookie.com/embed/${id}?autoplay=1&rel=0`}
          title={nome}
          allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture"
          allowFullScreen
          className="absolute inset-0 h-full w-full"
        />
      ) : (
        <button
          type="button"
          onClick={() => setTocando(true)}
          className="group absolute inset-0 h-full w-full"
          aria-label={`Assistir: ${nome}`}
        >
          <img
            src={`https://i.ytimg.com/vi/${id}/hqdefault.jpg`}
            alt=""
            loading="lazy"
            className="h-full w-full object-cover opacity-90 transition-opacity group-hover:opacity-100"
          />
          <span className="absolute inset-0 flex items-center justify-center">
            <span className="flex h-16 w-16 items-center justify-center rounded-full bg-chama text-black shadow-lg transition-transform group-hover:scale-105">
              <Play size={28} className="ml-1 fill-black" aria-hidden="true" />
            </span>
          </span>
          {title && (
            <span className="absolute inset-x-0 bottom-0 bg-gradient-to-t from-black/80 to-transparent p-4 pt-10 text-left font-semibold text-white">
              {title}
            </span>
          )}
        </button>
      )}
    </div>
  )
}

function PostInstagram({ permalink }) {
  return (
    <blockquote
      className="instagram-media m-0 w-full min-w-[280px] max-w-[540px] rounded-lg border-0 bg-white p-0"
      data-instgrm-permalink={`${permalink}?utm_source=ig_embed&utm_campaign=loading`}
      data-instgrm-version="14"
    >
      <a
        href={permalink}
        target="_blank"
        rel="noopener noreferrer"
        className="block p-6 text-center font-semibold text-black"
      >
        Ver esta publicação no Instagram
      </a>
    </blockquote>
  )
}

export default function GaleriaSection() {
  useInstagramEmbeds(TEM_INSTAGRAM)

  return (
    <section id="galeria" className="scroll-mt-16 sm:scroll-mt-20 bg-black text-white py-20 sm:py-28">
      <div className="max-w-6xl mx-auto px-5 sm:px-8">
        <h2 className="font-condensed font-black [font-stretch:62%] text-7xl sm:text-8xl lg:text-9xl leading-[0.85]">
          UMADGOV 2026
        </h2>
        <p className="mt-5 max-w-[46ch] text-lg text-neutral-300 leading-relaxed">
          Fotos e vídeos do que vivemos neste ano.
        </p>

        {ITENS.length === 0 ? (
          <div className="mt-12 max-w-xl rounded-lg border border-white/20 p-8">
            <p className="text-xl font-semibold">As fotos e os vídeos de 2026 vão aparecer aqui.</p>
            <p className="mt-2 text-neutral-400">Enquanto isso, veja tudo no Instagram da UMADGOV.</p>
            <a
              href={`https://instagram.com/${IG_USER}`}
              target="_blank"
              rel="noopener noreferrer"
              className="mt-6 inline-flex items-center gap-2 rounded-lg bg-white px-6 py-3.5 font-semibold text-black transition-colors hover:bg-neutral-200"
            >
              <Instagram size={18} aria-hidden="true" />
              Abrir o Instagram
            </a>
          </div>
        ) : (
          <>
            {VIDEOS_LARGOS.length > 0 && (
              <div className="mt-12 grid gap-6 md:grid-cols-2">
                {VIDEOS_LARGOS.map(v => (
                  <VideoYouTube key={v.key} id={v.id} vertical={false} title={v.titulo} />
                ))}
              </div>
            )}

            {/* O Instagram fixa a largura mínima do post em 326px: as colunas só
                se dividem quando cabem essa largura (2 a partir de md, 3 a
                partir de xl), e num celular estreito o post encolhe até a
                coluna em vez de vazar para o lado. */}
            {MOSAICO.length > 0 && (
              <div className="mt-6 columns-1 gap-6 md:columns-2 xl:columns-3 [&_iframe.instagram-media]:!min-w-[min(326px,100%)]">
                {MOSAICO.map(item => (
                  <div key={item.key} className="mb-6 break-inside-avoid">
                    {item.rede === 'instagram'
                      ? <PostInstagram permalink={item.permalink} />
                      : <VideoYouTube id={item.id} vertical title={item.titulo} />}
                  </div>
                ))}
              </div>
            )}

            <a
              href={`https://instagram.com/${IG_USER}`}
              target="_blank"
              rel="noopener noreferrer"
              className="mt-6 inline-flex items-center gap-2 font-semibold text-white underline decoration-chama decoration-2 underline-offset-4 hover:text-chama-claro"
            >
              <Instagram size={18} aria-hidden="true" />
              Mais no Instagram @{IG_USER}
            </a>
          </>
        )}
      </div>
    </section>
  )
}
