import { Instagram, MessageCircle, MapPin, ExternalLink } from 'lucide-react'
import nomeUmadgov from '@/assets/images/logo/nome-umadgov-branco.png'
import { formatPhone } from '@/utils/formatters'
import { WA_NUMBER, IG_USER, WA_MENSAGEM } from '@/data/contact'

const MAPA = 'https://maps.google.com/?q=Rua+Afonso+Pena+3384+Governador+Valadares+MG'

export default function Footer() {
  const ano = new Date().getFullYear()

  return (
    <footer id="contato" className="scroll-mt-16 sm:scroll-mt-20 bg-black text-white border-t border-white/15">
      <div className="max-w-6xl mx-auto grid gap-12 px-5 py-16 sm:px-8 md:grid-cols-[1.3fr_1fr_1fr]">
        <div>
          <img src={nomeUmadgov} alt="UMADGOV" width="1200" height="416" className="h-12 sm:h-14 w-auto" />
          <p className="mt-5 max-w-[34ch] text-neutral-400 leading-relaxed">
            Quer saber da UMADGOV 2027 primeiro? Siga o Instagram e fale com a gente pelo WhatsApp.
          </p>
        </div>

        <div>
          <h2 className="text-lg font-bold">Fale com a gente</h2>
          <ul className="mt-4 space-y-3 text-neutral-300">
            <li>
              <a
                href={`https://instagram.com/${IG_USER}`}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-2 rounded-md hover:text-chama-claro"
              >
                <Instagram size={18} className="text-chama" aria-hidden="true" />
                @{IG_USER}
              </a>
            </li>
            <li>
              <a
                href={`https://wa.me/${WA_NUMBER}?text=${encodeURIComponent(WA_MENSAGEM)}`}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-2 rounded-md hover:text-chama-claro"
              >
                <MessageCircle size={18} className="text-chama" aria-hidden="true" />
                WhatsApp {formatPhone(WA_NUMBER.replace(/^55/, ''))}
              </a>
            </li>
          </ul>
        </div>

        <div>
          <h2 className="text-lg font-bold">Onde estamos</h2>
          <address className="mt-4 not-italic text-neutral-300 leading-relaxed">
            Igreja Evangélica Assembleia de Deus
            <br />
            Rua Afonso Pena, 3384, Centro
            <br />
            Governador Valadares/MG
          </address>
          <a
            href={MAPA}
            target="_blank"
            rel="noopener noreferrer"
            className="mt-3 inline-flex items-center gap-2 rounded-md font-semibold text-white underline decoration-chama decoration-2 underline-offset-4 hover:text-chama-claro"
          >
            <MapPin size={16} aria-hidden="true" />
            Ver no mapa
          </a>
        </div>
      </div>

      <div className="border-t border-white/10">
        <div className="max-w-6xl mx-auto flex flex-col gap-2 px-5 py-6 text-sm text-neutral-500 sm:flex-row sm:flex-wrap sm:items-center sm:justify-between sm:px-8">
          <p>© {ano} UMADGOV. Todos os direitos reservados.</p>
          <p>Desenvolvido para a Glória de Deus!</p>
          <a
            href="https://diegodev.dev.br"
            target="_blank"
            rel="noopener noreferrer"
            className="inline-flex items-center gap-1 rounded-md hover:text-neutral-300"
          >
            Desenvolvido por Diego Batista Dev. Web
            <ExternalLink size={12} aria-hidden="true" />
          </a>
        </div>
      </div>
    </footer>
  )
}
