import { categories, INSTAGRAM_URL, MAPS_URL, WEBSITE_URL, type CategoryId } from '../data'
import { Logo } from '../Logo'

export function Footer({ onPick }: { onPick: (id: CategoryId) => void }) {
  const link = 'underline-offset-4 decoration-1 hover:underline focus-visible:underline'
  return (
    <footer className="on-dark overflow-hidden bg-ink text-white">
      <div className="mx-auto max-w-[1920px] px-4 pt-16 md:px-6">
        <nav aria-label="Footer" className="grid grid-cols-2 gap-10 md:grid-cols-4">
          <div>
            <h2 className="text-sm font-semibold tracking-normal">Shop</h2>
            <ul className="mt-4 space-y-2 text-sm text-white/75">
              {categories.map((c) => (
                <li key={c.id}><a href={`?category=${c.id}#shop`} onClick={(e) => { e.preventDefault(); onPick(c.id) }} className={link}>{c.label}</a></li>
              ))}
            </ul>
          </div>
          <div>
            <h2 className="text-sm font-semibold tracking-normal">Visit</h2>
            <ul className="mt-4 space-y-2 text-sm text-white/75">
              <li>AR&nbsp;Mall, Surat</li>
              <li><a href={MAPS_URL} target="_blank" rel="noopener noreferrer" className={link}>Get directions<span className="sr-only"> (opens in a new tab)</span></a></li>
            </ul>
          </div>
          <div>
            <h2 className="text-sm font-semibold tracking-normal">Follow</h2>
            <ul className="mt-4 space-y-2 text-sm text-white/75">
              <li><a href={INSTAGRAM_URL} target="_blank" rel="noopener noreferrer" translate="no" className={link}>@lukara_closet<span className="sr-only"> on Instagram (opens in a new tab)</span></a></li>
              <li><a href={WEBSITE_URL} target="_blank" rel="noopener noreferrer" translate="no" className={link}>lukara.in<span className="sr-only"> (opens in a new tab)</span></a></li>
            </ul>
          </div>
          <p className="max-w-[22ch] text-sm text-white/75 md:justify-self-end">Luxe. Looks. Loving.</p>
        </nav>
        <Logo className="mt-16 h-auto w-full text-leaf" title="Lukara" />
        <p className="pb-6 pt-5 text-sm text-white/60">© 2026 Lukara Closet. All rights reserved.</p>
      </div>
    </footer>
  )
}
