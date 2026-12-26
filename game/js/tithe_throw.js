import {items} from './data_items.js'
import {species} from './data_species.js'
export const dist=(a,b)=>Math.abs(a%10-b%10)+Math.abs((a/10|0)-(b/10|0))
export const near=p=>[p+1,p-1,p+10,p-10].filter(q=>q>=0&&q<80&&dist(p,q)===1)
export function covets(m,x,s){
 const d=species[m.type]
 return x.blood||x.living||(d.tag===items[x.id].tag&&x.tier+(d.tag===0&&s.rules.gold||0)>=d.tier)
}
export function target(m,s){
 const choices=s.drops.filter(x=>covets(m,x,s))
 for(const a of s.mobs)if(a!==m&&a.hp>0&&(a.gild||m.rage))choices.push({p:a.p,living:a.id,tier:3,uid:a.id})
 return choices.sort((a,b)=>dist(m.p,a.p)-dist(m.p,b.p)||b.tier-a.tier||a.uid-b.uid)[0]
}
export function options(s){
 const x=s.bag[s.slot]||s.bag[0]
 const mob=s.mobs.find(m=>dist(m.p,s.p)===1&&!m.ally)
 const drop=s.drops.find(d=>!d.blood&&dist(d.p,s.p)<=1)
 return [{kind:'throw',p:s.aim,name:x?'Tithe '+items[x.id].name:'Blood Tithe'},
 mob?{kind:'strike',p:mob.p,name:mob.type===23?'Strike directly':'Strike '+species[mob.type].name}:
 drop?{kind:'take',p:drop.p,name:'Seize '+items[drop.id].name}:
 {kind:'rest',p:s.p,name:'Hold ground'}]
}
export function offer(s,c){
 const i=s.bag[s.slot]?s.slot:0
 const x=s.bag[i],r=s.rules
 s.throws++
 const d={...(x||{blood:true,tier:4}),p:s.aim,uid:++s.uid}
 s.drops.push(d)
 c.log(d.p,x?items[x.id].name:'Blood')
 if(!x){
  s.hp-=r.blood||3
  if(r.decoy)c.root(2)
 }else{
  const t=items[x.id]
  if(!r.recycle||s.throws%r.recycle)s.bag.splice(i,1)
  if(r.shards&&t.kind==='weapon')c.burst(2)
  if(r.ice&&t.tag===3)c.root(2)
  if(r.fire&&t.tag===2)s.gold+=x.price>>1
  if(r.iron&&t.tag===1)s.shield=3
  t.land(c)
 }
 if(r.fuse)c.wake(1)
 c.trigger(d.p)
}
