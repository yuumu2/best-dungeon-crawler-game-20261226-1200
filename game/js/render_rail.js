import {box,text,disc,line,icon,colors,c} from './render_board.js'
import {census} from './census.js'
import {floors} from './floor_gen.js'
import {items} from './data_items.js'
import {spells} from './data_spells.js'
const gold='#ffd477',white='#f8f4e9'
function satchel(s){
 s.slots.forEach((id,i)=>{
  const x=956+i%2*155,y=264+42*(i>>1)
  box(x,y,151,37,'#282d44','#495472')
  text('ZXCV'[i],x+13,y+19,18,'#b3acff','center')
  c.font='800 17px Arial';c.textAlign='left';c.fillStyle=white
  c.fillText(spells[id].name,x+30,y+19,111)
 })
 text('SATCHEL',961,366,20,gold)
 text(s.bag.length+' / 6',1260,366,20,white,'right')
 for(let i=0;i<6;i++){
  const x=s.bag[i],y=386+54*i,on=x&&i===s.slot
  box(956,y,306,50,on?'#ffce49':'#303a4d')
  box(959,y+3,300,44,on?'#46371e':'#101825')
  if(!x){
   if(i===4&&s.scene==='mid'){
    c.save();c.globalAlpha=.55;icon(1,986,y+24,3.6)
    text('TITHED',1108,y+25,21,white,'center');c.restore()
   }
   continue
  }
  const t=items[x.id]
  icon(x.id,982,y+24,3.6)
  text(t.name,1010,y+17,20,on?gold:white)
  for(let j=0;j<Math.min(x.tier,8);j++)disc(1015+12*j,y+36,4,colors[t.tag])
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
  Object.entries(census).forEach(([key,n],i)=>{
   const x=316+82*i
   text(n,x,19,24,gold,'center')
   text(key.toUpperCase(),x,42,14,white,'center')
  })
 }else{
  text('◆  0'+s.f+'   /   '+floors[s.f-1].name.toUpperCase(),18,31,28,gold)
  text('TURN '+String(s.turn).padStart(3,'0'),922,31,21,white,'right')
 }
}
function map(s){
 text('FLOOR MAP',961,120,19,gold)
 text((s.r+1)+' / 8',1260,120,21,white,'right')
 for(let i=0;i<8;i++){
  const x=992+(i<4?i:7-i)*80,y=i<4?162:217
  const seen=s.seen.includes(s.f*10+i),active=i===s.r
  if(i!==3&&i!==7)line(x,y,x+(i<4?80:-80),y,'#767d8e',6)
  if(i===3)line(x,y,x,y+55,'#767d8e',6)
  box(x-30,y-20,60,40,active?'#ffd14e':seen?'#69c8bc':'#0c1421',active?'#fff4bf':'#556478')
  const mark=i===7?'☠':active?'◆':i===4?'★':seen?'✓':''
  text(mark,x,y,27,i===7?'#ff344f':i===4?'#ffd447':'#142530','center','serif')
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
