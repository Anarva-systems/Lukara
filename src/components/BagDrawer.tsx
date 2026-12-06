import { useEffect, useRef, useState } from 'react'
import { INSTAGRAM_URL, looks, type Look } from '../data'
import { Img } from '../ui'
import { btnPrimary, btnSecondary } from '../styles'
import { useBag } from '../bagContext'

export function BagDrawer() {
  const { ids, remove, isOpen, setOpen } = useBag()
  const ref = useRef<HTMLDialogElement>(null)
  const [status, setStatus] = useState('')
  const items = ids.map((id) => looks.find((l) => l.id === id)).filter((l): l is Look => Boolean(l))

  useEffect(() => {
    const d = ref.current
    if (!d) return
    if (isOpen && !d.open) d.showModal()
    if (!isOpen && d.open) d.close()
  }, [isOpen])

  async function copyList() {
    const text = ['Lukara Closet bag', ...items.map((i) => `- ${i.name}`)].join('\n')
    try {
      await navigator.clipboard.writeText(text)
      setStatus('Bag list copied. Paste it into a message to Lukara on Instagram.')
    } catch {
      setStatus('Copying didn’t work in this browser. Select the item names above and copy them by hand.')
    }
  }

  return (
    <dialog
      ref={ref}
      className="bag bg-white p-0 text-ink"
      aria-labelledby="bag-title"
      onClose={() => { setOpen(false); setStatus('') }}
      onClick={(e) => { if (e.target === e.currentTarget) setOpen(false) }}
    >
      <div className="flex h-full flex-col px-6 pb-[max(1.5rem,env(safe-area-inset-bottom))] pt-6">
        <div className="flex items-baseline justify-between border-b border-ink/15 pb-5">
          <h2 id="bag-title" className="text-3xl font-semibold tracking-tight">Your bag</h2>
          <button type="button" onClick={() => setOpen(false)} className="text-sm font-medium underline underline-offset-4 decoration-1 hover:decoration-2 focus-visible:decoration-2">
            Close<span className="sr-only"> bag</span>
          </button>
        </div>

        <div className="min-h-0 flex-1 overflow-y-auto py-6">
          {items.length === 0 ? (
            <p className="max-w-[30ch] text-mute">
              Your bag is empty. Add pieces from the edit, then copy your list to ask about sizes and availability.
            </p>
          ) : (
            <ul className="space-y-5">
              {items.map((i) => (
                <li key={i.id} className="flex items-center gap-4">
                  <span className="h-24 w-[4.5rem] shrink-0 overflow-hidden bg-fog">
                    <Img name={i.image} alt="" sizes="72px" className="h-full w-full object-cover" />
                  </span>
                  <span className="min-w-0 flex-1 text-sm leading-snug">{i.name}</span>
                  <button
                    type="button"
                    onClick={() => remove(i.id)}
                    className="shrink-0 text-sm font-medium underline underline-offset-4 decoration-1 hover:decoration-2 focus-visible:decoration-2"
                  >
                    Remove<span className="sr-only"> {i.name}</span>
                  </button>
                </li>
              ))}
            </ul>
          )}
        </div>

        <div className="border-t border-ink/15 pt-5">
          <p aria-live="polite" className="min-h-[3.25rem] text-sm text-mute">{status}</p>
          <div className="mt-2 grid gap-3">
            <button type="button" onClick={copyList} disabled={items.length === 0} className={`${btnPrimary} disabled:cursor-not-allowed disabled:opacity-40 disabled:hover:bg-ink`}>
              Copy bag list
            </button>
            <a href={INSTAGRAM_URL} target="_blank" rel="noopener noreferrer" className={btnSecondary}>
              Message on Instagram<span className="sr-only"> (opens in a new tab)</span>
            </a>
          </div>
        </div>
      </div>
    </dialog>
  )
}
