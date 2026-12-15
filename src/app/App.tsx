import { useEffect } from 'react'
import { Link, NavLink, Route, Routes, useParams } from 'react-router-dom'
import { useProgress } from '../state/ProgressContext'
import { missionIds } from '../state/types'
import type { MissionId } from '../state/types'
import { Landing } from '../views/landing/Landing'
import { Start } from '../views/start/Start'
import { Explore } from '../views/explore/Explore'
import { Mission } from '../views/mission/Mission'
import { Passport } from '../views/passport/Passport'
import { Crafts } from '../views/crafts/Crafts'
import { Finish } from '../views/finish/Finish'
import { shell } from './translations'
function NotFound() { const { progress } = useProgress(); const t = shell[progress.locale]; return <section><h1>{t.notFound}</h1><Link to="/explore">{t.explore}</Link></section> }
function MissionRoute() { const { id } = useParams(); return id && missionIds.includes(id as MissionId) ? <Mission id={id as MissionId} /> : <NotFound /> }
export function App() { const { progress, setLocale } = useProgress(); const t = shell[progress.locale]; useEffect(() => { document.documentElement.lang = progress.locale }, [progress.locale]); return <><header><Link to="/" className="brand">Tra Nhieu GO</Link><nav aria-label={t.nav}><NavLink to="/start">{t.start}</NavLink><NavLink to="/explore">{t.explore}</NavLink><NavLink to="/passport">{t.passport}</NavLink><NavLink to="/crafts">{t.crafts}</NavLink><NavLink to="/finish">{t.finish}</NavLink></nav><label>{t.language} <select value={progress.locale} onChange={e => setLocale(e.target.value as 'en' | 'vi')}><option value="en">English</option><option value="vi">Tiếng Việt</option></select></label></header><main><Routes><Route path="/" element={<Landing />} /><Route path="/start" element={<Start />} /><Route path="/explore" element={<Explore />} /><Route path="/mission/:id" element={<MissionRoute />} /><Route path="/passport" element={<Passport />} /><Route path="/crafts" element={<Crafts />} /><Route path="/finish" element={<Finish />} /><Route path="*" element={<NotFound />} /></Routes></main></> }