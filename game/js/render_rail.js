import {box,text,disc,line,icon,c} from './render_board.js'
import {census} from './census.js'
import {floors} from './floor_gen.js'
import {items} from './data_items.js'
const gold='#ffd477',white='#f8f4e9'
function satchel(s){
 const runes=['∩','✦','♨','⇆','⚔','◎','✹','↯','↶','❄','◆','ϟ','♦','➤','⇣','✚']
 s.slots.forEach((id,i)=>{
  const x=956+i*78,on=s.scene==='betrayal'&&id===1||s.scene==='mid'&&id===0
  box(x,259,71,87,on?gold:'#555972')
  box(x+3,262,65,81,on?'#503914':'#242a42')
  text(runes[id],x+35,287,38,on?gold:'#afaaff','center','serif')
  text('ZXCV'[i],x+35,326,23,on?gold:white,'center')
 })
 text('SATCHEL',961,366,20,gold)
 text(s.bag.length+' / 6',1260,366,20,white,'right')
 for(let i=0;i<6;i++){
  const x=s.bag[i],y=386+54*i,on=x&&i===s.slot&&!['mid','betrayal'].includes(s.scene)
  box(956,y,306,50,on||i===4&&s.scene==='mid'?'#ffce49':'#303a4d')
  box(959,y+3,300,44,on?'#46371e':'#101825')
  if(!x){
   if(i===4&&s.scene==='mid'){
    c.save();c.filter='grayscale(1)';icon(0,983,y+24,3.6);c.restore()
    text(items[0].name,1010,y+25,20,'#a7afbc')
    box(1155,y+11,96,28,gold)
    text('TITHED',1203,y+26,19,'#000','center')
   }
   continue
  }
  const t=items[x.id]
  icon(x.id,982,y+24,3.6)
  text(t.name,1010,y+(on?17:25),20,on?gold:white)
  text(x.price+'g',1251,y+22,20,gold,'right')
  if(on){
   box(1092,y+27,98,21,gold)
   text('TITHE / Q',1141,y+38,17,'#231a10','center')
  }
 }
}
function header(s){
 if(s.scene==='cover'){
  text('TITHECRYPT',14,29,37,gold,'left','Georgia,serif')
  Object.values(census).forEach((n,i)=>{
   const x=316+82*i
   line(x-40,16,x-40,43,'#685535',2)
   text(n,x,30,30,gold,'center')
  })
 }else{
  text('◆  0'+s.f+'   /   '+floors[s.f-1].name.toUpperCase(),18,31,28,gold)
  text('TURN '+String(s.turn).padStart(3,'0'),922,31,21,white,'right')
 }
}
function map(s){
 text('FLOOR MAP',961,120,19,gold)
 text((s.r+1)+' / 8',1260,120,21,white,'right')
 // Lay out the three shortcut triangles on alternate sides of the route.
 const layout=[0,1,2,3,4,5,6,7].map(i=>{
  const offset=(s.f*5>>Math.floor(i/2))&1
  return [978+i*37,(i%2?offset:1-offset)?220:160]
 })
 for(let i=0;i<8;i++)for(const k of floors[s.f-1].rooms[i].links){
  if(k>i)line(...layout[i],...layout[k],'#7a899d',4)
 }
 for(let i=0;i<8;i++){
  const [x,y]=layout[i]
  const seen=s.seen.includes(s.f*10+i),active=i===s.r
  const boss=i===7&&s.f===9
  disc(x,y,active?21:17,active?'#fff4c6':'#637085')
  disc(x,y,active?18:15,active?'#ffc330':seen?'#74cabc':'#101424')
  text(boss?'☠':active?'◆':i===4?'★':seen?'✓':'',x,y,active?28:23,boss?'#bb0c28':i===4&&!seen?gold:'#142530','center','serif')
 }
}
export function rail(s){
 box(0,0,1280,720,'#0a101a')
 header(s)
 box(944,6,330,708,'#171e2c','#786044')
 text('♥ '+s.hp+' / '+s.max,960,35,28,s.hp<9?'#ff586b':white)
 text('◈ '+s.gold+'g',1259,35,26,gold,'right')
 box(960,59,298,27,'#481b2d','#bb5866')
 box(962,61,294*Math.max(0,s.hp)/s.max,23,'#f02d50')
 box(962,61,294*Math.max(0,s.hp)/s.max,5,'#ff8193')
 map(s)
 satchel(s)
}
