import { useRef } from 'react'
import { instagramPosts, INSTAGRAM_URL } from '../data'
import { Img } from '../ui'
import { btnSecondary } from '../styles'

export function Instagram() {
  const rail = useRef<HTMLUListElement>(null)
  const step = (dir: 1 | -1) => rail.current?.scrollBy({ left: dir * rail.current.clientWidth * 0.8, behavior: 'smooth' })
  const arrow = 'grid size-11 place-items-center border border-ink/25 text-ink transition-colors duration-200 hover:bg-ink hover:text-white focus-visible:bg-ink focus-visible:text-white'

  return (
    <section id="instagram" aria-labelledby="ig-title" className="bg-white py-20 md:py-28">
      <div className="flex flex-col gap-6 px-4 md:flex-row md:items-end md:justify-between md:px-6">
        <h2 id="ig-title" className="text-5xl md:text-7xl"><span translate="no">@lukara_closet</span></h2>
        <div className="flex items-center gap-3">
          <a href={INSTAGRAM_URL} target="_blank" rel="noopener noreferrer" className={btnSecondary}>Follow on Instagram<span className="sr-only"> (opens in a new tab)</span></a>
          <button type="button" onClick={() => step(-1)} className={arrow} aria-label="Previous posts"><svg viewBox="0 0 20 20" width="18" height="18" fill="none" stroke="currentColor" strokeWidth="1.6" aria-hidden="true"><path d="M12.5 4 6.5 10l6 6" /></svg></button>
          <button type="button" onClick={() => step(1)} className={arrow} aria-label="Next posts"><svg viewBox="0 0 20 20" width="18" height="18" fill="none" stroke="currentColor" strokeWidth="1.6" aria-hidden="true"><path d="m7.5 4 6 6-6 6" /></svg></button>
        </div>
      </div>
      <ul ref={rail} tabIndex={0} aria-label="Posts from the Lukara Instagram account" className="no-scrollbar mt-10 flex snap-x gap-2.5 overflow-x-auto scroll-px-4 px-4 md:scroll-px-6 md:px-6">
        {instagramPosts.map((p) => (
          <li key={p.image} className="shrink-0 snap-start">
            <Img name={p.image} alt={p.alt} sizes="(min-width: 768px) 420px, 70vw" className="h-[min(30rem,62svh)] w-auto" />
          </li>
        ))}
      </ul>
    </section>
  )
}
