import {species} from './data_species.js'
import {items,loot} from './data_items.js'
import {spells} from './data_spells.js'
import {feats} from './data_feats.js'
import {enter,start} from './floor_gen.js'
import {dist,near,target,offer,options} from './tithe_throw.js'
import {claim,reap} from './mutation.js'
import {dispatcher} from './trap_chains.js'

function pick(s){
 const x=s.drops.find(x=>x.p===s.p&&!x.blood)
 if(!x)return
 s.drops.splice(s.drops.indexOf(x),1)
 const t=items[x.id]
 s.picks++
 if(s.bag.length===6||s.rules.hoard&&s.picks%4===0)s.gold+=x.price*(s.rules.sale||1)+s.profit
 if(s.bag.length<6)s.bag.push(loot(x.id,x.tier+Number(!!s.rules.brew&&t.kind==='bait')))
}
function path(m,p,c){
 const queue=[[m.p,null]],seen=new Set([m.p])
 for(const [a,first] of queue){
  for(const q of near(a)){
   if(q===p)return first??q
   if(!seen.has(q)&&c.free(q)){queue.push([q,first??q]);seen.add(q)}
  }
 }
}
export function threatens(m,p){
 const d=species[m.type]
 return dist(m.p,p)<=d.range&&(!['ray','lance'].includes(d.attack)||p%10===m.p%10||(p/10|0)===(m.p/10|0))
}
function pack(s,at){
 const c=at(s.p)
 const order=s.mobs.map(m=>({m,x:target(m,s)}))
 order.sort((a,b)=>dist(a.m.p,a.x?.p??s.p)-dist(b.m.p,b.x?.p??s.p)||
 species[b.m.type].tier-species[a.m.type].tier||a.m.id-b.m.id)
 for(const {m,x} of order){
  if(m.hp<=0||m.ally||m.gild||m.summoned===s.turn||s.events.length>=8)continue
  const d=species[m.type]
  if(x){
   const rival=order.find(o=>o.m!==m&&o.m.hp>0&&o.x?.uid===x.uid&&dist(o.m.p,x.p)<=1)?.m
   if(x.living&&dist(m.p,x.p)<=2){
    c.log(m.p,'Betrayal');c.hurt(c.mob(x.p),d.damage);continue
   }
   if(rival&&dist(m.p,x.p)<=1){
    const q=rival.p+(rival.p-x.p)
    c.log(rival.p,'Shove')
    c.hurt(rival,d.damage+(s.rules.shove||0))
    if(dist(q,rival.p)===1)c.move(rival,q)
    if(m.hp<=0)continue
   }
   if(!s.drops.includes(x)&&!x.living)continue
   if(!m.root){
    for(let i=0;i<(m.type===23?8:2)&&m.p!==x.p&&m.hp>0;i++){
     const q=path(m,x.p,c)
     if(q==null||!c.move(m,q))break
    }
   }
   if(m.hp>0&&m.p===x.p&&!x.living&&c.log(m.p,x.blood?'Drink':d.apex))claim(s,m,x)
  }else if(!m.root){
   if(threatens(m,s.p)){
    c.log(m.p,d.attack)
    c.hurt(s,d.damage+({shock:3,burn:2,venom:1,double:d.damage}[m.power]||0))
    if(m.power==='drain')m.hp+=2
    if(m.power==='steal')s.gold=Math.max(0,s.gold-10)
    if((m.power==='freeze'||d.attack==='web')&&s.turn%2)s.root=1
   }else{
    const q=path(m,s.p,c)
    if(q!=null)c.move(m,q)
   }
  }
 }
 for(const m of s.mobs)for(const k of ['root','gild','rage'])if(m[k])m[k]--
}
export function step(state,a){
 const s=structuredClone(state)
 if(s.end)return s
 if(a.kind==='feat'){
  if(s.shrine.includes(a.id)&&!s.learned.includes(a.id)){
   feats[a.id].learn(s.rules);s.learned.push(a.id);s.shrine=[]
   if(s.rules.faith)s.hp=Math.min(s.max,s.hp+6)
  }
  return s
 }
 const x=s.bag[s.slot]
 const bonus=k=>x&&items[x.id].equip===k?x.tier:0
 Object.assign(s,{events:[],scene:'',shield:0,guard:bonus('guard'),blast:bonus('blast'),
  profit:bonus('profit')*5,bloody:a.kind==='throw'&&!s.bag.length,turn:s.turn+1})
 const at=dispatcher(s),c=at(a.p)
 if(a.kind==='move'||a.kind==='take'||a.kind==='strike'){
  if(dist(a.p,s.p)>1||a.p<0||a.p>=80||s.walls.includes(a.p))return state
  const m=c.mob(a.p)
  if(m){c.hurt(m,5+bonus('strike'));c.log(m.p,'Strike')}
  else if(!s.root){
   s.p=a.p;c.trigger(s.p);pick(s)
   const door=s.doors.find(d=>d.p===s.p)
   if(door||s.p===s.stairs){
    const {mobs,drops,traps,shrine}=s
    s.rooms[s.f*10+s.r]={mobs,drops,traps,shrine}
    if(!door)s.hp=Math.min(s.max,s.hp+12)
    return enter(s,door?s.f:s.f+1,door?door.r:0)
   }
  }
 }else if(a.kind==='throw'){
  s.aim=a.p
  offer(s,c)
 }
 else if(a.kind==='spell'){
  if(s.rules.patron&&s.gold>=5)s.gold-=5
  else s.hp-=2
  c.log(a.p,spells[a.id].name);spells[a.id].cast(c)
 }else if(a.kind==='rest'){
  if(s.gold>=10){s.gold-=10;s.hp=Math.min(s.max,s.hp+5)}
  else s.shield=1
 }
 if(s.root)s.root--
 reap(s);pack(s,at);reap(s)
 if(s.hp<=0){
  if(s.rules.revive&&s.gold>=50){s.hp=10;s.gold-=50;s.rules.revive=false}
  else s.end='DEBT UNPAID'
 }
 s.slot=Math.min(s.slot,Math.max(0,s.bag.length-1))
 return s
}
export const forecast=s=>options(s).map(a=>({a,after:step(s,a)}))
export function stage(scene){
 let s=start(scene)
 if(scene==='mid'){
  claim(s,s.mobs[0],s.drops[0])
  s=step(s,{kind:'spell',id:0,p:s.aim});s.scene=scene
 }
 if(scene==='betrayal'){
  s=step(s,{kind:'spell',id:1,p:s.aim});s.scene=scene
 }
 return s
}
