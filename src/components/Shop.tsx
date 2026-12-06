import { categories, looks, type CategoryId } from '../data'
import { Img } from '../ui'
import { useBag } from '../bagContext'

export type Filter = CategoryId | 'all'
const labelOf = (id: CategoryId) => categories.find((c) => c.id === id)?.label ?? ''

export function Shop({ filter, onFilter }: { filter: Filter; onFilter: (f: Filter) => void }) {
  const { has, toggle } = useBag()
  const shown = filter === 'all' ? looks : looks.filter((l) => l.category === filter)
  const count = (id: Filter) => (id === 'all' ? looks.length : looks.filter((l) => l.category === id).length)

  const chip = (active: boolean) =>
    `shrink-0 rounded-full border px-4 py-2 text-sm font-semibold tabular-nums transition-colors duration-200 ${
      active ? 'border-ink bg-ink text-white' : 'border-ink/20 text-ink hover:border-ink focus-visible:border-ink'
    }`

  return (
    <section id="shop" aria-labelledby="shop-title" className="bg-white pb-24">
      <div className="flex items-end justify-between gap-6 px-4 pb-6 md:px-6">
        <h2 id="shop-title" className="text-5xl md:text-7xl">The edit</h2>
        <p aria-live="polite" className="pb-1 text-sm text-mute tabular-nums">{shown.length} {shown.length === 1 ? 'piece' : 'pieces'}</p>
      </div>

      <div className="sticky top-[4.5rem] z-30 border-y border-ink/10 bg-white">
        <div role="group" aria-label="Filter the edit by category" className="no-scrollbar flex gap-2 overflow-x-auto px-4 py-3 md:px-6">
          <button type="button" aria-pressed={filter === 'all'} onClick={() => onFilter('all')} className={chip(filter === 'all')}>All ({count('all')})</button>
          {categories.map((c) => (
            <button key={c.id} type="button" aria-pressed={filter === c.id} onClick={() => onFilter(c.id)} className={chip(filter === c.id)}>
              {c.label} ({count(c.id)})
            </button>
          ))}
        </div>
      </div>

      <ul key={filter} className="swap-in grid grid-cols-2 gap-x-2.5 gap-y-9 px-2.5 pt-6 md:grid-cols-3 md:px-6 lg:grid-cols-4">
        {shown.map((l) => {
          const inBag = has(l.id)
          return (
            <li key={l.id}>
              <div className="group relative aspect-[3/4] overflow-hidden bg-fog">
                <Img name={l.image} alt={l.alt} position={l.pos} sizes="(min-width: 1024px) 25vw, (min-width: 768px) 33vw, 50vw" className="absolute inset-0 h-full w-full object-cover transition-transform duration-700 ease-out group-hover:scale-[1.04]" />
                <button
                  type="button"
                  aria-pressed={inBag}
                  onClick={() => toggle(l.id)}
                  className={`absolute bottom-2 right-2 px-3 py-2 text-xs font-semibold transition-transform duration-300 md:inset-x-3 md:bottom-3 md:left-3 md:right-3 md:py-3 md:text-sm md:translate-y-[140%] md:group-focus-within:translate-y-0 md:group-hover:translate-y-0 ${inBag ? 'bg-leaf text-ink' : 'bg-white text-ink hover:bg-ink hover:text-white focus-visible:bg-ink focus-visible:text-white'}`}
                >
                  {inBag ? 'In bag' : 'Add to bag'}
                  <span className="sr-only">: {l.name}</span>
                </button>
              </div>
              <p className="mt-3 text-[0.9375rem] font-semibold leading-snug">{l.name}</p>
              <p className="text-sm text-mute">{labelOf(l.category)}</p>
            </li>
          )
        })}
      </ul>
    </section>
  )
}
