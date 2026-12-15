import { createContext, useContext, useState } from 'react'
import type { ReactNode } from 'react'
import { missionIds } from './types'
import type { Progress, ProgressStore } from './types'
const Context = createContext<ProgressStore | null>(null)
export function ProgressProvider({ children }: { children: ReactNode }) {
 const [progress, update] = useState<Progress>({ version: 1, locale: 'en', style: null, completed: [] })
 const store: ProgressStore = { progress, setLocale: locale => update(p => ({ ...p, locale })), setStyle: style => update(p => ({ ...p, style })), completeMission: id => update(p => missionIds.includes(id) && !p.completed.includes(id) ? { ...p, completed: [...p.completed, id] } : p), resetJourney: () => update(p => ({ ...p, style: null, completed: [] })) }
 return <Context.Provider value={store}>{children}</Context.Provider>
}
export function useProgress(): ProgressStore { const value = useContext(Context); if (!value) throw new Error('ProgressProvider required'); return value }