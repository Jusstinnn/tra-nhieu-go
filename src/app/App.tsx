import {Admin,Display} from '../views/admin/Admin'
import './tour.css'
import { useEffect, useRef } from 'react'
import { Link, NavLink, Route, Routes, useLocation, useParams } from 'react-router-dom'
import { useTour } from '../components/ui/Tour'
import { PhotoCredits } from '../components/ui/StopPhoto'
import { xp } from '../state/progress'
import { missionIds } from '../state/types'
import { Landing } from '../views/landing/Landing'
import { Start } from '../views/start/Start'
import { Explore } from '../views/explore/Explore'
import { Mission } from '../views/mission/Mission'
import { Passport } from '../views/passport/Passport'
import { Crafts } from '../views/crafts/Crafts'
import { Finish } from '../views/finish/Finish'
import { shell } from './translations'

function NotFound() {
  const { locale } = useTour()
  return <><h1>{shell[locale].notFound}</h1><Link className="btn" to="/explore">{shell[locale].explore}</Link></>
}

function MissionRoute() {
  const params = useParams()
  const { persona } = useTour()
  const id = missionIds.find(m => m === params.id)
  return id ? <Mission key={id + persona} id={id}/> : <NotFound/>
}

export function App() {
  const { progress, locale, t, setLocale, saving,offline,refresh,journey } = useTour()
  const labels = shell[locale]
  const { pathname } = useLocation()
  const main = useRef<HTMLElement>(null)
  useEffect(() => { document.documentElement.lang = locale }, [locale])
  useEffect(() => {
    window.scrollTo(0, 0)
    main.current?.focus({ preventScroll: true })
  }, [pathname])
  if(pathname.startsWith('/display/')) return <Routes><Route path="/display/:id" element={<Display/>}/></Routes>
  return <>
    <header><div className="wrap bar">
      <Link to="/" className="brand"><svg width="41" height="41" viewBox="0 0 44 44" aria-hidden="true">
        <circle cx="22" cy="22" r="21" fill="currentColor"/>
        <g fill="var(--sun)"><circle cx="29" cy="14" r="5"/><path d="M5 24q14 2 34 0c-3 16-30 16-34 0M19 22L8 12q10-1 11 10m2 0Q16 11 22 5q4 8-1 17m-4 0L5 21q2-6 12 1"/></g>
      </svg>Tra Nhieu <b>GO</b></Link>
      <nav aria-label={labels.nav}>
        <NavLink to="/start">{t('Explorers','Nhân vật')}</NavLink>
        <NavLink to="/explore">{t('Map','Bản đồ')}</NavLink>
        <NavLink to="/crafts">{labels.crafts}</NavLink>
        <NavLink to="/passport">{labels.passport}</NavLink>
      </nav>
      <div className="tools">
        <Link to="/passport" className="points" aria-label={labels.passport + ', ' + xp(progress) + ' XP'}>{xp(progress)} XP</Link>
        <div className="lang" role="group" aria-label={labels.language}>{(['en','vi'] as const).map(l =>
          <button key={l} lang={l} aria-label={l === 'en' ? 'English' : 'Tiếng Việt'} aria-pressed={l === locale} onClick={() => setLocale(l)}>{l.toUpperCase()}</button>)}</div>
      </div>
    </div></header>
    {!saving && <p role="status" className="wrap">{t('Storage unavailable. Progress lasts until you refresh.', 'Không thể lưu. Tiến trình sẽ mất khi tải lại trang.')}</p>}
    {offline&&<p role="alert" className="wrap note">{t('Connection lost. Check-ins require internet. Last known progress shown.','Mất kết nối. Cần mạng để xác minh. Đang hiển thị tiến trình gần nhất.')} <button className="text" onClick={refresh}>{t('Retry','Thử lại')}</button></p>}
    {journey?.demo&&<b className="wrap">{t('Local test only','Chỉ thử nghiệm cục bộ')}</b>}
    <main className="wrap" tabIndex={-1} ref={main}>
      <Routes>
        <Route path="/admin" element={<Admin/>}/>
        <Route path="/" element={<Landing/>}/>
        <Route path="/start" element={<Start/>}/>
        <Route path="/explore" element={<Explore/>}/>
        <Route path="/mission/:id" element={<MissionRoute/>}/>
        <Route path="/passport" element={<Passport/>}/>
        <Route path="/crafts" element={<Crafts/>}/>
        <Route path="/finish" element={<Finish/>}/>
        <Route path="*" element={<NotFound/>}/>
      </Routes>
    </main>
    <footer className="wrap"><span>{t('Illustrative route. Use this browser to keep your passport.', 'Lộ trình minh họa. Dùng cùng trình duyệt để giữ hộ chiếu.')}</span>
      <PhotoCredits/>
      <Link to="/finish">{t('Journey summary','Tổng kết hành trình')}</Link>
    </footer>
  </>
}
