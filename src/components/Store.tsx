import { INSTAGRAM_URL, MAPS_URL, WEBSITE_URL } from '../data'
import { btnGreen, btnOnDark } from '../styles'

const promises = [
  { label: 'Trendy outfits', icon: <path d="M12 7.2a2.1 2.1 0 1 1 2.1 2.1c-1.1.4-2.1 1.1-2.1 2.4v.6M12 12.3 3.6 17.5a1 1 0 0 0 .5 1.9h15.8a1 1 0 0 0 .5-1.9z" /> },
  { label: 'Premium quality', icon: <><rect x="5" y="8.5" width="14" height="11.5" /><path d="M9 8.5V7a3 3 0 0 1 6 0v1.5" /></> },
  { label: 'Made for you', icon: <path d="M12 20s-7.5-4.6-7.5-10.4A4.1 4.1 0 0 1 12 7.6a4.1 4.1 0 0 1 7.5 2C19.5 15.4 12 20 12 20z" /> },
]

export function Store() {
  return (
    <section id="store" aria-labelledby="store-title" className="on-dark bg-ink py-20 text-white md:py-28">
      <div className="mx-auto grid max-w-[1920px] gap-14 px-4 md:px-6 lg:grid-cols-12 lg:items-center lg:gap-10">
        <div className="lg:col-span-7">
          <h2 id="store-title" className="text-[clamp(3.25rem,8vw,8rem)] leading-[0.9] tracking-[-0.05em]">Step in.<br />Stand out.</h2>
          <address className="mt-10 text-2xl font-medium not-italic leading-snug tracking-tight">
            Lukara Closet<br />AR&nbsp;Mall, Surat
          </address>
          <p className="mt-3 max-w-[40ch] text-white/75">
            Now open for shopping. Watch the walk-through, then message the store on Instagram for sizes and availability.
          </p>
          <div className="mt-8 flex flex-wrap gap-3">
            <a href={MAPS_URL} target="_blank" rel="noopener noreferrer" className={btnGreen}>Get directions<span className="sr-only"> (opens in a new tab)</span></a>
            <a href={INSTAGRAM_URL} target="_blank" rel="noopener noreferrer" className={btnOnDark}>Message on Instagram<span className="sr-only"> (opens in a new tab)</span></a>
          </div>
          <p className="mt-6 text-sm text-white/70">
            Also at{' '}
            <a href={WEBSITE_URL} target="_blank" rel="noopener noreferrer" translate="no" className="font-semibold text-white underline underline-offset-4 decoration-1 hover:decoration-2 focus-visible:decoration-2">lukara.in<span className="sr-only"> (opens in a new tab)</span></a>
          </p>

          <ul className="mt-14 flex flex-wrap gap-x-10 gap-y-5 border-t border-white/15 pt-8">
            {promises.map((p) => (
              <li key={p.label} className="flex items-center gap-3 text-base font-semibold">
                <svg viewBox="0 0 24 24" width="30" height="30" fill="none" stroke="currentColor" strokeWidth="1.2" strokeLinejoin="round" strokeLinecap="round" aria-hidden="true" className="text-leaf">{p.icon}</svg>
                {p.label}
              </li>
            ))}
          </ul>
        </div>

        <div className="lg:col-span-5 lg:justify-self-end">
          <video
            controls
            playsInline
            preload="none"
            poster="/video/poster-tour.webp"
            aria-label="Walk-through of the Lukara store at AR Mall, Surat: the storefront, racks of shirts and knitwear, accessories and shelves"
            className="mx-auto aspect-[9/16] max-h-[82svh] w-auto max-w-full bg-black"
          >
            <source src="/video/store-tour.mp4" type="video/mp4" />
          </video>
        </div>
      </div>
    </section>
  )
}
