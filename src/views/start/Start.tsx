import { useState } from 'react'
import { useLocation, useNavigate } from 'react-router-dom'
import { profiles } from '../../content/landing/personas'
import { personas, missionIds } from '../../state/types'
import { Art, Arrow, useTour } from '../../components/ui/Tour'

export function Start() {
  const { t, locale, persona, setPersona } = useTour()
  const [choice, choose] = useState(persona)
  const navigate = useNavigate()
  const { state } = useLocation()
  const stop = missionIds.find(id => id === state?.stop)
  return <form className="center" onSubmit={event => {
    event.preventDefault()
    if (!choice) return
    setPersona(choice)
    navigate(stop ? '/mission/' + stop + (state?.query||'') : '/explore')
  }}>
    <b>{t('Start at the proposed bicycle station','Bắt đầu tại trạm xe đạp đề xuất')}</b>
    <h1>{t('Choose your explorer','Chọn nhân vật của bạn')}</h1>
    <p>{t('Your choice changes the activity at each stop. Switch anytime and keep your stamps.', 'Mỗi nhân vật có hoạt động riêng tại từng điểm. Đổi bất cứ lúc nào mà vẫn giữ dấu đã nhận.')}</p>
    <p>{t('Choose any stop on the map. Complete its activity, then scan the station QR. Four verified stops unlock a proposed keychain reward.','Chọn một điểm bất kỳ trên bản đồ. Làm hoạt động rồi quét QR tại điểm. Xác minh đủ bốn điểm để mở quà móc khóa dự kiến.')}</p>
    <div className="grid choices">{personas.map(id => {
      const [name, tagline, description] = profiles[id][locale]
      return <label className="choice" key={id}>
        <input type="radio" name="persona" value={id} checked={choice === id} onChange={() => choose(id)}/>
        <Art id={id}/><span className="copy"><strong>{name}</strong><b>{tagline}</b>{description}</span>
      </label>
    })}</div>
    <button className="btn" disabled={!choice}>{t('Confirm explorer','Xác nhận nhân vật')} <Arrow/></button>
  </form>
}
