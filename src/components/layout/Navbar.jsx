import { useState, useEffect } from 'react'
import marcaUmadgov from '@/assets/images/logo/marca-u-chama.png'

const links = [
  { href: '#galeria', label: 'Galeria 2026' },
  { href: '#contato', label: 'Contato' },
]

export default function Navbar() {
  const [rolou, setRolou] = useState(false)

  useEffect(() => {
    const onScroll = () => setRolou(window.scrollY > 20)
    onScroll()
    window.addEventListener('scroll', onScroll, { passive: true })
    return () => window.removeEventListener('scroll', onScroll)
  }, [])

  return (
    <header
      className={`fixed inset-x-0 top-0 z-40 transition-colors duration-300 ${
        rolou ? 'bg-white border-b border-black/10' : 'bg-transparent'
      }`}
    >
      <nav className="max-w-6xl mx-auto flex h-16 sm:h-20 items-center justify-between px-5 sm:px-8" aria-label="Principal">
        <a href="#topo" className="rounded-md" aria-label="UMADGOV, voltar ao início">
          <img src={marcaUmadgov} alt="" width="444" height="918" className="h-10 sm:h-12 w-auto" />
        </a>

        <div className="flex items-center gap-1 sm:gap-2">
          {links.map(link => (
            <a
              key={link.href}
              href={link.href}
              className="rounded-md px-3 py-2 text-sm sm:text-base font-semibold text-black transition-colors hover:bg-black/5"
            >
              {link.label}
            </a>
          ))}
        </div>
      </nav>
    </header>
  )
}
