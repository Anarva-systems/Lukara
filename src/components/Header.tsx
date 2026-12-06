import { useEffect, useState } from 'react'
import { Logo, LogoMark } from '../Logo'
import { useBag } from '../bagContext'

const nav = [
  { label: 'Shop', href: '#shop' },
  { label: 'Categories', href: '#categories' },
  { label: 'Store', href: '#store' },
  { label: 'Instagram', href: '#instagram' },
]

const ticker = ['Now open at AR\u00A0Mall, Surat', 'Luxe. Looks. Loving.', 'Message us on Instagram for sizes and availability']

export function AnnouncementBar() {
  const group = (hidden: boolean) => (
    <div className="flex shrink-0 items-center" aria-hidden={hidden || undefined}>
      {ticker.map((t) => (
        <span key={t} className="flex items-center">
          <span className="px-6">{t}</span>
          <LogoMark className="h-5 w-auto text-leaf" />
        </span>
      ))}
    </div>
  )
  return (
    <div className="on-dark h-9 overflow-hidden bg-ink text-[0.8125rem] font-medium leading-9 text-white" role="region" aria-label="Announcements">
      <div className="marquee">
        {group(false)}
        {group(true)}
      </div>
    </div>
  )
}

export function Header() {
  const { ids, setOpen } = useBag()
  const [menu, setMenu] = useState(false)
  const [overHero, setOverHero] = useState(true)
  const count = ids.length

  // The header is transparent while the hero sits under it, then turns solid.
  useEffect(() => {
    const hero = document.getElementById('hero')
    if (!hero) return
    const io = new IntersectionObserver(([e]) => setOverHero(e.isIntersecting), { rootMargin: '-72px 0px 0px 0px' })
    io.observe(hero)
    return () => io.disconnect()
  }, [])

  useEffect(() => {
    if (!menu) return
    const onKey = (e: KeyboardEvent) => e.key === 'Escape' && setMenu(false)
    window.addEventListener('keydown', onKey)
    return () => window.removeEventListener('keydown', onKey)
  }, [menu])

  const clear = overHero && !menu
  const link = 'text-sm font-semibold underline-offset-8 decoration-2 hover:underline focus-visible:underline'

  return (
    <header className={`sticky top-0 z-40 -mb-[4.5rem] transition-colors duration-300 ${clear ? 'on-dark bg-transparent text-white' : 'border-b border-ink/10 bg-white text-ink'}`}>
      <div className="mx-auto grid h-[4.5rem] max-w-[1920px] grid-cols-[1fr_auto_1fr] items-center gap-4 px-4 md:px-6">
        <nav aria-label="Primary" className="hidden items-center gap-7 lg:flex">
          {nav.map((n) => (
            <a key={n.href} href={n.href} className={link}>{n.label}</a>
          ))}
        </nav>
        <button type="button" className={`${link} justify-self-start lg:hidden`} aria-expanded={menu} aria-controls="mobile-menu" onClick={() => setMenu((m) => !m)}>
          {menu ? 'Close' : 'Menu'}
        </button>

        <a href="#top" aria-label="Lukara, back to top" className="justify-self-center">
          <Logo className={`h-9 w-auto transition-colors duration-300 md:h-10 ${clear ? 'text-white' : 'text-leaf'}`} />
        </a>

        <div className="flex justify-end">
          <button type="button" onClick={() => setOpen(true)} className={link}>
            Bag <span className="tabular-nums">({count})</span>
            <span className="sr-only">: open bag</span>
          </button>
        </div>
      </div>

      {menu && (
        <nav id="mobile-menu" aria-label="Mobile" className="border-t border-ink/10 bg-white px-4 pb-6 pt-2 text-ink lg:hidden">
          <ul>
            {nav.map((n) => (
              <li key={n.href} className="border-b border-ink/10">
                <a href={n.href} onClick={() => setMenu(false)} className="block py-4 text-3xl font-semibold tracking-tight">{n.label}</a>
              </li>
            ))}
          </ul>
        </nav>
      )}
    </header>
  )
}
