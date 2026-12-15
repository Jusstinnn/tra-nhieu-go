import { Link } from 'react-router-dom'
import { Art, Arrow, useTour } from '../../components/ui/Tour'
import { missions } from '../../data/missions'
import { missionIds } from '../../state/types'

export function Landing() {
  const { persona, locale, t } = useTour()
  return <>
    <section className="hero">
      <img src="/river.jpg" alt={t('Illustration of a basket boat on the palm-lined river','Minh họa thuyền thúng trên sông bên hàng dừa nước')}/>
      <div>
        <h1>{t('Discover','Khám phá')}<br/><span>Trà Nhiêu</span></h1>
        <p>{t('Follow the river beyond Hội An to a village of net makers, weavers and basket boat builders.', 'Theo dòng sông rời Hội An, ghé làng đan lưới, dệt chiếu và đan thuyền thúng.')}</p>
        <div className="actions">
          <Link className="btn" to={persona ? '/explore' : '/start'}>{persona ? t('Continue tour','Tiếp tục') : t('Start your tour','Bắt đầu')} <Arrow/></Link>
          <Link className="text" to="/crafts">{t('Discover the crafts','Khám phá nghề')}</Link>
        </div>
      </div>
    </section>
    <div className="row"><h2>{t('Four stops along the river','Bốn điểm dừng ven sông')}</h2><Link className="text" to="/explore">{t('Village map','Bản đồ làng')} <Arrow/></Link></div>
    <div className="grid">{missionIds.map(id =>
      <Link className="tile" to={'/mission/' + id} key={id}><Art id={id}/><h3>{missions[id].title[locale]}</h3></Link>)}</div>
    <p className="lead">{t('Explore at your own pace. Each stop pairs a local story with a short activity you can do on screen. Give people room to work and ask before taking their photo.', 'Tự khám phá theo nhịp của bạn. Mỗi điểm có một câu chuyện và hoạt động ngắn trên màn hình. Hãy tôn trọng không gian làm việc và xin phép trước khi chụp ảnh người dân.')}</p>
  </>
}
