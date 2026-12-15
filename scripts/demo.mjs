import { DatabaseSync } from 'node:sqlite'
import { preview } from 'vite'
import { handler } from '../server/http.js'
import { initial,operate } from '../server/logic.js'

const key=process.env.TOUR_ADMIN_KEY?.trim()
if (!key || key.length<24 || !process.env.TOUR_DEMO_DB) throw Error('Set TOUR_ADMIN_KEY and TOUR_DEMO_DB')
const db=new DatabaseSync(process.env.TOUR_DEMO_DB)
db.exec('create table if not exists records (id text primary key,value text,reward text unique)')
const save=db.prepare('insert or replace into records values (?,?,?)')
db.prepare("insert or ignore into records values ('settings',?,null)").run(JSON.stringify(initial()))
const read=db.prepare('select * from records where id=?')
const lookup=db.prepare('select * from records where reward=?')
const tour=handler((body,cookies)=>{
  const config=JSON.parse(read.get('settings').value)
  const row=['claim','inspect'].includes(body.action)?lookup.get(String(body.token)):read.get(cookies.journey||'')
  const record=row && row.id!=='settings'?{id:row.id,value:JSON.parse(row.value)}:undefined
  const result=operate(config,record,body,cookies,key)
  if(result.config) save.run('settings',JSON.stringify(config),null)
  if(result.record){
    const {id,value}=result.record
    save.run(id,JSON.stringify(value),value.reward?.token??null)
  }
  return result
},true)
const server=await preview({preview:{host:'127.0.0.1',port:4187,strictPort:true},plugins:[{
  name:'local-demo',configurePreviewServer(s){s.middlewares.use('/api/tour',tour)}
}]})
server.printUrls()
