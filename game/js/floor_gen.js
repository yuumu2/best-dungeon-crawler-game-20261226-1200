import {species} from './data_species.js'
import {loot,items} from './data_items.js'
import {feats} from './data_feats.js'
import {traps} from './data_traps.js'
import {spells} from './data_spells.js'
export const biomes=['Sunken Vault','Foundry Pits','Gilded Sanctuary','Bone Corridors','The Great Vault']
const plans=[[22,27,62,67],[13,16,63,66],[21,28,51,58],[24,25,54,55]]
export const floors=Array.from({length:9},(_,i)=>({
 name:biomes[i>>1],rooms:Array.from({length:8},(_,j)=>({
 links:[j-1,j+1,...(j%2?[]:[j+2])].filter(k=>k>=0&&k<8),
 plan:plans[(i+j)%plans.length]}))}))
export function unit(type,p,id=type+1){
 return {type,p,id,hp:species[type].hp,root:0,armor:type===23?2:0}
}
export const prize=(id,p,uid=p)=>({...loot(id),p,uid})
export const trap=(id,p)=>({id,p})
export function enter(s,f,r){
 const room=floors[f-1].rooms[r]
 let seed=f*101+r*37+19
 function roll(n){seed=seed*16807%2147483647;return seed%n|0}
 const walls=room.plan.filter(p=>p!==58)
 const used=new Set([...walls,40,41,42,43,44,45,46,47,48,49,9,79,39,58,59])
 function spot(){
  let p
  do p=roll(80);while(used.has(p))
  used.add(p)
  return p
 }
 for(let i=0;i<3;i++)walls.push(spot())
 const key=f*10+r
 const fresh=!s.seen.includes(key)
 if(fresh)s.seen.push(key)
 const boss=f===9&&r===7
 Object.assign(s,{f,r,walls,p:41,aim:45,scene:'',events:[],root:0,
  doors:room.links.map(k=>({p:k<r?40:k===r+1?49:59,r:k})),
  stairs:r===7&&!boss?49:null,shrine:fresh?[0,1,2].map(i=>(3*r+7*f+i)%feats.length):[],
  slots:[0,1,2+key%(spells.length-2),2+(key+5)%(spells.length-2)],
  mobs:[],drops:[],traps:[]})
 if(s.rooms[key])Object.assign(s,structuredClone(s.rooms[key]))
 else{
  if(fresh)s.hp=Math.min(s.max,s.hp+5)
  if(fresh&&s.rules.toll)s.gold+=8
  if(s.rules.coin&&!s.bag.length)s.bag.push(loot(47))
  for(let i=0;i<2+Math.floor(f/3);i++){
   const type=roll(f<=2?8:f<=5?17:23)
   s.mobs.push(unit(type,spot(),i+1))
  }
  for(let i=0;i<4;i++)s.drops.push(prize(roll(items.length),spot(),++s.uid))
  for(let i=0;i<6;i++)s.traps.push(trap(roll(traps.length),spot()))
  if(boss)warden(s)
 }
 return s
}
function warden(s){
 const king=unit(23,53)
 king.hoard=[17,18]
 Object.assign(s,{p:52,aim:56,mobs:[king],walls:[12,17,62,67],drops:[],
 traps:[trap(7,55),trap(1,45),trap(1,65)],slot:0})
 if(!s.bag.some(x=>x.id===2)){
  if(s.bag.length===6)s.gold+=s.bag.pop().price
  s.bag.unshift(loot(2))
 }
 s.slot=s.bag.findIndex(x=>x.id===2)
}
export function start(scene=''){
 const f=({cover:2,mid:4,betrayal:7,boss:9})[scene]||1
 const s=enter({hp:32,max:32,gold:85,bag:[24,0,25,16,43,29].map(id=>loot(id)),
  slot:0,uid:100,kills:0,turn:0,throws:0,picks:0,rules:{},learned:[],rooms:{},seen:[]},f,({cover:1,mid:3,betrayal:5,boss:7})[scene]||0)
 if(f===1)return s
 Object.assign(s,{scene,p:52,aim:35,walls:[11,18,61,68],shrine:[],
  seen:Array.from({length:s.r+1},(_,i)=>f*10+i),
  traps:[trap(7,53),trap(0,37),trap(1,38),trap(2,15),trap(5,64)],
  mobs:[unit(1,34),unit(4,36),unit(3,17),unit(2,66)],
  drops:[prize(38,53),prize(40,23),prize(43,57)],hp:24,gold:165})
 if(scene==='cover'){
  s.hp=28;s.gold=85;s.p=52;s.bag.pop()
  s.drops=[prize(38,53),prize(40,22),prize(17,57)]
  s.traps.pop();s.mobs[3].p=54;s.mobs[3].root=1
 }
 if(scene==='boss'){
  s.bag=[2,18,28].map(id=>loot(id));warden(s)
  s.hp=6;s.gold=680;s.turn=4;s.kills=46;s.aim=57
  s.p=51;s.mobs[0].p=52
  s.seen.unshift(...Array.from({length:60},(_,i)=>10+10*Math.floor(i/8)+i%8))
  s.mobs.push(unit(11,21),unit(11,28,88))
  s.drops=[prize(43,31),prize(40,38),prize(8,68),prize(17,26)]
 }
 if(scene==='mid'){
  s.hp=21;s.gold=240;s.p=51;s.turn=2;s.bag=[9,16,43,29].map(id=>loot(id))
  s.mobs=[unit(8,34),unit(10,45),unit(15,47)]
  s.mobs[0].root=1
  s.drops=[prize(1,35),prize(0,52),prize(40,46)]
  s.traps=[trap(8,32),trap(6,22)]
  s.aim=32
 }
 if(scene==='betrayal'){
  s.hp=14;s.gold=410;s.p=57;s.turn=2;s.bag=[37,7,18,32,45].map(id=>loot(id))
  s.rules.patron=true;s.learned=[21]
  s.walls=[0,1,2,3,6,7,8,9,10,19,20,29,50,59,60,69,70,71,72,75,78,79]
  s.mobs=[unit(18,31),unit(22,37),unit(17,54),unit(3,34)]
  s.mobs[0].hp=6;s.mobs[1].hp=6;s.mobs[2].power=species[17].power
  s.mobs[3].ally=true;s.mobs[3].hp=16;s.aim=34;s.drops=[]
  s.drops=[prize(26,12),prize(14,26),prize(44,62)]
  s.shrine=[0,7,15];s.traps=[trap(0,33),trap(0,35)]
 }
 return s
}
