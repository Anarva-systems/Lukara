import { categories, looks, type CategoryId } from '../data'
import { Img } from '../ui'

export function Categories({ onPick }: { onPick: (id: CategoryId) => void }) {
  return (
    <section id="categories" aria-labelledby="cat-title" className="bg-white pb-20 pt-16 md:pb-28 md:pt-24">
      <h2 id="cat-title" className="px-4 text-5xl md:px-6 md:text-7xl">Shop by category</h2>
      <ul className="no-scrollbar mt-8 flex snap-x snap-mandatory gap-2.5 overflow-x-auto scroll-px-4 px-4 md:grid md:grid-cols-5 md:overflow-visible md:px-6">
        {categories.map((c) => {
          const n = looks.filter((l) => l.category === c.id).length
          return (
            <li key={c.id} className="w-[64vw] shrink-0 snap-start sm:w-[44vw] md:w-auto">
              <a
                href={`?category=${c.id}#shop`}
                onClick={(e) => { e.preventDefault(); onPick(c.id) }}
                className="group relative block aspect-[3/4] overflow-hidden bg-fog"
              >
                <Img name={c.preview} alt="" sizes="(min-width: 768px) 20vw, 64vw" position="center 25%" className="absolute inset-0 h-full w-full object-cover transition-transform duration-700 ease-out group-hover:scale-[1.04]" />
                <span className="absolute inset-x-0 bottom-0 bg-linear-to-t from-black/65 to-transparent px-4 pb-4 pt-16 text-white">
                  <span className="block text-xl font-semibold leading-tight tracking-tight">{c.label}</span>
                  <span className="text-sm tabular-nums text-white/85">{n} {n === 1 ? 'piece' : 'pieces'}</span>
                </span>
                <span className="sr-only">: shop {c.label}</span>
              </a>
            </li>
          )
        })}
      </ul>
    </section>
  )
}
