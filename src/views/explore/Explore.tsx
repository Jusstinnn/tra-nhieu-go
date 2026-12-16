import {useEffect,useLayoutEffect,useRef,useState} from 'react'
import {Link} from 'react-router-dom'
import {Profile,useTour} from '../../components/ui/Tour'
import {StopPhoto} from '../../components/ui/StopPhoto'
import {missions} from '../../data/missions'
import {missionIds} from '../../state/types'
import type {MissionId} from '../../state/types'
import type {Village} from '../../components/map/village'

export function Explore(){
  const {t,locale,persona,progress,setRoute,completed,journey}=useTour()
  const [flat,mode]=useState(()=>matchMedia('(prefers-reduced-motion: reduce)').matches)
  const [error,fail]=useState(false)
  const [ready,loaded]=useState(false)
  const [selection,select]=useState<MissionId>()
  const holder=useRef<HTMLDivElement>(null)
  const preview=useRef<HTMLHeadingElement>(null)
  const scene=useRef<Village|null>(null)
  const order=progress.route||journey?.order||[...missionIds]
  const open=(id:MissionId)=>journey?.stations[id].active!==false
  const done=(id:MissionId)=>completed.includes(id)
  const remaining=order.filter(id=>open(id)&&!done(id))
  const next=remaining[0]
  const focused=selection||next||order[0]
  const m=missions[focused]
  const path=[completed.at(-1)||'bike',...remaining] as const
  const points=path.map(id=>id==='bike'?{x:48,y:48}:missions[id].mapPosition)
  const status=(id:MissionId)=>done(id)?t('Visited','Đã đến'):!open(id)?t('Closed','Tạm đóng'):id===next?t('Next','Tiếp theo'):t('To visit','Chưa đến')
  function choose(id:MissionId){select(id);scene.current?.focus(id)}
  useLayoutEffect(()=>{
    if(flat)return
    let active=true
    function fallback(){if(active){fail(true);mode(true)}}
    import('../../components/map/village').then(({create})=>{
      if(!active)return
      scene.current=create(holder.current!,choose,fallback)
      loaded(true)
    }).catch(fallback)
    return ()=>{active=false;scene.current?.dispose();scene.current=null;loaded(false)}
  },[flat])
  const signature=path.join(',')
  useEffect(()=>{scene.current?.route(points)},[signature,ready])
  useEffect(()=>{scene.current?.selectLandmark(focused)},[focused,ready])
  function move(id:MissionId,index:number){
    const rest=remaining.filter(x=>x!==id)
    rest.splice(index,0,id)
    setRoute([...rest,...order.filter(x=>!rest.includes(x))])
    select(undefined)
    scene.current?.reset()
  }
  return <>
    <div className="row"><h1>{t('Village map','Bản đồ làng')}</h1><Profile/></div>
    <p>{t('Illustrative paths only. Start at the proposed bicycle station. Tap a landmark or use the list to plan your visit.','Lối đi chỉ minh họa. Bắt đầu tại trạm xe đạp đề xuất. Chạm vào địa điểm hoặc dùng danh sách để lên lộ trình.')}</p>
    <div className="atlas">
      <div>
        <div className="row">
          <strong aria-live="polite">{completed.length}/4 • {next?t('Next','Tiếp theo')+' • '+missions[next].title[locale]:completed.length===4?t('Complete','Hoàn thành'):t('No open stops','Không có điểm mở')}</strong>
          <div className="control">
            {!flat&&<button onClick={()=>scene.current?.reset()}>{t('Reset view','Đặt lại góc nhìn')}</button>}
            <button aria-label={flat?t('Switch to 3D map','Chuyển sang bản đồ 3D'):t('Switch to 2D map','Chuyển sang bản đồ 2D')} onClick={()=>{mode(!flat);fail(false)}}>{flat?'3D':'2D'}</button>
          </div>
        </div>
        <div key={flat?'2d':'3d'} className={'terrain '+(flat?'flat':'')} ref={holder}>
          {flat?<svg viewBox="0 0 100 100" preserveAspectRatio="none" aria-hidden="true">
            <path fill="#69abb0" d="M0 51Q46 58 66 55T100 49V73Q73 81 54 79T0 70Z"/>
            <path d="M0 32L50 48 84 12M10 79L50 48 95 71" fill="none" stroke="#f7e6ae" strokeWidth="5"/>
            {points.slice(1).map((p,i)=><line key={i} x1={points[i].x} y1={points[i].y} x2={p.x} y2={p.y} stroke={i?'#355b46':'#ae3713'} strokeDasharray={i?'2 1':''} strokeWidth="1.4"/>)}
          </svg>:!ready&&<b>{t('Loading 3D village…','Đang tải làng 3D…')}</b>}
          <span className="bike">{t('Bike','Xe đạp')}</span>
          {missionIds.map(id=>{
            const {x,y}=missions[id].mapPosition
            return <button key={id} className={'marker '+(id===next?'next':'')} data-id={id} style={flat?{left:x+'%',top:y+'%'}:undefined}
              aria-label={missions[id].title[locale]+' • '+status(id)} aria-pressed={id===focused} onClick={()=>choose(id)}>
              <span className="pin-number">{done(id)?'✓':open(id)?remaining.indexOf(id)+1:'×'}</span>
              <span className="pin-label">{missions[id].title[locale]}</span>
            </button>
          })}
        </div>
        {error&&<p role="alert">{t('3D unavailable. Use 2D or retry 3D.','Không tải được 3D. Dùng 2D hoặc thử lại.')}</p>}
        {!flat&&<p className="hint">{t('Drag to rotate. Pinch or scroll to zoom. Pan with two fingers or right-drag.','Kéo để xoay. Chụm tay hoặc cuộn để thu phóng. Dùng hai ngón tay hoặc kéo chuột phải để di chuyển.')}</p>}
      </div>
      <aside aria-labelledby="selected-stop">
        <div className="row"><h2 id="selected-stop" tabIndex={-1} ref={preview} aria-live="polite">{m.title[locale]}</h2><StopPhoto id={focused} decorative/></div>
        <b>{status(focused)}</b>
        <p>{journey?.stations[focused].story[locale]||m.story[locale]}</p>
        {persona&&<p><b>{m.instructions[persona].activity[locale]}</b></p>}
        {journey?.stations[focused].info[locale]&&<p>{journey.stations[focused].info[locale]}</p>}
        <div className="actions">
          <Link className="btn" to={persona?'/mission/'+focused:'/start'} state={{stop:focused}}>{!persona?t('Choose explorer','Chọn nhân vật'):done(focused)||!open(focused)?t('View story','Xem câu chuyện'):t('Start activity','Bắt đầu hoạt động')}</Link>
          {remaining.includes(focused)&&next!==focused&&<button className="text" onClick={()=>move(focused,0)}>{t('Visit next','Chọn đi tiếp')}</button>}
        </div>
      </aside>
    </div>
    <div className="row"><h2>{t('Your route','Lộ trình của bạn')}</h2>
      {progress.route&&<button className="text" onClick={()=>{setRoute(null);select(undefined);scene.current?.reset()}}>{t('Use suggested order','Dùng thứ tự đề xuất')}</button>}
    </div>
    <p>{t('Choose any order. All four verified stops are required. Return to closed stops later.','Tùy chọn thứ tự. Cần xác minh đủ bốn điểm. Hãy quay lại điểm tạm đóng sau.')}</p>
    {[...remaining,...order.filter(x=>!remaining.includes(x))].map((id,i)=><div className="stop" key={id}>
      <span>{done(id)?'✓':open(id)?i+1:'×'}</span>
      <button className="pick" aria-pressed={id===focused} onClick={()=>{
        choose(id)
        requestAnimationFrame(()=>preview.current?.focus())
      }}>{missions[id].title[locale]}<small>{status(id)}</small></button>
      {remaining.includes(id)&&<div className="control">
        <button disabled={!i} aria-label={t('Move up ','Lên ')+missions[id].title[locale]} onClick={()=>move(id,i-1)}>↑</button>
        <button disabled={i===remaining.length-1} aria-label={t('Move down ','Xuống ')+missions[id].title[locale]} onClick={()=>move(id,i+1)}>↓</button>
      </div>}
    </div>)}
    {completed.length===4&&<Link className="btn" to="/finish">{t('View reward','Xem quà')}</Link>}
  </>
}
