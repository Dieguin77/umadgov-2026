import { useEffect } from 'react'
import HeroSection from '@/components/home/HeroSection'
import GaleriaSection from '@/components/home/GaleriaSection'

const INTERACOES = ['wheel', 'touchstart', 'keydown', 'mousedown']

// Link direto para uma seção (ex.: umadgov.com.br/#contato): o navegador
// tenta rolar antes de a página montar, e depois os posts do Instagram
// crescem e empurram o destino para baixo. Por isso a rolagem é refeita a
// cada mudança de altura da página, até a pessoa mexer na tela ou por 15 s.
// A rolagem é instantânea: com a suave do CSS, cada post que carrega
// recomeçaria a animação e a página ficaria se arrastando até o destino.
function useScrollToHash() {
  useEffect(() => {
    const id = window.location.hash.slice(1)
    const alvo = id && document.getElementById(id)
    if (!alvo) return

    const rolar = () => alvo.scrollIntoView({ behavior: 'instant' })
    rolar()

    const observer = new ResizeObserver(rolar)
    observer.observe(document.body)
    const parar = () => {
      observer.disconnect()
      clearTimeout(timer)
      INTERACOES.forEach(evento => window.removeEventListener(evento, parar))
    }
    const timer = setTimeout(parar, 15000)
    INTERACOES.forEach(evento => window.addEventListener(evento, parar, { passive: true }))

    return parar
  }, [])
}

export default function HomePage() {
  useScrollToHash()

  return (
    <>
      <HeroSection />
      <GaleriaSection />
    </>
  )
}
