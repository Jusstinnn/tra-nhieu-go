import {useId,useState} from 'react'
import type { Mission,Locale } from '../../state/types'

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
