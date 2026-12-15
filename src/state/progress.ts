import { missionIds } from './types.ts'
import type { MissionId, Preferences, Progress } from './types.ts'

export const storageKey = 'tra-nhieu-go:v1'
export const empty: Preferences = {version:1,locale:'en',persona:null,route:null,legacy:[]}

function valid(value: unknown): MissionId[] {
  return Array.isArray(value) ? [...new Set<MissionId>(value.filter(id => missionIds.includes(id)))] : []
}
export function restore(raw: string|null): Preferences {
  try {
    const s=JSON.parse(raw||'null')
    if(s?.version!==1) return empty
    const old='persona' in s ? s.persona : s.style
    const route=valid(s.route)
    return {
      version:1,locale:s.locale==='vi'?'vi':'en',
      persona:old==='sightseer'?'sightseer':['craft_apprentice','hands_on','craft_explorer'].includes(old)?'craft_explorer':null,
      route:route.length===4?route:null,legacy:valid(s.legacy??s.completed),
    }
  } catch { return empty }
}
export const xp=(progress:Progress)=>progress.completed.length*100
