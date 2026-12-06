import { createContext, useContext } from 'react'

export type BagState = {
  ids: string[]
  has: (id: string) => boolean
  toggle: (id: string) => void
  remove: (id: string) => void
  isOpen: boolean
  setOpen: (open: boolean) => void
}

export const BagContext = createContext<BagState | null>(null)
export const STORAGE_KEY = 'lukara-bag'

export function useBag() {
  const ctx = useContext(BagContext)
  if (!ctx) throw new Error('useBag must be used inside BagProvider')
  return ctx
}
