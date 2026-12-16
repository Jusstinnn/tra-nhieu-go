import {useEffect,useRef,useState} from 'react'
import {Link,useLocation} from 'react-router-dom'
import {Art,Profile,useTour} from '../../components/ui/Tour'
import {EncounterChoiceArt,EncounterIllustration,Steps} from '../../components/learning/Steps'
import {Scanner} from '../../components/ui/Scanner'
import {StampArt} from '../../components/ui/StampArt'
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
  const advance=useRef(false)
  const checkInHeading=useRef<HTMLHeadingElement>(null)
  const stampHeading=useRef<HTMLHeadingElement>(null)
  const station=journey?.stations[id]
  const closed=station?.active===false
  const m=missions[id]
  const done=completed.includes(id)
  const task=persona&&m.instructions[persona]
  const learned=persona&&journey?.learned[id]===persona
  const next=(progress.route||journey?.order)?.find(s=>journey?.stations[s].active&&!completed.includes(s))
  useEffect(()=>{
    if(earned&&done)stampHeading.current?.focus()
    else if(learned&&advance.current)(done?stampHeading:checkInHeading).current?.focus()
    if(learned)advance.current=false
  },[earned,done,learned])
  async function learn(answer:number){
    if(busy)return
    wait(true);fail('')
    advance.current=true
    try{ await sync('learn',{id,persona,confirmed,answer}) }
    catch(e){ advance.current=false;fail(e instanceof Error?e.message:'offline') }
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
    {done&&<section className="stamp-reveal" data-fresh={earned} aria-labelledby="stamp-result">
      <StampArt id={id} collected/>
      <div>
        <div role="status">
          <h2 ref={stampHeading} tabIndex={-1} id="stamp-result">{earned?t('Stamp collected','Đã nhận dấu'):t('Already collected','Đã nhận')}</h2>
          <p><strong>{m.rewardName[locale]}</strong>{earned&&<b className="stamp-xp">+100 XP</b>}</p>
          <p>{completed.length}/4 {t('stamps collected','dấu đã nhận')}</p>
        </div>
        <div className="actions">
          {completed.length===4?<Link className="btn" to="/finish">{t('View reward','Xem quà')}</Link>:next&&<Link className="btn" to={'/mission/'+next}>{t('Next encounter','Khám phá điểm tiếp theo')}</Link>}
          <Link className="text" to="/passport">{t('View passport','Xem hộ chiếu')}</Link>
        </div>
      </div>
    </section>}
    {!done&&closed&&<p className="note" role="status">{t('Station closed. Choose another stop.','Điểm đang đóng. Chọn điểm khác.')}</p>}
    {!done&&!closed&&!task&&<Link className="btn" to="/start" state={{stop:id,query:search}}>{t('Choose your explorer','Chọn nhân vật')}</Link>}
    {task&&persona&&!closed&&(!done||!learned)&&<section className="encounter" aria-labelledby="encounter-title">
      <div className="encounter-visual">
        <EncounterIllustration m={m} locale={locale} persona={persona}/>
        <p>{task.activity[locale]}</p>
        {id==='palms'&&persona==='craft_explorer'&&<small>{t('Regional use of palm leaves, pending local confirmation.','Cách dùng lá dừa nước trong khu vực, đang chờ xác nhận tại địa phương.')}</small>}
      </div>
      <div className="encounter-panel">
        {!learned?<h2 id="encounter-title">{task.question[locale]}</h2>:
          <h2 ref={checkInHeading} tabIndex={-1} id="encounter-title">{t('Observation complete','Đã hoàn thành quan sát')}</h2>}
        {station?.info[locale]&&<p>{station.info[locale]}</p>}
        {!learned?<>
          <p className="note">{m.safety[locale]} {t('Use the drawings instead of handling materials. Only practise when invited and supervised by the artisan.','Có thể làm qua hình vẽ. Chỉ thực hành khi được nghệ nhân mời và giám sát.')}</p>
          <label className="ack"><input type="checkbox" checked={confirmed} onChange={e=>confirm(e.target.checked)}/>{t('I finished the activity on screen or at the station.','Tôi đã hoàn thành hoạt động trên màn hình hoặc tại điểm.')}</label>
          <div className="answers encounter-answers">{task.choices.map((c,i)=><button key={i} disabled={!station||!confirmed} aria-disabled={busy||undefined} onClick={()=>learn(i)}>
            <EncounterChoiceArt id={id} persona={persona} index={i}/>
            {c[locale]}
          </button>)}</div>
          {error&&<p role="alert">{message(error,locale)} {error==='retry'&&task.explanation[locale]}</p>}
        </>:<>
          <p role="status">{task.explanation[locale]}</p>
          <p>{t('Scan the station QR or enter today’s code below. A shared code does not prove physical presence.','Quét QR tại điểm hoặc nhập mã hôm nay. Mã có thể chia sẻ nên không chứng minh bạn đã có mặt.')}</p>
          <Scanner submit={scan} initial={initial}/>
        </>}
      </div>
    </section>}
    {station?.info[locale]&&(done||closed||!task)&&<p>{station.info[locale]}</p>}
    <div className="mission-resources">
      <details open={done||closed}>
        <summary>{t('Village story','Câu chuyện của làng')}</summary>
        <article>
          <Art id={id}/>
          <p>{station?.story[locale]||m.story[locale]}</p>
          {id==='palms'&&<a className="text" href="https://www.nparks.gov.sg/florafaunaweb/flora/2/6/2658">{t('Leaf uses • NParks','Công dụng của lá • NParks')}</a>}
        </article>
      </details>
      <details className="craft-guide">
        <summary>{id==='palms'?t('Explore the illustrations','Khám phá qua hình minh họa'):t('Explore the craft','Tìm hiểu nghề thủ công')}</summary>
        <Steps m={m} locale={locale}/>
        {id==='palms'&&<p>{t('The roof illustration shows a regional use of palm leaves. The team is still checking whether it is practised locally.','Hình mái nhà minh họa một cách dùng lá dừa nước trong khu vực. Nhóm vẫn đang tìm hiểu xem cách này có được áp dụng tại địa phương hay không.')}</p>}
      </details>
      <details><summary>{t('Ask permission','Xin phép')}</summary>
        <p>{m.safety[locale]}</p>
        <p>May I try making this? / Tôi có thể thử làm món này không?</p>
        <p>May I take a photograph? / Tôi có thể chụp ảnh không?</p>
        <p>Could you show me how this works? / Bạn có thể chỉ cho tôi cách làm được không?</p>
        <p>Thank you for sharing your craft. / Cảm ơn bạn đã chia sẻ về nghề của mình.</p>
        <small>{t('Translations pending local review.','Bản dịch chờ người địa phương kiểm tra.')}</small>
      </details>
    </div>
    <div className="actions">
      <Link className="text" to="/explore">{t('Village map','Bản đồ làng')}</Link>
      {!done&&<Link className="text" to="/passport">{t('View passport','Xem hộ chiếu')}</Link>}
    </div>
  </>
}
