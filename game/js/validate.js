import {census} from './census.js'
import {stage,forecast,step} from './covet_engine.js'
import {items} from './data_items.js'
import {species} from './data_species.js'
import {dist,options,covets} from './tithe_throw.js'
import {unit,trap,prize} from './floor_gen.js'
function descent(){
 let s=stage('')
 s.slot=3
 for(let i=0;i<900&&!s.end;i++){
  let a={kind:'move',p:s.p+1}
  if(s.p===48&&s.r%2===0&&s.r<6)a.p=58
  if(s.p===58)a.p=59
  if(s.f===9&&s.r===7)a=options(s)[0]
  const m=s.mobs.find(m=>dist(m.p,s.p)===1)
  if(m&&s.root)a.p=m.p
  const alt=options(s)[1]
  if(s.hp<28&&s.gold>=10&&s.r!==7&&alt.kind==='rest'&&step(s,alt).hp>s.hp)a=alt
  s=step(s,a)
 }
 return s
}
export function checks(){
 const lines=[]
 const test=(name,ok)=>lines.push((ok?'PASS ':'FAIL ')+name)
 test('census '+Object.values(census).join(' / '),Object.values(census).join()==='9,72,5,24,48,16,12,24')
 test('48 landing handlers',new Set(items.map(x=>x.land)).size===48)
 test('24 apex forms',new Set(species.map(x=>x.apex)).size===24)
 test('24 silhouettes',new Set(species.map(x=>x.body)).size===24)
 const g=stage('cover'),elite=unit(8,33)
 test('covet tag and tier',!covets(elite,prize(0,34),g)&&!covets(elite,prize(29,34),g)&&covets(elite,prize(1,34),g))
 Object.assign(g,{bag:[],mobs:[elite],traps:[],drops:[],aim:34})
 const blood=step(g,options(g)[0])
 test('blood lure',blood.hp===g.hp-3&&blood.mobs[0].p===34&&!blood.drops.length)
 g.drops=[prize(1,34)]
 const claimed=step(g,{kind:'rest'})
 claimed.mobs[0].hp=1
 const bounty=step(claimed,{kind:'spell',id:11,p:34})
 test('apex and upgraded bounty',claimed.mobs[0].power==='shock'&&bounty.drops[0]?.tier===3)
 g.mobs=[];g.traps=Array.from({length:10},(_,i)=>trap(0,i))
 const cascade=step(g,{kind:'throw',p:0})
 test('eight event ceiling',cascade.events.length===8&&cascade.traps.filter(t=>t.spent).length===7)
 for(const scene of ['cover','mid','betrayal','boss']){
  const s=stage(scene),before=JSON.stringify(s)
  const choices=forecast(s)
  test(scene+' Q/E deterministic',choices.every(({a,after})=>JSON.stringify(step(s,a))===JSON.stringify(after)&&after.events.length<=8)&&before===JSON.stringify(s))
  const [q,e]=choices.map(o=>o.after)
  if(scene==='cover')test('flask chain and chalice tax',q.events.length===4&&q.hp===s.hp&&q.kills===2&&e.hp===s.hp-5&&!e.kills)
  if(scene==='boss')test('warden and relic burst',q.end==='VAULT UNSEALED'&&e.hp===s.hp-8)
 }
 const run=descent()
 test('nine-floor run / '+run.turn+' turns',run.end==='VAULT UNSEALED')
 if(typeof document!=='undefined'){
  test('offline / external requests blocked',document.querySelector('meta[http-equiv]').content.includes("connect-src 'none'")&&performance.getEntriesByType('resource').every(e=>e.name.startsWith(location.origin+'/')))
  const el=document.createElement('pre');el.textContent=lines.join('\n');document.body.append(el)
 }
 lines.forEach(l=>console.log(l))
 return lines
}
