import { useRef, useState, type FormEvent } from 'react'

export function Newsletter() {
  const [email, setEmail] = useState('')
  const [state, setState] = useState<'idle' | 'error' | 'done'>('idle')
  const input = useRef<HTMLInputElement>(null)

  function submit(e: FormEvent) {
    e.preventDefault()
    if (!/^[^\s@]+@[^\s@]+\.[^\s@]{2,}$/.test(email.trim())) {
      setState('error')
      input.current?.focus()
      return
    }
    setState('done')
  }

  return (
    <section aria-labelledby="news-title" className="bg-leaf py-20 text-ink md:py-28">
      <div className="mx-auto grid max-w-[1920px] gap-10 px-4 md:px-6 lg:grid-cols-12 lg:items-end">
        <h2 id="news-title" className="text-[clamp(2.75rem,6.5vw,6.5rem)] leading-[0.92] tracking-[-0.05em] lg:col-span-7">Be first to know when new pieces arrive.</h2>
        <div className="lg:col-span-5">
          {state === 'done' ? (
            <p role="status" className="text-3xl font-semibold leading-tight tracking-tight">You’re on the list. We’ll write when the next edit lands.</p>
          ) : (
            <form onSubmit={submit} noValidate>
              <label htmlFor="news-email" className="block text-sm font-semibold">Email address</label>
              <div className="mt-2 flex flex-col gap-3 sm:flex-row">
                <input
                  ref={input}
                  id="news-email"
                  name="email"
                  type="email"
                  inputMode="email"
                  autoComplete="email"
                  spellCheck={false}
                  value={email}
                  onChange={(e) => { setEmail(e.target.value); if (state === 'error') setState('idle') }}
                  placeholder="name@example.com…"
                  aria-invalid={state === 'error'}
                  aria-describedby={state === 'error' ? 'news-error' : undefined}
                  className="min-w-0 flex-1 border border-ink bg-white px-4 py-3.5 text-base text-ink placeholder:text-mute"
                />
                <button type="submit" className="inline-flex items-center justify-center bg-ink px-7 py-3.5 text-sm font-semibold text-white transition-colors duration-200 hover:bg-white hover:text-ink focus-visible:bg-white focus-visible:text-ink">Join the list</button>
              </div>
              <p id="news-error" aria-live="polite" className="mt-3 min-h-6 text-sm font-medium">
                {state === 'error' ? 'Enter an email address like name@example.com, then join the list.' : ''}
              </p>
            </form>
          )}
        </div>
      </div>
    </section>
  )
}
