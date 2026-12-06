import { useEffect, useRef, useState } from 'react'
import { useMediaQuery } from '../hooks'
import { btnGreen, btnOnDark } from '../styles'

const clips = [
  { src: '/video/hero-left.mp4', poster: '/video/poster-left.webp' },
  { src: '/video/hero-center.mp4', poster: '/video/poster-center.webp' },
  { src: '/video/hero-right.mp4', poster: '/video/poster-right.webp' },
]

export function Hero() {
  const wide = useMediaQuery('(min-width: 768px)')
  const reduce = useMediaQuery('(prefers-reduced-motion: reduce)')
  const [override, setOverride] = useState<boolean | null>(null) // null = follow the visitor's motion preference
  const [inView, setInView] = useState(true)
  const section = useRef<HTMLElement>(null)
  const videos = useRef<(HTMLVideoElement | null)[]>([])
  const wantPlay = override ?? !reduce
  const playing = wantPlay && inView
  const shown = wide ? clips : [clips[1]]

  useEffect(() => {
    const el = section.current
    if (!el) return
    const io = new IntersectionObserver(([e]) => setInView(e.isIntersecting), { threshold: 0.15 })
    io.observe(el)
    return () => io.disconnect()
  }, [])

  useEffect(() => {
    videos.current.forEach((v) => {
      if (!v) return
      if (playing) v.play().catch(() => {})
      else v.pause()
    })
  }, [playing, wide])

  return (
    <section id="hero" ref={section} aria-labelledby="hero-title" className="on-dark relative h-[calc(100svh-2.25rem)] min-h-[34rem] overflow-hidden bg-ink text-white">
      <div className={`absolute inset-0 grid gap-0.5 ${wide ? 'grid-cols-3' : 'grid-cols-1'}`}>
        {shown.map((c, i) => (
          <video
            key={c.src}
            ref={(el) => { videos.current[i] = el }}
            src={c.src}
            poster={c.poster}
            muted
            loop
            playsInline
            preload={i === (wide ? 1 : 0) ? 'auto' : 'metadata'}
            aria-hidden="true"
            tabIndex={-1}
            className="h-full w-full object-cover"
          />
        ))}
      </div>
      <div className="absolute inset-0 bg-linear-to-t from-black/75 via-black/10 to-black/30" aria-hidden="true" />

      <div className="absolute inset-x-0 bottom-0 flex flex-col gap-8 px-4 pb-8 md:flex-row md:items-end md:justify-between md:px-6 md:pb-10">
        <div className="rise">
          <h1 id="hero-title" className="text-[clamp(3.25rem,9.2vw,9rem)] leading-[0.88] tracking-[-0.055em]">
            Luxe.<br />Looks.<br />Loving.
          </h1>
          <div className="mt-7 flex flex-wrap gap-3">
            <a href="#shop" className={btnGreen}>Shop the edit</a>
            <a href="#store" className={btnOnDark}>Visit the store</a>
          </div>
        </div>
        <div className="flex items-center justify-between gap-6 text-sm font-medium md:flex-col md:items-end md:gap-3">
          <p>Now open at AR&nbsp;Mall, Surat</p>
          <button type="button" onClick={() => setOverride(!wantPlay)} className="underline underline-offset-4 decoration-1 hover:decoration-2 focus-visible:decoration-2">
            {wantPlay ? 'Pause video' : 'Play video'}
          </button>
        </div>
      </div>
    </section>
  )
}
