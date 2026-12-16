import {useId,useState} from 'react'
import type { Mission,Locale,Persona } from '../../state/types'

const observations = {
  nets: {step: 2, feature: {en:'The repaired opening',vi:'Mắt lưới đã vá'}, text: {en:'The highlighted knot joins the repair to the edge of an existing opening.',vi:'Nút thắt được tô màu nối phần vá với mép mắt lưới còn nguyên.'}},
  mats: {step: 1, feature: {en:'A strip crossing',vi:'Vị trí các sợi đan giao nhau'}, text: {en:'Follow a gold strip. It covers one coloured row, then passes beneath the next.',vi:'Dõi theo một sợi màu vàng. Sợi nằm trên một hàng màu rồi luồn xuống dưới hàng tiếp theo.'}},
  boats: {step: 2, feature: {en:'The circular rim',vi:'Vành thúng tròn'}, text: {en:'The opening looks oval from this angle. Follow the same rim all the way around to see how it meets the curved hull.',vi:'Từ góc này, miệng thúng trông như hình bầu dục. Dõi theo cả vòng để thấy vành nối với thân thúng cong.'}},
  palms: {step: 2, feature: {en:'Overlapping leaf rows',vi:'Các hàng lá xếp chồng'}, text: {en:'In this regional roofing example, each row covers the upper edge of the row below.',vi:'Trong ví dụ lợp mái của khu vực này, mỗi hàng lá phủ lên mép trên của hàng bên dưới.'}},
}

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

const encounterArt={
  nets:{
    sightseer:{step:2,en:'Coloured strands cross around a row of diamond-shaped openings.',vi:'Các sợi màu đan chéo quanh một hàng mắt lưới hình thoi.'},
    craft_explorer:{step:0,en:'A red strand loops around a green strand at the marked knot.',vi:'Sợi đỏ vòng quanh sợi xanh tại nút thắt được đánh dấu.'},
  },
  mats:{
    sightseer:{step:2,en:'Red and green rows interrupt the pale weave to make contrasting stripes.',vi:'Các hàng đỏ và xanh xen giữa những sợi màu nhạt tạo thành sọc tương phản.'},
    craft_explorer:{step:1,en:'A pale strip crosses two rows, passing over one and beneath the other.',vi:'Một sợi màu nhạt luồn qua hai hàng, nằm trên hàng này rồi dưới hàng kia.'},
  },
  boats:{
    sightseer:{step:2,en:'The broad rim runs all the way around the bowl-shaped boat.',vi:'Vành rộng chạy quanh toàn bộ thân thuyền hình lòng chảo.'},
    craft_explorer:{step:0,en:'Thin bamboo strips cross to form a woven sheet for the hull.',vi:'Các nan tre mỏng đan chéo thành tấm đan để làm thân thuyền.'},
  },
  palms:{
    sightseer:{step:0,en:'Long palm fronds curve over the edge of the channel.',vi:'Những tàu lá dừa nước dài uốn cong trên mép dòng nước.'},
    craft_explorer:{step:2,en:'Each row of dried leaves overlaps the upper edge of the row below.',vi:'Mỗi hàng lá khô phủ lên mép trên của hàng bên dưới.'},
  },
}

export function EncounterIllustration({m,locale,persona}:{m:Mission;locale:Locale;persona:Persona}){
  const art=encounterArt[m.id][persona]
  return <svg className="encounter-diagram" viewBox="0 0 120 94" fill="none" stroke={teal} strokeWidth="4" strokeLinejoin="round" role="img" aria-label={art[locale]}>{drawing(m.id,art.step)}</svg>
}

export function EncounterChoiceArt({id,persona,index}:{id:Mission['id'];persona:Persona;index:number}){
  const sightseer=persona==='sightseer'
  if((id==='mats'&&sightseer)||(id==='boats'&&!sightseer))return null
  let copy
  if(id==='nets'){
    copy=sightseer&&!index?<path d="M20 24h80M20 46h80M20 68h80" stroke={clay} strokeWidth="13"/>:
      !sightseer&&index?<><circle cx="44" cy="47" r="13" fill={clay}/><circle cx="76" cy="47" r="13" fill={gold}/></>:drawing(id,sightseer?2:0)
  }else if(id==='mats'){
    copy=index?drawing(id,1):<path d="M24 37h72M24 47h72M24 57h72" stroke={gold} strokeWidth="8"/>
  }else if(id==='boats'){
    copy=index?<circle cx="60" cy="47" r="34" fill={gold}/>:<path d="M8 47q52-42 104 0Q60 89 8 47Z" fill={gold}/>
  }else{
    copy=sightseer&&!index?drawing(id,0):!sightseer&&index?drawing(id,2):drawing('nets',sightseer?2:0)
  }
  return <svg viewBox="0 0 120 94" fill="none" stroke={teal} strokeWidth="4" strokeLinejoin="round" aria-hidden="true">{copy}</svg>
}

export function Steps({m,locale}:{m:Mission;locale:Locale}){
  const observation=observations[m.id]
  const [revealed,reveal]=useState(false)
  const observationId=useId()
  return <>
    <ol className="steps">{m.steps.map((step,i)=>{
      const illustration=<svg viewBox="0 0 120 94" fill="none" stroke={teal} strokeWidth="4" strokeLinejoin="round" role="img" aria-label={step[locale]}>{drawing(m.id,i)}</svg>
      return <li key={i}>{i===observation.step?<button type="button" className="observe" aria-expanded={revealed} aria-controls={observationId} onClick={()=>reveal(!revealed)}>
        {illustration}<span>{locale==='en'?'Look closer':'Quan sát kỹ hơn'} · {observation.feature[locale]}</span>
      </button>:<>{illustration}{step[locale]}</>}</li>
    })}</ol>
    <div id={observationId} aria-live="polite">{revealed&&<p className="observation">{observation.text[locale]}</p>}</div>
  </>
}
