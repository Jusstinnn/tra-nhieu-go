export type Locale = 'en' | 'vi'
export const personas = ['sightseer','craft_explorer'] as const
export type Persona = typeof personas[number]
export const missionIds = ['nets','mats','boats','palms'] as const
export type MissionId = typeof missionIds[number]
export type Localized = Record<Locale,string>
export type Challenge = {
  activity: Localized
  question: Localized
  choices: [Localized,Localized]
  explanation: Localized
}
export type Mission = {
  id: MissionId
  title: Localized
  story: Localized
  context: Localized
  steps: Localized[]
  instructions: Record<Persona, Challenge>
  safety: Localized
  rewardName: Localized
  mapPosition: {x:number;y:number}
}
export type Settings = {
  stations: Record<MissionId,{active:boolean; info:Localized; story:Localized}>
  order: MissionId[]
  version: number
}
export type Journey = Settings & {
  learned: Partial<Record<MissionId, Persona>>
  completed: MissionId[]
  reward: { token:string|null; claimed:number|null; expires:number } | null
  previousClaim: number|null
  earned: boolean
  demo: boolean
}
export type Preferences = {
  version: 1
  locale: Locale
  persona: Persona|null
  route: MissionId[] | null
  legacy: MissionId[]
}
export type Progress = Preferences & {completed:MissionId[]}
