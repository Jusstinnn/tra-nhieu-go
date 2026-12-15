import postgres from 'postgres'
import { handler } from '../server/http.js'
import { initial, operate } from '../server/logic.js'

let sql,ready
async function setup() {
  await sql`create table if not exists tn_guide (id text primary key, value jsonb not null)`
  await sql`create table if not exists tn_visits (id text primary key, value jsonb not null, reward text unique)`
  await sql`insert into tn_guide values ('settings',${sql.json(initial())}) on conflict do nothing`
}
export default handler(async (body,cookies)=>{
  const url=process.env.DATABASE_URL || process.env.POSTGRES_URL
  if (!url || !process.env.TOUR_ADMIN_KEY) throw Object.assign(Error(),{code:!url?'NO_DB':'NO_ADMIN'})
  sql??=postgres(url,{max:3,ssl:'require',prepare:false,idle_timeout:15,connect_timeout:10})
  ready??=setup().catch(e=>{ready=null;throw e})
  await ready
  return sql.begin(async tx=>{
    const edit=['save','rotate'].includes(body.action)
    const [config]=await tx`select value from tn_guide where id='settings' ${edit?tx`for update`:tx`for share`}`
    let record
    if (['claim','inspect'].includes(body.action)) {
      if (typeof body.token==='string') [record]=await tx`select id,value from tn_visits where reward=${body.token} for update`
    } else if (cookies.journey && ['state','learn','scan','reset'].includes(body.action)) {
      ;[record]=await tx`select id,value from tn_visits where id=${cookies.journey} for update`
    }
    const result=operate(config.value,record,body,cookies,process.env.TOUR_ADMIN_KEY.trim())
    if (result.config) await tx`update tn_guide set value=${tx.json(result.config)} where id='settings'`
    if (result.record) {
      const {id,value}=result.record
      await tx`insert into tn_visits (id,value,reward) values (${id},${tx.json(value)},${value.reward?.token||null})
        on conflict (id) do update set value=excluded.value,reward=excluded.reward`
    }
    return result
  })
})
