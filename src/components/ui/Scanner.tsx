import { useEffect,useRef,useState } from 'react'
import { useTour } from './Tour'
import { message } from '../../state/api'

export function Scanner({submit,initial='',reward=false}:{submit:(code:string)=>Promise<void>;initial?:string;reward?:boolean}){
  const {locale,t}=useTour()
  const [code,setCode]=useState(initial)
  const [camera,open]=useState(false)
  const [busy,setBusy]=useState(false)
  const [error,setError]=useState('')
  const video=useRef<HTMLVideoElement>(null)
  useEffect(()=>{
    if(!camera) return
    let stream:MediaStream|undefined,stopped=false,timer:number
    const stop=()=>{stopped=true;clearTimeout(timer);stream?.getTracks().forEach(track=>track.stop())}
    async function start(){
      const {default:decode}=await import('jsqr')
      stream=await navigator.mediaDevices.getUserMedia({video:{facingMode:{ideal:'environment'}}})
      if(stopped){stop();return}
      const v=video.current!
      v.srcObject=stream
      await v.play()
      const canvas=document.createElement('canvas')
      const ctx=canvas.getContext('2d',{willReadFrequently:true})!
      function read(){
        if(stopped)return
        if(v.videoWidth){
          canvas.width=Math.min(v.videoWidth,800)
          canvas.height=canvas.width*v.videoHeight/v.videoWidth
          ctx.drawImage(v,0,0,canvas.width,canvas.height)
          const qr=decode(ctx.getImageData(0,0,canvas.width,canvas.height).data,canvas.width,canvas.height)
          if(qr){setCode(qr.data);open(false);return}
        }
        timer=window.setTimeout(read,250)
      }
      read()
    }
    start().catch(()=>{if(!stopped){open(false);setError('camera')}})
    return stop
  },[camera])
  return <form className="scanner" onSubmit={async e=>{
    e.preventDefault();open(false);setError('');setBusy(true)
    try {await submit(code.trim())}
    catch(err){setError(err instanceof Error?err.message:'invalid')}
    finally{setBusy(false)}
  }}>
    <button type="button" className="text" onClick={()=>{open(!camera);setError('')}}>{camera?t('Close camera','Đóng máy ảnh'):t('Scan QR with camera','Quét QR bằng máy ảnh')}</button>
    {camera&&<video ref={video} muted playsInline/>}
    <label>{reward?t('Reward code','Mã đổi quà'):t('Today’s station code or link','Mã hoặc liên kết của điểm hôm nay')}
      <input className="sensitive" autoComplete="off" required value={code} onChange={e=>setCode(e.target.value)}/></label>
    <button disabled={!code.trim()||busy} className="btn">{reward?t('Verify reward','Kiểm tra quà'):t('Verify check-in','Xác minh điểm đến')}</button>
    {error&&<p role="alert">{message(error,locale)}</p>}
  </form>
}
