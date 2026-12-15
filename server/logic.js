import { createHmac, randomBytes, timingSafeEqual } from 'node:crypto'

const ids = ['nets','mats','boats','palms']
const answers = { sightseer: [1,0,1,0], craft_explorer: [0,1,0,1] }
const random = () => randomBytes(24).toString('hex')
const day = now => new Intl.DateTimeFormat('sv-SE', {timeZone:'Asia/Ho_Chi_Minh'}).format(now)
const sign = (key, value) => createHmac('sha256', key).update(value).digest('hex')
const same = (a,b) => typeof a === 'string' && typeof b === 'string' && a.length > 0 &&
  timingSafeEqual(signBytes(a), signBytes(b))
const signBytes = value => Buffer.from(sign('comparison', value),'hex')
export function initial() {
  return {
    key: random(), version: 1, order: ids,
    stations: Object.fromEntries(ids.map(id => [id, {active:true, info:{en:'',vi:''}, story:{en:'',vi:''}}])),
    scopes: Object.fromEntries(ids.map(id => [id,random()])),
  }
}
const journey = () => ({ learned:{}, completed:[], reward:null, previousClaim:null })
function fail(error) { throw Object.assign(new Error(error), { publicCode:error }) }
const validId = id => typeof id === 'string' && ids.includes(id)
function validateSettings(body) {
  if (!Array.isArray(body.order) || body.order.length!==4 || !ids.every(id=>body.order.includes(id))) fail('invalid')
  const stations = {}
  for (const id of ids) {
    const s = body.stations?.[id]
    if (typeof s?.active !== 'boolean') fail('invalid')
    const pair = {}
    for (const k of ['info','story']) {
      const p = s[k]
      if (![p?.en,p?.vi].every(v=>typeof v==='string' && v.length<=500) || !!p.en.trim()!==!!p.vi.trim()) fail('translation')
      pair[k]={en:p.en.trim(),vi:p.vi.trim()}
    }
    stations[id]={active:s.active,...pair}
  }
  return {order:body.order, stations}
}

export function operate(config, record, body, cookies, adminKey, now = Date.now()) {
  const { action, id, persona } = body
  const { key, stations, order, version } = config
  const settings = {stations,order,version}
  const date = day(now)
  const station = validId(id) ? stations[id] : null
  const result = {data:{}, set:[]}
  function cookie(name,value,seconds) {
    result.set.push(name+'='+value+'; Path=/api; HttpOnly; SameSite=Strict; Max-Age='+seconds)
  }
  const proof = time => sign(key,'admin:'+time+':'+adminKey)
  if (action==='login') {
    if (!adminKey || adminKey.length<24 || !same(body.password,adminKey)) fail('denied')
    const end = now+8*3600000
    cookie('coordinator',end+'.'+proof(end),28800)
    return result
  }
  if (action==='logout') {
    cookie('coordinator','',0)
    return result
  }
  if (['admin','save','pair','rotate','inspect','claim'].includes(action)) {
    const [end,signature] = (cookies.coordinator||'').split('.')
    if (!adminKey || !(Number(end)>now) || !same(signature,proof(end))) fail('denied')
    if (action==='inspect' || action==='claim') {
      const reward = record?.value.reward
      if (!reward || !same(body.token,reward.token) || record.value.completed.length!==4) fail('invalid')
      if (action==='claim') {
        if (reward.claimed) fail('claimed')
        if (reward.expires<=now) fail('expired')
        reward.claimed=now
        result.record=record
      }
      result.data={claimed:reward.claimed,expires:reward.expires,valid:!reward.claimed && reward.expires>now}
      return result
    }
    if (action==='pair' || action==='rotate') {
      if (!station) fail('invalid')
      if (action==='rotate') {
        config.scopes[id]=random()
        result.config=config
      }
      result.data={scope:config.scopes[id]}
      return result
    }
    if (action==='save') {
      if (body.version!==version) fail('changed')
      Object.assign(config,validateSettings(body),{version:version+1})
      result.config=config
    }
    result.data={stations:config.stations,order:config.order,version:config.version}
    return result
  }
  const daily = () => sign(key,'station:'+id+':'+config.scopes[id]+':'+date).slice(0,20).toUpperCase()
  if (action==='display') {
    if (!station || !same(body.scope || cookies['display_'+id],config.scopes[id])) fail('denied')
    cookie('display_'+id,config.scopes[id],2592000)
    return {...result,data:{date,active:station.active,code:station.active?daily():null}}
  }
  if (!['state','learn','scan','reset'].includes(action)) fail('invalid')
  if (!record) {
    if (action!=='state') fail('session')
    record={id:random(),value:journey()}
    cookie('journey',record.id,31536000)
    result.record=record
  }
  const j=record.value
  if (action==='reset') {
    const previousClaim=j.reward?.claimed || j.previousClaim
    if (!j.reward?.claimed) {
      record.value={...journey(),previousClaim}
      result.record=record
    } else {
      result.record={id:random(),value:{...journey(),previousClaim}}
      cookie('journey',result.record.id,31536000)
    }
  }
  if (action==='learn' || action==='scan') {
    if (!station || typeof persona!=='string' || !Object.hasOwn(answers,persona)) fail('invalid')
    if (!station.active) fail('inactive')
    if (action==='learn') {
      if (body.confirmed!==true || body.answer!==answers[persona][ids.indexOf(id)]) fail('retry')
      j.learned[id]=persona
    } else {
      if (j.learned[id]!==persona) fail('learn')
      if (!same(body.code,daily())) fail('code')
      if (!j.completed.includes(id)) {
        j.completed.push(id)
        result.earned=true
        if (j.completed.length===4) j.reward={token:'R-'+random(),expires:now+86400000,claimed:null}
      }
    }
    result.record=record
  }
  const current=result.record?.value||j
  const reward=current.reward
  result.data={...settings,...current,earned:!!result.earned,
    reward:reward && {...reward,token:reward.claimed || reward.expires<=now ? null : reward.token}}
  return result
}
