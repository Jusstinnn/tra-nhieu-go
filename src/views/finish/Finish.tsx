import { QRCodeSVG } from 'qrcode.react'
import { useState } from 'react'
import { Link, useNavigate } from 'react-router-dom'
import { Art, Profile, useTour } from '../../components/ui/Tour'
import { missions } from '../../data/missions'
import { xp } from '../../state/progress'

export function Finish() {
  const { progress, completed, locale, t, resetJourney,journey,refresh } = useTour()
  const navigate = useNavigate()
  const [status, setStatus] = useState<'manual'|'copied'|'shared'|null>(null)
  const reward=journey?.reward
  const [failed,fail]=useState(false)
  const stops = completed.map(id => missions[id].title[locale]).join(', ')
  const url = location.protocol === 'https:' ? location.origin + '/#/' : ''
  const text = ['Tra Nhieu GO', stops || t('Discover Trà Nhiêu','Khám phá Trà Nhiêu'), xp(progress)+' XP', url].filter(Boolean).join('\n')
  async function share(copyOnly: boolean) {
    setStatus(null)
    if (!copyOnly && navigator.share) {
      try {
        await navigator.share({ text })
        setStatus('shared')
        return
      } catch (error) {
        if (error instanceof Error && error.name === 'AbortError') return
      }
    }
    try {
      await navigator.clipboard.writeText(text)
      setStatus('copied')
    } catch {
      setStatus('manual')
    }
  }
  return <>
    <div className="row"><h1>{completed.length === 4 ? t('Tour complete','Đã hoàn thành chuyến đi') : t('Your journey','Hành trình của bạn')}</h1><Profile/></div>
    <h2>{completed.length}/4 {t('stops','điểm')} / {xp(progress)} XP</h2>
    {journey?.previousClaim&&<p>{t('Earlier reward redeemed','Đã đổi quà trước đó')} • {new Date(journey.previousClaim).toLocaleString(locale)}</p>}
    {reward&&<section className="reward">
      <h2>{t('Proposed keychain','Móc khóa dự kiến')}</h2>
      {reward.claimed ? <p>{t('Redeemed','Đã đổi quà')} • {new Date(reward.claimed).toLocaleString(locale)}</p> :
      reward.token && reward.expires>Date.now()?<>
        <p>{t('Show this private code once to a coordinator. Valid for 24 hours after the last check-in. Return point and stock await confirmation.','Đưa mã riêng này cho điều phối viên một lần. Hiệu lực 24 giờ từ lần xác minh cuối. Điểm đổi và số lượng chưa xác nhận.')}</p>
        <QRCodeSVG className="sensitive" value={reward.token} size={220} marginSize={4}/>
        <code className="sensitive">{reward.token}</code>
        <p>{t('Expires','Hết hạn')} {new Date(reward.expires).toLocaleString(locale)}</p>
        <button className="text" onClick={refresh}>{t('Refresh status','Cập nhật trạng thái')}</button>
      </>:<p>{t('Reward expired','Mã quà đã hết hạn')}</p>}
    </section>}
    <Link className="text" to="/crafts">{t('Meet the local crafts','Tìm hiểu nghề thủ công')}</Link>
    {completed.map(id => <Link className="profile" key={id} to={'/mission/'+id}><Art id={id}/>{missions[id].title[locale]} / {missions[id].rewardName[locale]}</Link>)}
    <div className="actions">
      {typeof navigator.share === 'function' && <button className="btn" onClick={() => share(false)}>{t('Share journey','Chia sẻ hành trình')}</button>}
      <button className="btn" onClick={() => share(true)}>{t('Copy itinerary','Sao chép lịch trình')}</button>
      <Link to="/explore" className="text">{t('Village map','Bản đồ làng')}</Link>
      <button className="text" onClick={() => {
        if (window.confirm(t('Clear explorer, stamps, XP and any unused reward? Your language will stay.', 'Xóa nhân vật, dấu, XP và mã quà chưa dùng? Ngôn ngữ sẽ được giữ lại.'))) {
          resetJourney().then(()=>navigate('/')).catch(()=>fail(true))
        }
      }}>{t('Reset journey','Đặt lại hành trình')}</button>
    </div>
    {failed&&<p role="alert">{t("Cannot reset. Check your connection.","Không thể đặt lại. Kiểm tra kết nối.")}</p>}
    <p role="status">{status === 'copied' ? t('Copied to clipboard','Đã sao chép') : status === 'shared' ? t('Shared','Đã chia sẻ') : null}</p>
    {status === 'manual' && <label>{t('Select and copy your journey','Chọn và sao chép hành trình')}<textarea readOnly value={text}/></label>}
  </>
}
