import {useState} from 'react'
import {Link,useLocation} from 'react-router-dom'
import {Art,Profile,useTour} from '../../components/ui/Tour'
import {Steps} from '../../components/learning/Steps'
import {Scanner} from '../../components/ui/Scanner'
import {missions} from '../../data/missions'
import {message} from '../../state/api'
import type {MissionId} from '../../state/types'

export function Mission({id}:{id:MissionId}){
  const {journey,progress,completed,persona,locale,t,sync}=useTour()
  const {search}=useLocation()
  const initial=new URLSearchParams(search).get('code')||''
  const [confirmed,confirm]=useState(false)
  const [busy,wait]=useState(false)
  const [error,fail]=useState('')
  const [earned,award]=useState(false)
  const station=journey?.stations[id]
  const m=missions[id]
  const done=completed.includes(id)
  const task=persona&&m.instructions[persona]
  const learned=persona&&journey?.learned[id]===persona
  const next=(progress.route||journey?.order)?.find(s=>journey?.stations[s].active&&!completed.includes(s))
  async function learn(answer:number){
    wait(true);fail('')
    try{ await sync('learn',{id,persona,confirmed,answer}) }
    catch(e){ fail(e instanceof Error?e.message:'offline') }
    finally{wait(false)}
  }
  async function scan(value:string){
    if(value.startsWith('http')){
      if(!URL.canParse(value))throw Error('code')
      const link=new URL(value)
      const [path,query]=link.hash.split('?')
      if(link.origin!==location.origin||path!=='#/mission/'+id)throw Error('code')
      value=new URLSearchParams(query).get('code')||''
    }
    const result=await sync('scan',{id,persona,code:value.toUpperCase()})
    award(result.earned)
  }
  return <>
    <div className="row"><h1>{m.title[locale]}</h1><Profile/></div>
    <section className="village-voices" aria-labelledby="village-voices-title">
      {/* Publish resident media after local review of the transcript, translation, captions, credit, consent record and fallback text. */}
      <div>
        <h2 id="village-voices-title">{t('Village voices','Tiếng nói người dân')}</h2>
        <p>{t('Resident stories will be added after local review.','Câu chuyện của người dân sẽ được bổ sung sau khi được địa phương xem xét.')}</p>
      </div>
      <p><strong>{t('Fieldwork summary','Tóm tắt khảo sát thực địa')}</strong><br/>{m.context[locale]}</p>
    </section>
    <div className="split mission">
      <article>
        <Art id={id}/>
        <p>{station?.story[locale]||m.story[locale]}</p>
        {id==='palms'&&<a className="text" href="https://www.nparks.gov.sg/florafaunaweb/flora/2/6/2658">{t('Leaf uses • NParks','Công dụng của lá • NParks')}</a>}
      </article>
      <section>
        <details className="craft-guide">
          <summary>{id==='palms'?t('Explore the illustrations','Khám phá qua hình minh họa'):t('Explore the craft','Tìm hiểu nghề thủ công')}</summary>
          <Steps m={m} locale={locale}/>
          {id==='palms'&&<p>{t('The roof illustration shows a regional use of palm leaves. The team is still checking whether it is practised locally.','Hình mái nhà minh họa một cách dùng lá dừa nước trong khu vực. Nhóm vẫn đang tìm hiểu xem cách này có được áp dụng tại địa phương hay không.')}</p>}
        </details>
        {station?.info[locale]&&<p>{station.info[locale]}</p>}
        {!task?<Link className="btn" to="/start" state={{stop:id,query:search}}>{t('Choose your explorer','Chọn nhân vật')}</Link>:<>
          <p><b>{task.activity[locale]}</b></p>
          <p className="note">{m.safety[locale]} {t('Use the drawings instead of handling materials. Only practise when invited and supervised by the artisan.','Có thể làm qua hình vẽ. Chỉ thực hành khi được nghệ nhân mời và giám sát.')}</p>
          <details><summary>{t('Ask permission','Xin phép')}</summary>
            <p>May I try making this? / Tôi có thể thử làm món này không?</p>
            <p>May I take a photograph? / Tôi có thể chụp ảnh không?</p>
            <p>Could you show me how this works? / Bạn có thể chỉ cho tôi cách làm được không?</p>
            <p>Thank you for sharing your craft. / Cảm ơn bạn đã chia sẻ về nghề của mình.</p>
            <small>{t('Translations pending local review.','Bản dịch chờ người địa phương kiểm tra.')}</small>
          </details>
          {station&&!station.active?<p>{t('Station closed. Choose another stop.','Điểm đang đóng. Chọn điểm khác.')}</p>:
          !learned?<>
            <label className="ack"><input type="checkbox" checked={confirmed} onChange={e=>confirm(e.target.checked)}/>{t('I finished the activity on screen or at the station.','Tôi đã hoàn thành hoạt động trên màn hình hoặc tại điểm.')}</label>
            <h3>{task.question[locale]}</h3>
            <div className="answers">{task.choices.map((c,i)=><button key={i} disabled={!station||!confirmed||busy} onClick={()=>learn(i)}>{c[locale]}</button>)}</div>
            {error&&<p role="alert">{message(error,locale)} {error==='retry'&&task.explanation[locale]}</p>}
          </>:<>
            <p role="status"><b>{t('Correct!','Chính xác!')}</b> {task.explanation[locale]}</p>
            {!done&&<>
              <p>{t('Scan the station QR or enter today’s code below. A shared code does not prove physical presence.','Quét QR tại điểm hoặc nhập mã hôm nay. Mã có thể chia sẻ nên không chứng minh bạn đã có mặt.')}</p>
              <Scanner submit={scan} initial={initial}/>
            </>}
          </>}
        </>}
        {done&&<div className="reward" role="status"><b>{earned?'+100 XP':t('Already collected','Đã nhận')} • {m.rewardName[locale]} • {completed.length}/4</b></div>}
        <div className="actions">
          {completed.length===4?<Link className="btn" to="/finish">{t('View reward','Xem quà')}</Link>:done&&next&&<Link className="btn" to={'/mission/'+next}>{t('Next','Tiếp theo')} • {missions[next].title[locale]}</Link>}
          <Link className="text" to="/explore">{t('Village map','Bản đồ làng')}</Link>
          <Link className="text" to="/passport">{t('View passport','Xem hộ chiếu')}</Link>
        </div>
      </section>
    </div>
  </>
}
