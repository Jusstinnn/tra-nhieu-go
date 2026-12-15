import { Link } from 'react-router-dom'
import { profiles } from '../../content/landing/personas'
import { useProgress } from '../../state/ProgressContext'
import { missionIds, personas } from '../../state/types'
import type { MissionId, Persona } from '../../state/types'

export function useTour() {
  const store = useProgress()
  const { locale, persona, completed } = store.progress
  return {
    ...store, locale, persona, completed,
    t: (en: string, vi: string) => locale === 'en' ? en : vi,
  }
}

export function Art({ id }: { id: Persona | MissionId }) {
  const person = personas.includes(id as Persona)
  const index = person ? personas.indexOf(id as Persona) : missionIds.indexOf(id as MissionId)
  return <span aria-hidden="true" className={person ? 'art portrait' : 'art'}
    style={{ backgroundPosition: (index % 2 ? '99.5%' : '0.5%') + ' ' + (index > 1 ? '99.5%' : '0.5%') }} />
}

export function Profile() {
  const { persona, locale, t } = useTour()
  return <Link className="profile" to="/start">
    {persona && <><Art id={persona}/>{profiles[persona][locale][0]}</>}
    <u>{persona ? t('Change', 'Đổi') : t('Choose your explorer', 'Chọn nhân vật')}</u>
  </Link>
}

export function Arrow() {
  return <svg aria-hidden="true" width="22" height="22" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"><path d="M4 12h16m-7-7 7 7-7 7"/></svg>
}
