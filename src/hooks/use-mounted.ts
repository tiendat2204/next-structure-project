import { useSyncExternalStore } from 'react'

const subscribe = () => () => {}

/** False during the server render and hydration, true afterwards. Guards browser-only UI (theme icons, storage). */
export function useMounted (): boolean {
  return useSyncExternalStore(subscribe, () => true, () => false)
}
