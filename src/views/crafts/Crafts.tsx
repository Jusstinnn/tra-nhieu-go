import { Link } from 'react-router-dom'
import { Arrow, useTour } from '../../components/ui/Tour'
import { StopPhoto } from '../../components/ui/StopPhoto'
import { missions } from '../../data/missions'
import { missionIds } from '../../state/types'

export function Crafts() {
  const { locale, t } = useTour()
  return <>
    <h1>{t('Made in Trà Nhiêu','Nghề thủ công Trà Nhiêu')}</h1>
    <p className="lead">{t('Look for the same movement across three crafts. A single strand crosses another, again and again, until it can catch a fish, cover a floor or carry a person.', 'Ba nghề cùng có một động tác. Từng sợi đan chéo nhau nhiều lần, tạo thành tấm lưới để đánh cá, chiếc chiếu để trải hay chiếc thúng để chở người.')}</p>
    <div className="grid crafts">{missionIds.slice(0,3).map(id =>
      <article key={id}><StopPhoto id={id}/><h2>{missions[id].title[locale]}</h2>
        <p>{missions[id].story[locale]}</p>
        <Link className="text" to={'/mission/'+id}>{t('Explore this craft','Tìm hiểu nghề này')} <Arrow/></Link>
      </article>)}</div>
    <h2>{t('A small piece of the weave','Một món quà đan tay')}</h2>
    <p className="lead">{t('The photo above shows woven fans seen during fieldwork. The team also saw woven coasters. If a maker welcomes questions, ask about buying directly or joining a guided activity. Availability varies.', 'Ảnh trên là quạt đan mà nhóm thấy trong chuyến thực địa. Nhóm cũng thấy đế lót ly đan tay. Nếu nghệ nhân sẵn lòng, hãy hỏi về việc mua trực tiếp hoặc trải nghiệm có hướng dẫn. Tùy điều kiện thực tế.')}</p>
    <p className="note">{t('“May I watch?” in Vietnamese','“Tôi có thể xem không?” trong tiếng Anh')} <b>{t('Tôi có thể xem không?', 'May I watch?')}</b></p>
  </>
}
