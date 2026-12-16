import type {Localized,MissionId} from '../../state/types'
import {useTour} from './Tour'

const photos:Record<MissionId,{file:string;alt:Localized}>={
  nets:{file:'thu-bon-lift-net.jpg',alt:{en:'A fishing lift net raised over the Thu Bồn River in Duy Vinh',vi:'Vó đánh cá được kéo lên trên sông Thu Bồn ở Duy Vinh'}},
  mats:{file:'woven-fans.jpg',alt:{en:'Three woven fans with red, blue and yellow bands',vi:'Ba chiếc quạt đan có các dải màu đỏ, xanh và vàng'}},
  boats:{file:'basket-boat-rim.jpg',alt:{en:'The round rim and woven interior of a basket boat',vi:'Vành tròn và mặt đan bên trong thuyền thúng'}},
  palms:{file:'tra-nhieu-nipa-palms.jpg',alt:{en:'A wooden bridge among nipa palms in Trà Nhiêu',vi:'Cầu gỗ giữa rừng dừa nước Trà Nhiêu'}},
}

export function StopPhoto({id,decorative=false}:{id:MissionId;decorative?:boolean}){
  const {locale}=useTour()
  return <img className="stop-photo" src={'/photos/'+photos[id].file}
    alt={decorative?'':photos[id].alt[locale]} loading="lazy" decoding="async"/>
}

export function PhotoCredits(){
  const {t}=useTour()
  return <details className="photo-credits">
    <summary>{t('Photo credits','Nguồn ảnh')}</summary>
    <p>{t('Basket boats and woven fans: project fieldwork.','Thuyền thúng và quạt đan: ảnh thực địa của nhóm.')}</p>
    <p>
      <a href="https://commons.wikimedia.org/wiki/File:Thu_Bon_River_in_Duy_Vinh.jpg">{t('Thu Bồn River in Duy Vinh','Sông Thu Bồn ở Duy Vinh')}</a>
      {' · '}
      <a href="https://commons.wikimedia.org/wiki/File:Tra_Nhieu_Nipa_Palm_Forest_5.jpg">{t('Trà Nhiêu nipa palm forest','Rừng dừa nước Trà Nhiêu')}</a>
      {' · Christophe95, Wikimedia Commons · '}
      <a href="https://creativecommons.org/licenses/by-sa/4.0/">CC BY-SA 4.0</a>
      {' · '}{t('Resized. Card layouts crop the images.','Ảnh đã được thu nhỏ và cắt khung khi hiển thị trên thẻ.')}
    </p>
  </details>
}
