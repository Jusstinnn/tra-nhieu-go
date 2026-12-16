import { Link } from 'react-router-dom'
import { Arrow, useTour } from '../../components/ui/Tour'
import { StopPhoto } from '../../components/ui/StopPhoto'
import { missions } from '../../data/missions'
import { missionIds } from '../../state/types'

export function Landing() {
  const { persona, locale, t } = useTour()
  return <>
    <section className="hero">
      <img src="/photos/basket-boats-bamboo.jpg" alt={t('Woven basket boats beneath bamboo trees','Những chiếc thuyền thúng đan dưới bụi tre')}
        srcSet="/photos/basket-boats-bamboo-small.jpg 720w, /photos/basket-boats-bamboo.jpg 1440w"
        sizes="(max-width: 720px) 100vw, 65vw"
        width="1440" height="1080" fetchPriority="high"/>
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
      <Link className="tile" to={'/mission/' + id} key={id}><StopPhoto id={id} decorative/><h3>{missions[id].title[locale]}</h3></Link>)}</div>
    <p className="lead">{t('Explore at your own pace. Each stop pairs a local story with a short activity you can do on screen. Give people room to work and ask before taking their photo.', 'Tự khám phá theo nhịp của bạn. Mỗi điểm có một câu chuyện và hoạt động ngắn trên màn hình. Hãy tôn trọng không gian làm việc và xin phép trước khi chụp ảnh người dân.')}</p>
  </>
}
