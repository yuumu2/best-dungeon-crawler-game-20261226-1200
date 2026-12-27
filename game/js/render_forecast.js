import {c,box,text,line,disc,xy,glow,icon} from './render_board.js'
import {feats} from './data_feats.js'
import {items} from './data_items.js'
import {species,tags} from './data_species.js'
import {traps} from './data_traps.js'
const gold='#ffca47',ink='#17121b',red='#ff5264'
function node(x,y,n){
 disc(x,y,23,ink);disc(x,y,20,gold)
 text(n,x,y+1,29,ink,'center')
}
function arrow(x,y,u,v,col=gold){
 const a=Math.atan2(v-y,u-x)
 for(const [color,w] of [[ink,9],[col,4]]){
  line(x,y,u,v,color,w)
  for(const i of [-1,1])line(u,v,u-15*Math.cos(a+i*.57),v-15*Math.sin(a+i*.57),color,w)
 }
}
function label(str,x,y,bg='#141724',col=gold,size=21){
 c.font='800 '+size+'px Arial,sans-serif'
 const w=c.measureText(str).width+24
 box(x-w/2,y-17,w,35,bg,col);text(str,x,y+1,size,col,'center')
}
function arc(s){
 const [x,y]=xy(s.p),[a,b]=xy(s.aim)
 c.save()
 c.shadowColor=gold;c.shadowBlur=18;c.strokeStyle=gold;c.lineWidth=4
 c.beginPath();c.moveTo(x+27,y-20)
 if(s.scene==='boss')c.bezierCurveTo(x-100,103,a+43,93,a,b-16)
 else c.quadraticCurveTo(x+65,b-155,a,b-15)
 c.stroke()
 glow(a,b,80,'#ffd938cc');c.beginPath();c.arc(a,b,35,0,7);c.stroke()
 c.restore();icon(s.bag[0].id,a,b,5.5)
}
function beam(x,y,u,v){
 line(x,y,u,v,'#ff113666',11);line(x,y,u,v,'#ff2942',5);line(x,y,u,v,'#ffe4dd',1.6)
}
function burst(x,y,r,col){
 for(let j=0;j<12;j++){
  const a=j*Math.PI/6,u=Math.cos(a),v=Math.sin(a)
  line(x+u*r*.52,y+v*r*.52,x+u*r*(j%2?1:.77),y+v*r*(j%2?1:.77),col,4)
 }
}
function cover(s){
 label('02   /   SUNKEN VAULT',164,95,'#092733ed','#a9fffa',20)
 beam(685,299,765,299)
 arc(s)
 burst(518,298,57,'#fff58e')
 for(const j of [-1,1]){
  arrow(518+j*77,329,518+j*33,311,'#fff4aa')
  disc(518+j*92,341,18,'#ac152c')
  text('☠',518+j*92,341,29,'white','center','serif')
 }
 for(let i=0;i<4;i++){
  const x=518+92*i
  if(i<3)arrow(x+20,231,x+68,231)
  node(x,231,i+1)
 }
 label('−5 HP',396,455,'#9b162e','white',23)
}
function bolt(x,y,u,v){
 for(let i=1;i<=9;i++){
  const a=x+(u-x)*i/9,b=y+(v-y)*i/9
  const dy=i===9?0:i%2?14:-12
  const py=i===1?0:i%2?-12:14
  for(const [w,col] of [[16,'#03dfff55'],[8,'#00e6ff'],[3,'#fff']])
   line(a-(u-x)/9,b-(v-y)/9+py,a,b+dy,col,w)
 }
}
function mid(){
 label('MUTATED!',208,128,'#004958','#adffff',27)
 label('Storm Colossus',211,309,'#092437','#9efaff')
 bolt(270,188,640,502)
 bolt(203,206,284,261)
 glow(610,501,82,'#fffac25e')
 burst(610,501,66,'#fff');label('−10',661,470,'#a2142e','white',27)
 arrow(540,365,576,365);arrow(670,365,643,365)
 glow(610,365,56,'#ffe247af');icon(40,610,365,4);burst(610,365,45,'#ffde76')
 for(let j=0;j<3;j++){
  c.beginPath();c.arc(702,298,35+j*11,0,7);c.strokeStyle='#ff4851';c.lineWidth=3;c.stroke()
 }
 label('ALARM!',715,212,'#a8172b','white')
 arrow(624,295,656,295,'#7af5ff')
}
function betrayal(){
 const [x,y]=xy(34)
 for(let i=0;i<11;i++){
  const a=i*.57
  disc(x+54*Math.cos(a),y+45*Math.sin(a),6,'#ffda47')
 }
 label('◆  BAIT',x,221,gold,ink,23)
 node(x-64,y-40,1)
 ;[32,36,45].forEach((p,i)=>{
  const [u,v]=xy(p),a=Math.atan2(y-v,x-u)
  const dx=Math.cos(a),dy=Math.sin(a)
  arrow(u+32*dx,v+32*dy,x-50*dx,y-50*dy)
  node(u+(i===2?48:0),v+(i===2?16:-55),i+2)
 })
}
function boss(s){
 const king=s.mobs[0]
 box(178,70,586,68,'#100e18ed','#f4c269')
 text('VAULT WARDEN',196,92,24,gold)
 text(king.hp+' HP    ◆ '+king.armor+' ARMOUR',747,92,20,'#fff6cf','right')
 for(let j=0;j<24;j++)box(195+23*j,111,21,15,j<king.hp?'#ef3850':'#4b2336')
 arc(s)
 beam(518,370,518,496)
 glow(518,434,62,'#ff593b88')
 text('۞',518,435,56,'#ffcd69','center','serif')
 arrow(429,435,485,435);arrow(551,435,655,435)
 node(711,379,1);node(559,404,2)
 node(466,504,3);node(477,329,4)
 label('CURSED TAX',590,548,'#521423','#ffda96',18)
 burst(352,355,104,gold)
 label('☠  KILL',352,283,'#a91933','white')
 label('RELICS BURST',350,483,'#342012',gold)
 label(s.kills+' slain  -  '+s.gold+'g  -  '+s.seen.length+' rooms',229,567)
}
function card(s,{a,after},i,active){
 const x=12+462*i,y=612,item=s.bag[s.slot],delta=after.hp-s.hp,k=after.kills-s.kills
 const lethal=after.hp<=0
 box(x,y,458,71,active?gold:'#65718a')
 box(x+3,y+3,452,65,active?'#362a19':'#1d2432')
 box(x+12,y+11,49,49,active?gold:'#45516b')
 text('QE'[i],x+36,y+37,31,active?ink:'white','center')
 const loss=s.bag.length>after.bag.length
 let price=(delta>0?'+':'')+delta+' HP'
 if(loss)price+='   •   Lose '+item.price+'g '+(item.id===24?'flask':item.id===2?'sword':items[item.id].kind)
 else if(a.kind==='rest'&&s.gold>=10)price+='   •   −10g'
 else if(item&&i&&!lethal)price+='   •   '+items[item.id].name+' kept'
 text(a.name,x+75,y+22,23,active?'#ffe294':'#fff')
 text(price,x+75,y+49,19,delta<0?'#ff929a':'#ede4cf')
 if(lethal||k)label(lethal?'LETHAL':k+' KILL'+(k===1?'':'S'),x+397,y+34,lethal?'#c51739':gold,lethal?'white':ink,18)
}
export function overlay(s,ui,opts){
 const events=opts[ui.choice].after.events
 const special=!ui.choice&&!s.slot
 if(s.scene==='mid')mid()
 else if(s.scene==='betrayal')betrayal()
 else if(special&&s.scene==='cover'&&s.aim===35)cover(s)
 else if(special&&s.scene==='boss'&&s.aim===57)boss(s)
 else {
  let [x,y]=xy(s.p)
  events.forEach((e,i)=>{
   const [u,v]=xy(e.p),b=v-20
   if(Math.hypot(u-x,b-y)>45)arrow(x,y,u,b)
   node(u,b,i+1);x=u;y=b
  })
 }
 if(ui.result)label(ui.result.slice(0,68),472,90)
 if(s.shrine.length&&s.scene!=='betrayal'){
  box(12,547,920,56,'#10141af5','#d2a764')
  s.shrine.forEach((id,i)=>{
   text('['+'JKL'[i]+'] '+feats[id].name,165+306*i,564,19,gold,'center')
   text(feats[id].desc,165+306*i,587,14,'#fff','center')
  })
 }
 if(s.scene==='mid'){
  box(12,612,920,98,'#321f1c','#ff9b44')
  text('TITHE RESOLVING',472,640,30,gold,'center')
  text('MUTATION   +   RIVAL CLASH   +   ALARM!',472,682,27,'#fff','center')
 }else{
  opts.forEach((o,i)=>card(s,o,i,ui.choice===i))
  let caption=events.map((e,i)=>i+1+' '+e.name).join('  →  ')
  if(s.scene==='betrayal')caption='GILDING CURSE   →   LIVING BAIT   →   PACK BETRAYAL'
  if(s.scene==='boss'&&special)caption='SWORD   →   CURSED TAX   →   TWIN BALLISTAE   →   RELICS BURST'
  const m=s.mobs.find(m=>m.p===ui.inspect),t=s.traps.find(t=>t.p===ui.inspect)
  if(m){
   const d=species[m.type]
   caption=(m.power?d.apex:d.name)+' • '+m.hp+' HP • '+tags[d.tag]+' '+d.tier+' • '+d.attack+' '+d.damage+' dmg / range '+d.range
  }else if(t)caption=traps[t.id].name
  text(caption||'WASD move   •   Click to aim   •   1–6 equip',15,702,Math.min(19,1280/Math.max(1,caption.length)),gold)
  text('ENTER  ↵  COMMIT',928,702,18,'#fff','right')
 }
 if(ui.help||s.end)guide(s)
}
function guide(s){
 box(95,123,755,413,'#0c1421fa','#efbd63')
 text(s.end||'FIELD GUIDE',472,166,32,gold,'center')
 const lines=s.end?['Floor '+s.f+'  •  '+s.seen.length+' chambers  •  '+s.turn+' turns',
  s.kills+' slain    '+s.throws+' tithes    '+s.gold+' gold','R  /  Begin a new descent']:
 ['WASD or arrows move and strike. Follow » doors to room 8.',
 'Step on ≋ to descend. Defeat the Warden on floor nine.',
 'Click a tile or use Shift + arrows to aim. 1–6 equip.',
 'Q previews a throw. E previews a strike, pickup or rest.',
 'Enter or Space commits. Click a selected card to commit.',
 'Match colour and tier. Rivals shove each other for loot.',
 'Kill a crowned claimant for an upgraded drop. ! = danger.',
 'Blood costs 3 HP. Rest trades 10g for 5 HP.',
 'Z X C V cast for 2 HP. J K L choose a shrine law. H closes.']
 lines.forEach((l,i)=>text(l,472,218+i*34,19,'white','center'))
}
