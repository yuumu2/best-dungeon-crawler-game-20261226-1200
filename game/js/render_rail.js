import {c,box,text,line,disc,icon,colors} from './render_board.js'
import {census} from './census.js'
import {floors} from './floor_gen.js'
import {items} from './data_items.js'
import {spells} from './data_spells.js'
const gold='#c8a76e',muted='#898997'
export function rail(s,ui){
 box(0,0,1000,800,'#0e1018')
 line(19,66,981,66,'#594c39')
 text('⚔',42,35,35,gold,'center','serif')
 text('TITHECRYPT',72,36,37,'#dfc18a','left','Georgia,serif',700)
 Object.entries(census).forEach(([name,n],i)=>{
  const x=343+i*84
  line(x-41,17,x-41,51,'#343039')
  text(n,x,26,19,'#c3ae88','center','Georgia,serif',700)
  text(name.toUpperCase(),x,47,10,muted,'center')
 })
 text('◆  FLOOR 0'+s.f,23,81,13,gold)
 text(floors[s.f-1].name.toUpperCase(),148,81,14,'#c8c1b4')
 text('CHAMBER 0'+(s.r+1)+' / 08     TURN '+String(s.turn).padStart(3,'0'),737,81,12,muted,'right')
 box(756,80,228,700,'#151821','#51483c')
 const label=(str,y)=>{
  text(str,772,y,11,gold);line(770+str.length*7+10,y,969,y,'#403c39')
 }
 label('VITALS',100)
 text('♥',772,127,23,'#dc6672');text(s.hp+' / '+s.max,800,127,16,'#e4cbbe')
 text('◈ '+s.gold+'g',969,127,15,gold,'right')
 box(772,145,196,9,'#36242d');box(772,145,196*Math.max(0,s.hp)/s.max,9,'#bf4d60')
 for(let i=1;i<8;i++)box(772+i*24.5,145,2,9,'#151821')
 label('FLOOR MAP',179)
 for(let i=0;i<8;i++){
  const x=797+(i<4?i:7-i)*48,y=i<4?211:247
  const lit=s.seen.includes(s.f*10+i)
  for(const k of floors[s.f-1].rooms[i].links)if(k===i+1&&i!==3)line(x,y,x+(i<4?48:-48),y,'#58504a',3)
  if(i===3)line(x,y,x,y+36,'#58504a',3)
  box(x-14,y-10,28,20,i===s.r?'#8e6a34':lit?'#364455':'#1d202b',lit?'#897557':'#353946')
  text(i===s.r?'◆':i===7?'≋':lit?'·':'?',x,y,13,lit?'#efd298':'#686776','center')
 }
 label('SPELLS  /  2 HP',284)
 s.slots.forEach((id,i)=>{
  const y=310+i*26
  text('ZXCV'[i],781,y,12,'#bc9ed7','center')
  text(spells[id].name,803,y,13,'#bbb7cb')
 })
 label('SATCHEL  /  '+s.bag.length+' OF 6',419)
 for(let i=0;i<6;i++){
  const x=s.bag[i],y=434+43*i,sel=i===s.slot
  box(767,y,206,40,sel?'#302b26':'#1c202b',sel?'#a18051':'#272b37')
  text(i+1,777,y+20,10,muted,'center')
  if(!x)continue
  const t=items[x.id]
  icon(x.id,801,y+20,2.6)
  text(t.name,822,y+13,13,sel?'#e5c993':'#c1bcc0')
  for(let k=0;k<Math.min(7,x.tier);k++)disc(826+k*9,y+28,3,colors[t.tag])
  text(t.equip,866,y+28,10,muted)
  text(x.price+'g',964,y+28,11,gold,'right')
 }
 ;['Gold','Steel','Flame','Arcana'].forEach((t,i)=>{
  const x=778+i%2*96,y=709+(i>>1)*20
  disc(x,y,4,colors[i]);text(t,x+11,y,12,'#adaaba')
 })
 text('[H] Field guide',870,760,13,gold,'center')
}
