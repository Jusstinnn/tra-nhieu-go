import { Link } from 'react-router-dom'
import { Arrow, Profile, useTour } from '../../components/ui/Tour'
import { StampArt } from '../../components/ui/StampArt'
import { missions } from '../../data/missions'
import { xp } from '../../state/progress'
import { missionIds } from '../../state/types'

export function Passport() {
  const { journey, locale, t, progress, completed } = useTour()
  return <>
    <div className="row"><h1>{t('Your passport','Hộ chiếu của bạn')}</h1><Profile/></div>
    <div className="row ledger">
      <h2>{completed.length}/4 {t('digital stamps','dấu điện tử')}</h2>
      <strong>{xp(progress)} / 400 XP</strong>
    </div>
    <p>{t('Each location awards one stamp and 100 XP, whichever explorer you choose.', 'Mỗi điểm chỉ tặng một dấu và 100 XP dù bạn chọn nhân vật nào.')}</p>
    {progress.legacy.length>0&&<p className="note">{t('Previous simulated stamps, separate from verified visits','Dấu mô phỏng cũ, tách biệt với điểm đã xác minh')} • {progress.legacy.map(id=>missions[id].rewardName[locale]).join(', ')}</p>}
    {journey?.reward&&<Link className="btn" to="/finish">{t('View reward','Xem quà')}</Link>}
    <div className="grid stamps">{missionIds.map(id => {
      const m = missions[id]
      const done = completed.includes(id)
      return <Link key={id} to={'/mission/'+id} className={done ? 'stamp' : 'stamp locked'}>
        <StampArt id={id} collected={done}/><h3>{m.rewardName[locale]}</h3>
        <b>{done ? t('Collected','Đã nhận') : t('Locked','Chưa mở')}</b>
        <p>{done ? journey?.stations[id].story[locale]||m.story[locale] : m.title[locale]}</p>
        <u>{done ? t('Revisit','Xem lại') : t('Visit stop','Khám phá')}</u>
      </Link>
    })}</div>
    <div className="actions"><Link to="/explore" className="btn">{t('Village map','Bản đồ làng')}</Link>
      <Link className="text" to="/crafts">{t('Local crafts','Nghề thủ công')}</Link>
      <Link className="text" to="/finish">{t('Summary and sharing','Tổng kết và chia sẻ')} <Arrow/></Link></div>
  </>
}
