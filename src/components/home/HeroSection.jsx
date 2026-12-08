import { Instagram } from 'lucide-react'
import nomeUmadgov from '@/assets/images/logo/nome-umadgov-preto.png'
import { IG_USER } from '@/data/contact'

// Abertura: o nome UMADGOV e um "2027" só com contorno, com a chama do logo
// subindo por dentro dos números (a animação está em index.css, .numeral-2027).
// No computador o texto fica ao lado dos números, alinhado pela base.
export default function HeroSection() {
  return (
    <section id="topo" className="relative bg-white text-black min-h-[100svh] flex flex-col justify-center overflow-hidden pt-28 pb-16 sm:pt-32">
      <div className="max-w-6xl mx-auto w-full px-5 sm:px-8 lg:flex lg:items-end lg:gap-14">
        <h1 className="shrink-0">
          <span className="sr-only">UMADGOV 2027</span>
          <img
            src={nomeUmadgov}
            alt=""
            width="1200"
            height="416"
            className="h-12 sm:h-16 lg:h-20 w-auto"
          />
          <span
            aria-hidden="true"
            className="numeral-2027 mt-5 sm:mt-6 font-condensed font-black [font-stretch:62%] tracking-[-0.01em] text-[clamp(8.5rem,50vw,25rem)] lg:text-[min(29vw,25rem)]"
          >
            <span className="numeral-chama">2027</span>
            <span className="numeral-contorno">2027</span>
          </span>
        </h1>

        <div className="lg:pb-3">
          <p className="mt-8 lg:mt-0 max-w-[22ch] text-3xl sm:text-4xl font-bold leading-[1.15]">
            A próxima UMADGOV está sendo preparada.
          </p>
          <p className="mt-4 max-w-[46ch] text-lg text-neutral-600 leading-relaxed">
            Data e tema em breve. Enquanto isso, reveja como foi 2026.
          </p>

          <div className="mt-9 flex flex-wrap gap-3">
            <a
              href="#galeria"
              className="inline-flex items-center rounded-lg bg-black px-6 py-3.5 font-semibold text-white transition-colors hover:bg-neutral-800"
            >
              Ver fotos e vídeos de 2026
            </a>
            <a
              href={`https://instagram.com/${IG_USER}`}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center gap-2 rounded-lg border-2 border-black px-6 py-3 font-semibold text-black transition-colors hover:bg-black hover:text-white"
            >
              <Instagram size={18} aria-hidden="true" />
              Seguir @{IG_USER}
            </a>
          </div>
        </div>
      </div>
    </section>
  )
}
