import assert from 'node:assert/strict'
import { initial,operate } from '../../server/logic.js'
import { restore,xp } from './progress.ts'
import { missionIds } from './types.ts'

const prefs=restore(JSON.stringify({version:1,locale:'vi',style:'hands_on',completed:['nets','nets','unknown']}))
assert.deepEqual(prefs,{version:1,locale:'vi',persona:'craft_explorer',legacy:['nets'],route:null})
assert.equal(restore('{').persona,null)
const config=initial()
const key='test-only-credential-not-for-production'
const cookies={}
const midnight=Date.parse('2026-05-03T17:00:00Z')
let now=midnight-1,record
function send(action,params={}){
  const result=operate(config,record,{action,...params},cookies,key,now)
  if(result.record)record=result.record
  for(const header of result.set){
    const [name,value]=header.split(';')[0].split('=')
    cookies[name]=value
  }
  return result.data
}
const code=id=>send('display',{id,scope:config.scopes[id]}).code
assert.throws(()=>send('admin'),/denied/)
assert.throws(()=>send('display',{id:'nets',scope:config.scopes.boats}),/denied/)
const old=code('nets')
now++
send('state')
const nets={id:'nets',persona:'sightseer',confirmed:true,answer:1}
assert.throws(()=>send('scan',{...nets,code:old}),/learn/)
assert.throws(()=>send('learn',{...nets,confirmed:false}),/retry/)
send('learn',nets)
assert.throws(()=>send('scan',{...nets,code:old}),/code/)
assert.throws(()=>send('scan',{...nets,code:code('mats')}),/code/)
const valid=code('nets')
config.stations.nets.active=false
assert.throws(()=>send('scan',{...nets,code:valid}),/inactive/)
config.stations.nets.active=true
for(const [i,id] of missionIds.entries()){
  const params={...nets,id,answer:1-i%2,code:code(id)}
  send('learn',params)
  const state=send('scan',params)
  assert.equal(xp(state),(i+1)*100)
  assert.equal(!!state.reward,i===3)
  assert.equal(send('scan',params).earned,false)
}
const {token}=send('state').reward
now+=86400000
send('login',{password:key})
assert.throws(()=>send('claim',{token}),/expired/)
assert.equal(send('state').reward.token,null)
console.log('migration, date rollover, scope, activity, unique stamps and expiry passed')
