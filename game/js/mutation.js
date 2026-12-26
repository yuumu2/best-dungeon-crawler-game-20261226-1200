import {species} from './data_species.js'
import {loot} from './data_items.js'
export function claim(s,m,x){
 s.drops.splice(s.drops.indexOf(x),1)
 if(x.blood){m.root=1;return}
 m.cargo??=[]
 m.cargo.push(x)
 m.power=species[m.type].power
 m.hp+=x.tier
}
export function reap(s){
 for(const m of s.mobs.filter(m=>m.hp<=0)){
  s.kills++;s.gold+=s.rules.mint?15:5
  if(s.rules.martyr&&s.bloody||m.power&&s.rules.siphon)s.hp=Math.min(s.max,s.hp+4)
  for(const x of m.cargo||[])s.drops.push({...loot(x.id,x.tier+(s.rules.usury||1)),p:m.p,uid:++s.uid})
  if(m.type===23)s.end='VAULT UNSEALED'
 }
 s.mobs=s.mobs.filter(m=>m.hp>0)
}
