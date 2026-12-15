import { createContext, useContext, useEffect, useRef, useState } from 'react'
import type { ReactNode } from 'react'
import { empty, restore, storageKey } from './progress'
import { request } from './api'
import type { Journey, Locale, MissionId, Persona } from './types'

function load() {
  try { return restore(localStorage.getItem(storageKey)) }
  catch { return empty }
}
function useStore(){
  const [prefs,update]=useState(load)
  const [saving,setSaving]=useState(true)
  const [journey,setJourney]=useState<Journey>()
  const [offline,setOffline]=useState(false)
  const sequence=useRef(0)
  const busy=useRef(false)
  useEffect(()=>{
    try { localStorage.setItem(storageKey,JSON.stringify(prefs)) }
    catch { setSaving(false) }
  },[prefs])
  async function sync(action='state',params:object={}){
    const id=++sequence.current
    busy.current=true
    try{
      const current=await request<Journey>(action,params)
      if(sequence.current===id){setJourney(current);setOffline(false)}
      return current
    }finally{ if(sequence.current===id) busy.current=false }
  }
  function refresh(){
    if(!busy.current && !document.hidden) void sync().catch(()=>setOffline(true))
  }
  useEffect(()=>{
    refresh()
    const poll=setInterval(refresh,60000)
    for(const event of ['online','focus','pageshow','visibilitychange']) window.addEventListener(event,refresh)
    return ()=>{
      clearInterval(poll)
      for(const event of ['online','focus','pageshow','visibilitychange']) window.removeEventListener(event,refresh)
    }
  },[])
  return {
    progress:{...prefs,completed:journey?.completed??[]},journey,saving,sync,offline,refresh,
    setLocale:(locale:Locale)=>update(p=>({...p,locale})),
    setPersona:(persona:Persona)=>update(p=>({...p,persona})),
    setRoute:(route:MissionId[]|null)=>update(p=>({...p,route})),
    resetJourney:async()=>{await sync('reset');update(p=>({...empty,locale:p.locale}))}
  }
}
const Context=createContext<ReturnType<typeof useStore>|null>(null)
export function ProgressProvider({children}:{children:ReactNode}){
  const store=useStore()
  return <Context.Provider value={store}>{children}</Context.Provider>
}
export function useProgress(){
  const store=useContext(Context)
  if(!store) throw Error('ProgressProvider required')
  return store
}
