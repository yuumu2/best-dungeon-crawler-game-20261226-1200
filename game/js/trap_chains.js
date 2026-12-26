import {traps} from './data_traps.js'
import {items,loot} from './data_items.js'
import {unit} from './floor_gen.js'
import {dist,near} from './tithe_throw.js'
export function dispatcher(s){
 const fired=new Set()
 const mob=p=>s.mobs.find(m=>m.p===p&&m.hp>0)
 const free=p=>p>=0&&p<80&&!s.walls.includes(p)&&!mob(p)&&p!==s.p
 function log(p,name){
  if(s.events.length>=8)return false
  s.events.push({p,name});return true
 }
 function hurt(m,n){
  if(m===s)s.hp-=Math.max(0,n-s.guard-s.shield)
  else if(m)m.hp-=Math.max(0,n-m.armor-Number(m.power==='guard'))
 }
 function trigger(p){
  const t=s.traps.find(t=>t.p===p&&!t.spent)
  if(!t||fired.has(p)||!log(p,traps[t.id].name))return
  fired.add(p);t.spent=true
  if(!(t.id===7&&p===s.p&&s.rules.exempt))traps[t.id].fire(at(p))
  for(const q of near(p))trigger(q)
 }
 function move(m,p){
  if(!free(p))return false
  m.p=p;trigger(p);return true
 }
 function at(p){
  const area=(test,n)=>{for(const a of [...s.mobs,s])if(test(a.p))hurt(a,n)}
  const around=q=>Math.abs(q%10-p%10)<=1&&Math.abs((q/10|0)-(p/10|0))<=1
  const prize=()=>s.drops.find(x=>x.p===p&&!x.blood)
  function shift(n,sign){
   for(const m of s.mobs)if(dist(p,m.p)<=n&&m.hp>0){
    const q=near(m.p).filter(free).sort((a,b)=>sign*(dist(a,p)-dist(b,p)))[0]
    if(q!=null&&log(q,sign>0?'Pull':'Push'))move(m,q)
   }
  }
  return {log,trigger,move,free,mob,hurt,
   hit:n=>area(q=>q===p,n),line:n=>area(q=>(q/10|0)===(p/10|0),n),
   column:n=>area(q=>q%10===p%10,n),burst:n=>area(around,n+s.blast),
   arc:n=>area(q=>dist(p,q)<=2,n),heal:n=>s.hp=Math.min(s.max,s.hp+n),
   root:n=>{for(const a of [...s.mobs,s])if(around(a.p))a.root=n},
   gild:n=>{const a=mob(p);if(a){a.gild=n;a.ally=false}},
   pull:n=>shift(n,1),push:n=>shift(n,-1),
   wake:n=>{for(const t of s.traps)if(dist(t.p,p)<=n)trigger(t.p)},
   weight:n=>{trigger(p);if(n>=3)at(p).wake(1);at(p).hit(n)},
   magnet:n=>{
    for(const x of s.drops)if(!x.blood&&items[x.id].tag===1&&dist(p,x.p)<=n&&p!==x.p){
     if(log(p,items[x.id].name)){x.p=p;trigger(p)}
    }
   },
   bolt:()=>{
    for(const a of [...s.mobs,s])if(a.p%10===p%10||(a.p/10|0)===(p/10|0)){
     if(a.armor)a.armor--
     hurt(a,7)
     if(a.hoard&&!a.armor){
      for(const id of a.hoard)s.drops.push({...loot(id),p:a.p,uid:++s.uid})
      a.hoard=null;a.hp-=10;log(a.p,'Relics burst')
     }
    }
   },
   alarm:()=>{
    if(s.rules.quiet)return
    const q=near(p).find(free)
    if(q!=null)s.mobs.push({...unit(2,q,++s.uid),summoned:s.turn})
   },
   swap:()=>{const x=prize();if(x){x.p=s.p;s.p=p;trigger(p);trigger(x.p)}},
   blink:()=>{if(free(p)){s.p=p;trigger(p)}},
   recall:()=>{const x=prize();if(x)x.p=s.p},
   raise:()=>{const x=prize();if(x)Object.assign(x,loot(x.id,x.tier+1))},
   rage:()=>{for(const m of s.mobs)m.rage=2}
  }
 }
 return at
}
