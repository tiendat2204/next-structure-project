import { create } from 'zustand'
import { persist } from 'zustand/middleware'

interface PreferencesState {
  starredIds: string[]
  toggleStarred: (id: string) => void
}

/** Client-only UI state that survives a reload. Server data belongs in TanStack Query, not here. */
export const usePreferencesStore = create<PreferencesState>()(
  persist(
    set => ({
      starredIds: [],
      toggleStarred: id => set(state => ({
        starredIds: state.starredIds.includes(id)
          ? state.starredIds.filter(item => item !== id)
          : [...state.starredIds, id]
      }))
    }),
    { name: 'preferences' }
  )
)
