import { useCallback, useEffect, useState } from 'react'
import { flushSync } from 'react-dom'
import { categories, type CategoryId } from './data'
import { BagProvider } from './BagProvider'
import { AnnouncementBar, Header } from './components/Header'
import { Hero } from './components/Hero'
import { Categories } from './components/Categories'
import { Shop, type Filter } from './components/Shop'
import { Store } from './components/Store'
import { Instagram } from './components/Instagram'
import { Newsletter } from './components/Newsletter'
import { Footer } from './components/Footer'
import { BagDrawer } from './components/BagDrawer'

function initialFilter(): Filter {
  const c = new URLSearchParams(window.location.search).get('category')
  return categories.some((x) => x.id === c) ? (c as CategoryId) : 'all'
}

export default function App() {
  const [filter, setFilter] = useState<Filter>(initialFilter)

  // The URL reflects the filter, so a filtered edit can be shared or bookmarked.
  useEffect(() => {
    const url = new URL(window.location.href)
    if (filter === 'all') url.searchParams.delete('category')
    else url.searchParams.set('category', filter)
    window.history.replaceState(null, '', url)
  }, [filter])

  const pick = useCallback((id: CategoryId) => {
    flushSync(() => setFilter(id)) // render the filtered grid first, so the scroll targets the final layout
    document.getElementById('shop')?.scrollIntoView()
  }, [])

  return (
    <BagProvider>
      <div id="top">
        <a href="#main" className="sr-only-focusable fixed left-4 top-4 z-50 bg-ink px-4 py-2 text-sm text-white">Skip to main content</a>
        <AnnouncementBar />
        <Header />
        <main id="main">
          <Hero />
          <Categories onPick={pick} />
          <Shop filter={filter} onFilter={setFilter} />
          <Store />
          <Instagram />
          <Newsletter />
        </main>
        <Footer onPick={pick} />
        <BagDrawer />
      </div>
    </BagProvider>
  )
}
