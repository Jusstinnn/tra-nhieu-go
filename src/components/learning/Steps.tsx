import {useState} from 'react'
import type {Mission,Locale,Localized,MissionId,Persona} from '../../state/types'

const teal='#226866',clay='#bb502b',gold='#e4ae55'
function drawing(id:string,i:number){
  const lines=Array.from({length:5},(_,n)=>n*15+20)
  if(id==='nets') return <>
    <path d="M12 48 45 15 78 48 111 15M12 48l33 33 33-33 33 33" stroke={teal}/>
    <path d={['M12 12Q65 30 44 33T45 15L77 6','M45 15L78 48 45 81','M45 15L78 48 45 81 12 48Z'][i]} stroke={clay}/>
    <circle cx={i?78:45} cy={i?48:15} r="6" fill={gold}/>
  </>
  if(id==='mats'||(id==='boats'&&!i)) return <>
    {lines.map(x=><path key={x} d={'M'+(x+10)+' 12l'+(id==='mats'&&!i?x/3-15:0)+' 68'} stroke={gold} strokeWidth="9"/>)}
    {(id==='boats'||i>0)&&lines.slice(0,i===1?2:5).map((y,n)=><g key={y}>
      <path d={'M18 '+y+'h84'} stroke={n%2?teal:clay} strokeWidth="8"/>
      <path d={'M25 '+y+'h72'} stroke={gold} strokeWidth="10" strokeDasharray="10 20" strokeDashoffset={n%2?15:0}/>
    </g>)}
  </>
  if(id==='boats') return <>
    <path d="M10 34Q60 6 110 34Q106 78 60 78T10 34Z" fill={gold}/>
    <path d="M10 34Q60 61 110 34M17 54Q60 77 103 54M35 44Q37 67 50 76M85 44Q83 67 70 76"/>
    {i===2&&<ellipse cx="60" cy="34" rx="51" ry="15" stroke={clay} strokeWidth="8"/>}
  </>
  if(i===2) return <>{[0,1,2].map(n=><path key={n} transform={'translate(0 '+-n*16+')'} d="M9 77L30 52H91L112 77H9M40 52L32 77M60 52V77M80 52L88 77" fill={gold}/>)}</>
  return <>
    <path d="M10 64Q30 57 60 64T110 64M9 79H108" stroke="#418eaa"/>
    <path d="M29 61Q19 5 108 17Q53 46 29 61M29 61Q34 23 8 15Q7 41 29 61" fill="#8aaf62"/>
    {i===1&&<path d="M47 55Q61 42 80 55L95 46V64L80 55Q61 68 47 55Z" fill={clay}/>}
  </>
}
function Diagram({id,index}:{id:MissionId;index:number}){
  return <svg viewBox="0 0 120 94" fill="none" stroke={teal} strokeWidth="4" strokeLinejoin="round" aria-hidden="true">{drawing(id,index)}</svg>
}

export function Steps({m,locale}:{m:Mission;locale:Locale}){
  return <ol className="steps">{m.steps.map((step,i)=><li key={i}>
    <Diagram id={m.id} index={i}/>{step[locale]}</li>)}</ol>
}

const clues:Record<MissionId,{index:number;prompt:Localized;reveal:Localized}>={
  nets:{index:2,prompt:{en:'Find the drawing where a knot closes the gap.',vi:'Tìm hình có nút thắt vá chỗ rách.'},reveal:{en:'A repair joins the loose ends to the mesh around the gap.',vi:'Nút vá nối các đầu dây lỏng với mắt lưới quanh chỗ rách.'}},
  mats:{index:1,prompt:{en:'Find the mat with just two coloured rows woven so far.',vi:'Tìm hình tấm chiếu mới dệt được hai hàng màu.'},reveal:{en:'The crossing pattern begins with fibres passing over and under.',vi:'Hoa văn bắt đầu từ những sợi cói luồn lên xuống qua nhau.'}},
  boats:{index:2,prompt:{en:'Find the boat with a rim around its opening.',vi:'Tìm thuyền thúng có vành quanh miệng.'},reveal:{en:'The rim holds the round shape of the woven hull.',vi:'Vành giữ dáng tròn của thân thúng đan.'}},
  palms:{index:1,prompt:{en:'Find where a young fish shelters near the bank.',vi:'Tìm chỗ cá con trú ẩn gần bờ.'},reveal:{en:'The river edge is where residents described young fish finding shelter.',vi:'Người dân kể rằng cá con tìm nơi trú ẩn ở ven sông.'}},
}

export function FieldActivity({m,locale,persona}:{m:Mission;locale:Locale;persona:Persona}){
  const [count,setCount]=useState(0)
  const [retry,setRetry]=useState(false)
  const t=(en:string,vi:string)=>locale==='en'?en:vi
  const sequence=persona==='craft_explorer'
  const clue=clues[m.id]
  const goal=sequence?m.steps.length:1
  const finished=count===goal
  const prompt=sequence
    ? m.id==='palms'
      ? t('Start with shade at the riverbank, then choose the fish shelter and the roof covering.','Bắt đầu từ bóng mát ven sông, rồi chọn nơi cá trú ẩn và hình mái lợp.')
      : t('Tap the three drawings in the order the craft takes shape.','Chọn ba hình theo thứ tự thực hiện.')
    : clue.prompt[locale]

  function pick(index:number){
    if(finished||(sequence&&index<count))return
    const correct=index===(sequence?count:clue.index)
    if(correct)setCount(count+1)
    setRetry(!correct)
  }

  return <section className="field-activity" aria-labelledby="field-activity-title">
    <h3 id="field-activity-title">{sequence?t('Put the drawings in order','Xếp hình theo thứ tự'):t('Spot the detail','Tìm chi tiết')}</h3>
    <p>{prompt}</p>
    <div className="field-choices">
      {[1,2,0].map(index=>{
        const chosen=sequence?index<count:finished&&index===clue.index
        return <button type="button" key={index} className="field-choice" onClick={()=>pick(index)}
          aria-disabled={chosen||finished} data-chosen={chosen||undefined}>
          <Diagram id={m.id} index={index}/>
          {m.steps[index][locale]}
          {chosen&&<small>{sequence?index+1:t('Found','Đã tìm thấy')}</small>}
        </button>
      })}
    </div>
    <p className="field-feedback" role="status">
      {finished
        ? sequence?t('Sequence complete.','Đã xếp đúng thứ tự.'):clue.reveal[locale]
        : retry?t('Try another drawing.','Hãy thử chọn hình khác.')
        : sequence?t('In order','Đúng thứ tự')+` ${count}/${goal}`:null}
    </p>
    {finished&&<button type="button" className="text" onClick={()=>{setCount(0);setRetry(false)}}>{t('Play again','Chơi lại')}</button>}
  </section>
}
