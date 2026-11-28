import type { ScreenEntry } from './types'

const groups = import.meta.glob<{ entries: ScreenEntry[] }>('./*/index.tsx', { eager: true })

export const screens = Object.values(groups).flatMap(group => group.entries)
export const screenPath = (screen: ScreenEntry) => '/screens/' + screen.slug


