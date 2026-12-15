import {useEffect,useState} from 'react'
import {useParams} from 'react-router-dom'
import {QRCodeSVG} from 'qrcode.react'
import {missions} from '../../data/missions'
import {message,request} from '../../state/api'
import {missionIds} from '../../state/types'
import type {MissionId,Settings} from '../../state/types'
import {useTour} from '../../components/ui/Tour'
import {Scanner} from '../../components/ui/Scanner'

type Screen={active:boolean;date:string;code:string|null;demo:boolean}
export function Display(){
  const {id}=useParams()
  const {locale,t,setLocale}=useTour()
  const station=missionIds.find(s=>s===id)
  const [screen,show]=useState<Screen>()
  const [error,fail]=useState('')
  useEffect(()=>{
    let scope=new URLSearchParams(location.hash.split('?')[1]).get('scope')
    let stopped=false,timer:number,seq=0
    async function update(){
      const n=++seq
      clearTimeout(timer)
      try{
        const data=await request<Screen>('display',{id,scope})
        if(stopped||n!==seq)return
        if(scope)history.replaceState(history.state,'',location.hash.split('?')[0])
        scope=null
        show(data);fail('')
      }catch(e){
        if(stopped||n!==seq)return
        show(undefined);fail(e instanceof Error?e.message:'offline')
      }
      const untilTomorrow=86400000-((Date.now()+7*3600000)%86400000)
      timer=window.setTimeout(update,Math.min(60000,untilTomorrow+100))
    }
    const events=['online','offline','focus','visibilitychange','pageshow']
    for(const e of events)window.addEventListener(e,update)
    timer=window.setTimeout(update,0)
    return ()=>{stopped=true;clearTimeout(timer);for(const e of events)window.removeEventListener(e,update)}
  },[id])
  return <main className="wrap center display">
    <b>Tra Nhieu GO • {screen?.demo?'DEMO':t('Station','Điểm đến')}</b>
    <h1>{station&&missions[station].title[locale]}</h1>
    {screen?<><p>{t('Online • Valid today','Đã kết nối • Có hiệu lực hôm nay')} • {screen.date} (UTC+7)</p>
      {screen.code?<div className="sensitive">
        <QRCodeSVG value={location.origin+'/#/mission/'+id+'?code='+screen.code} size={380} marginSize={4} level="M"/>
        <code>{screen.code}</code>
      </div>:<h2>{t('Closed','Tạm đóng')}</h2>}
      <p>{t('Finish the activity, then scan or type the code.','Hoàn thành hoạt động rồi quét hoặc nhập mã.')}</p>
    </>:<p role="status">{error?message(error,locale):t('Connecting…','Đang kết nối…')}</p>}
    <button className="text" onClick={()=>setLocale(locale==='en'?'vi':'en')}>{locale==='en'?'Tiếng Việt':'English'}</button>
  </main>
}

