import type { ReactNode } from 'react'

export interface ScreenEntry {
  slug: string
  title: string
  description: string
  states: Record<string, string>
  render: (state: string) => ReactNode
}

