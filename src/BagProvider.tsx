import { useCallback, useEffect, useMemo, useState, type ReactNode } from 'react'
import { BagContext, STORAGE_KEY, type BagState } from './bagContext'

function readStored(): string[] {
  try {
    const raw = localStorage.getItem(STORAGE_KEY)
    const parsed: unknown = raw ? JSON.parse(raw) : []
    return Array.isArray(parsed) ? parsed.filter((v): v is string => typeof v === 'string') : []
  } catch {
    return []
  }
}

export function BagProvider({ children }: { children: ReactNode }) {
  const [ids, setIds] = useState<string[]>(readStored)
  const [isOpen, setOpen] = useState(false)

  useEffect(() => {
    try {
      localStorage.setItem(STORAGE_KEY, JSON.stringify(ids))
    } catch {
      /* storage can be unavailable; the bag still works for this visit */
    }
  }, [ids])

  const toggle = useCallback((id: string) => setIds((cur) => (cur.includes(id) ? cur.filter((x) => x !== id) : [...cur, id])), [])
  const remove = useCallback((id: string) => setIds((cur) => cur.filter((x) => x !== id)), [])
  const value = useMemo<BagState>(() => ({ ids, has: (id) => ids.includes(id), toggle, remove, isOpen, setOpen }), [ids, toggle, remove, isOpen])
  return <BagContext.Provider value={value}>{children}</BagContext.Provider>
}