type Check={claimed:number|null;expires:number;valid:boolean;token:string}
export function Admin(){
  const {locale,t,refresh}=useTour()
  const [data,set]=useState<Settings>()
  const [error,fail]=useState('')
  const [saved,mark]=useState(false)
  const [pair,setPair]=useState<{id:MissionId;url:string}>()
  const [check,verify]=useState<Check>()
  const [busy,wait]=useState(false)
  useEffect(()=>{request<Settings>('admin').then(set).catch(()=>{})},[])
  async function run(fn:()=>Promise<void>){
    fail('');wait(true);mark(false)
    try{await fn()}
    catch(e){
      if(e instanceof Error&&e.message==='denied'){set(undefined);setPair(undefined);verify(undefined)}
      fail(e instanceof Error?e.message:'offline')
    }finally{wait(false)}
  }
  function display(id:MissionId,rotate=false){
    if(rotate&&!confirm(t('Invalidate current station links and code?','Hủy liên kết và mã hiện tại của điểm?')))return
    run(async()=>{
      const {scope}=await request<{scope:string}>(rotate?'rotate':'pair',{id})
      setPair({id,url:location.origin+'/#/display/'+id+'?scope='+scope})
    })
  }
  function move(i:number,d:number){
    const order=[...data!.order]
    order.splice(i+d,0,...order.splice(i,1))
    set({...data!,order});mark(false)
  }
  return <section className="admin">
    <div className="row"><h1>{t('Coordinator','Điều phối viên')}</h1>
      {data&&<button className="text" onClick={()=>run(async()=>{await request('logout');set(undefined);setPair(undefined);verify(undefined)})}>{t('Sign out','Đăng xuất')}</button>}
    </div>
    {error&&<p role="alert">{message(error,locale)}</p>}
    {!data?<form onSubmit={e=>{
      e.preventDefault()
      const password=new FormData(e.currentTarget).get('password')
      run(async()=>{await request('login',{password});set(await request('admin'))})
    }}>
      <label>{t('Access key','Khóa truy cập')}<input required name="password" type="password" autoComplete="current-password"/></label>
      <button className="btn" disabled={busy}>{t('Sign in','Đăng nhập')}</button>
    </form>:<>
      <section className="note">
        <h2>{t('Reward desk','Quầy đổi quà')}</h2>
        <Scanner reward submit={async token=>{verify(undefined);verify({...await request<Check>('inspect',{token}),token})}}/>
        {check&&<div role="status"><p>{check.claimed?t('Redeemed','Đã đổi quà'):check.valid?t('Eligible • Expires','Đủ điều kiện • Hết hạn'):t('Expired','Đã hết hạn')} • {new Date(check.claimed||check.expires).toLocaleString(locale)}</p>
          {check.valid&&<button className="btn" disabled={busy} onClick={()=>run(async()=>{
            const result=await request<Check>('claim',{token:check.token})
            verify({...result,token:''})
          })}>{t('Confirm redemption','Xác nhận đổi quà')}</button>}</div>}
      </section>
      <div className="row"><h2>{t('Suggested order','Thứ tự đề xuất')}</h2>
        <button className="btn" disabled={busy} onClick={()=>run(async()=>{set(await request('save',data));mark(true);refresh()})}>{t('Save changes','Lưu thay đổi')}</button>
      </div>
      {saved&&<p role="status">{t('Saved','Đã lưu')}</p>}
      <p>{t('Save availability and bilingual edits together. Leave both fields blank for defaults. Pair only trusted displays.','Lưu trạng thái và nội dung song ngữ cùng lúc. Để trống cả hai ô để dùng mặc định. Chỉ ghép nối màn hình tin cậy.')}</p>
      {data.order.map((id,i)=>{
        const s=data.stations[id]
        const change=(patch:Partial<typeof s>)=>{set({...data,stations:{...data.stations,[id]:{...s,...patch}}});mark(false)}
        return <article key={id}>
          <div className="row"><h3>{i+1}. {missions[id].title[locale]}</h3>
            <div className="control">
              <label><input type="checkbox" checked={s.active} onChange={e=>change({active:e.target.checked})}/>{t('Open','Mở')}</label>
              <button disabled={!i} aria-label={t('Move up','Lên')} onClick={()=>move(i,-1)}>↑</button>
              <button disabled={i===3} aria-label={t('Move down','Xuống')} onClick={()=>move(i,1)}>↓</button>
              <button onClick={()=>display(id)}>{t('Pair display','Ghép nối')}</button>
            </div>
          </div>
          {pair?.id===id&&<section className="sensitive">
            <p>{t('Private link. Open on the station device only.','Liên kết riêng. Chỉ mở trên thiết bị tại điểm.')}</p>
            <input readOnly aria-label={t('Private link','Liên kết riêng')} value={pair.url} onFocus={e=>e.target.select()}/>
            <a className="text" target="_blank" rel="noreferrer" href={pair.url}>{t('Open display','Mở màn hình')}</a>
            <button className="text" onClick={()=>display(id,true)}>{t('Revoke and replace','Thu hồi và thay mới')}</button>
          </section>}
          <details><summary>{t('Edit information','Sửa thông tin')}</summary>
            {(['info','story'] as const).map(k=><div key={k} className="split">{(['en','vi'] as const).map(l=><label key={l}>
              {k==='info'?t('Visitor notes','Ghi chú'):t('Story','Câu chuyện')} ({l.toUpperCase()})
              <textarea maxLength={500} value={s[k][l]} placeholder={k==='story'?missions[id].story[l]:''} onChange={e=>change({[k]:{...s[k],[l]:e.target.value}})}/>
            </label>)}</div>)}
          </details>
        </article>
      })}
    </>}
  </section>
}
