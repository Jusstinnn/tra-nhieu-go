export type Locale = 'en' | 'vi'
export type Style = 'sightseer' | 'hands_on'
export type MissionId = 'nets' | 'mats' | 'boats' | 'palms'
export type Localized = Record<Locale, string>
export type Mission = { id: MissionId; title: Localized; story: Localized; instructions: Record<Style, Localized>; safety: Localized; rewardName: Localized; xp: 100; mapPosition: { x: number; y: number }; demo: true }
export type Progress = { version: 1; locale: Locale; style: Style | null; completed: MissionId[] }
export type ProgressStore = { progress: Progress; setLocale: (locale: Locale) => void; setStyle: (style: Style) => void; completeMission: (id: MissionId) => void; resetJourney: () => void }
export const missionIds: readonly MissionId[] = ['nets', 'mats', 'boats', 'palms']