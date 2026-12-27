import {species} from './data_species.js'
import {items} from './data_items.js'
import {traps} from './data_traps.js'
import {threatens} from './covet_engine.js'
export const c=document.querySelector('canvas').getContext('2d')
c.scale(2,2)
export const colors=['#f3bd53','#64cde6','#ff6846','#b38aff']
export const xy=p=>[58+p%10*92,94+(p/10|0)*68]
export function box(x,y,w,h,col,border){
 c.fillStyle=col;c.fillRect(x,y,w,h)
 if(border){c.strokeStyle=border;c.lineWidth=1;c.strokeRect(x+.5,y+.5,w-1,h-1)}
}
export function text(t,x,y,size=18,col='#e6e6ec',align='left',font='Arial,sans-serif',weight=800){
 c.font=weight+' '+size+'px '+font;c.fillStyle=col;c.textAlign=align;c.textBaseline='middle';c.fillText(t,x,y)
}
export function line(x,y,u,v,color,w=1){
 c.beginPath();c.moveTo(x,y);c.lineTo(u,v);c.strokeStyle=color;c.lineWidth=w;c.stroke()
}
export function disc(x,y,r,col){
 c.fillStyle=col;c.beginPath();c.arc(x,y,r,0,7);c.fill()
}
export function glow(x,y,r,col){
 const g=c.createRadialGradient(x,y,0,x,y,r)
 g.addColorStop(0,col);g.addColorStop(1,'transparent');box(x-r,y-r,r*2,r*2,g)
}
const art={
 bell:'....ggg..../...ghhhg.../..ghwwhhg../..ghwhhhg../..ghhhgga../..ghhhgga../.ghhhgggga./hhhhhhhhhhh/....ggg....',
 chest:'.ggggggggg./ghhhhhhhhha/gaaggggaaag/ggggwhggggg/aaagwwgaaag/gaaggggaaag/ggggggggggg',
 king:'h......g......h/hh....ghg....hh/.hg..ghwhg..gh./.ghhhhhhhhhhhg./..aagggggggaa../..gkkwwkwwkkg../h.agakkgkkaga.h/hh.aggagagga.hh/hhhgaagwgaaghhh/ggghagwwwgahggg/gaaahagwgahaaag/ghhaaggaggaahhg/aga.gghhhgg.aga/....gaakaag..../...ghha.ahhg.../..gggga.agggg..',
 beak:'....ahha..../...ahhhaa.../..aahwwahggg/..ahhaaagg../.ahhhha...../ahhahha...../aahhhaaa..../.aaahhaa..../..a.ag.ag...',
 hood:'.....gg....../....ahha...../...ahhhha..../..ahhhaaah.../.ahkkwwkkha../..ahakkaha.../.ahhaagahha../ahhhaaagahha./.aahhhhhhaa../..aahggahaa../..aaa..aaa...',
 hound:'h..h.....h..h/ha.ha...ah.ah/ahhaahhhaahha/.ahhhhhhhhha./..awkahahwa../..haahhhaah../..aaakwkaaa../.ahhakkkahha./.ahhawwwahha./.aaa.....aaa.',
 eel:'...aaa......./..ahhha....../.ahhwwha...../..aaahha...../....ahha...../...ahha....h./..ahha....ah./.ahha....aha./.ahhhaaaaha../..aahhhhha.../....aaaa.....',
 beetle:'......h....../.....aha...../.....aha...../..haahhhaah../.ahhakkakhha./aahhawwwahhaa/.ahhaahaahha./aahhhahahhhaa/.ahhha.ahhha./.a.aaa.aaa.a.',
 drake:'a.......a..h./ha.....ahaah./hha...ahhhha./ahha..ahwhaaa/aahhhaahhhhhh/.ahhhhhhaa.../..ahhhha...a./..aahhhaaaha./..aa..aaaaa../..ha...ha....',
 devil:'hh.........hh/ahh.......hha/.ahhaaaaahha./..ahhhhhaha../..akwkkwka.../..ahawwaaha../.ahhhaaahhha./aahhagggahhaa/..ahhhhhha..a/..aaa..aaa.aa/..aaa..aaaaa.',
 hydra:'.....aha...../.a..ahhha..a./aha.awkwa.aha/hwha.aha.ahwh/ahha.aha.ahha/.aha.aha.aha./..ahhahhhha../...ahhhhha.../..aahhhhhaa../.aaa.....aaa.',
 kiln:'...h.h.h...../..ahaahah..../.aaaaaaaaa.../ahhhhhhahhaaa/ahkkwwkkahhaa/.aaaaaaaaaa../ahhagggaahhha/ahagwwwgaahha/aaahggghaaaaa/..aaaaaaa..../..aha.aha....',
 saint:'....ggggg..../...g.....g.../h...ahhha...h/hh..ahhha..hh/ahhawkkkwahha/.ahhahhhahha./..ahahhhaha../.a.ahhghha.a./...ahhghha.../..ahhhghhha../..aaaaaaaaa..',
 moth:'hh..a...a..hh/hhha.a.a.ahhh/ahhhaahahhhha/ahwwawkwaawha/.ahhahhhahha./..aaagagaaa../.ahhaahaahha./ahwwha.ahwwha/.ahha...ahha./..aa.....aa..',
 lich:'..g..g..g..../..ggggggg..h./..hhhhhhh.aha/..hkkhkkh..g./..hwkhkwh..g./...ahhha...g./.ahhahhahhag./ahhaaagaaahg./..ahhaghha.g./.ahhaahaaha../.aa..aa..aa..',
 hero:'......www....../....wwhhhw...../...whhhbbbw..w./..whhbbbbbbw.ww/..whkkkkkkbw.ww/.whkkwkkwkkwwsw/.whbkkkkkkbwwsw/..wbhhhhbbw.wsw/.wbbboooobwwgog/wbbwhhghhhww.g./wbkwhhghhhkw.../wwkwggogggkw.../.wwsswkwssw..../..www...www....',
 wolf:'a.........a../aa.......aa../aha..aa.aha../.haahhhhhha../.ahhhaahhhha./.aakkkhkkkaa./.akwwkkwwka../..ahhkkhhha../...akwwkka.../..haakkkaha../.ahhhaahhhaa./.aa..aa..aaa.',
 rat:'..aaa...aaa../.ahhha.ahhha./.ahhaaaahhha./..ahhhhhaaa../..aahhhhaaa../..kwwkkwwkaa./..hhkkkhhaa.a/...awwwwaaa.a/..ahhahhaaaa./..aaaaaaa..../.aa.....aa...',
 wing:'a...........a/aa.........aa/ahha..a..ahha/ahha.aaa.ahha/ahhaahhhaahha/aahhawkwaahaa/a.aahkkkhaa.a/...aahhhaa.../....aaaaa..../....a...a....',
 helm:'.....hh....../...ahhhha..../..ahhhhhha..h/.ahhhwhhhha.h/.aaahhhaaaa.h/.kkwwkwwkk.h./.ahakhakha.h./..aahhhaa..h./ahhaaahaahhga/ahahhghhaaa../aa.aaaaaa..../..aah..haa...',
 horn:'a.........a../aa.......aa../.ahaaaaaaha../.ahhhhhhhaa../..akkakkkka../..awwkkwwaa../..aaawwaaa.../.haaaaaaaah../.aahhahhaaa../..aa....aa...',
 block:'...aaaaaaa.../..ahhhhhaaa../..aakkwwkaa../...aaaaaaa.../ahhaahhhaahha/ahhahhwhhahha/aaaahhghhaaaa/aha.aaaaa.aha/aaa.ahhha.aaa/...aa...aa.../..aaa...aaa..',
 crown:'h....h....h../hh..hhh..hh../.hhhhhhhhh.../.aggggggga.../.aahhhhhaa.../.akwwkwwka.../..ahhkhha..../haaaaaaaaah../hhahhghhahh../aaahggghaaa../..aahhhaa..../.aaa...aaa...',
 eye:'.....aaa...../...aahhhaa.../..ahhwwwhha../.ahwwkkkwwha./ahwwkkwkkwwha/.ahwwkkkwwha./..ahhwwwhha../...aahhhaa.../..a.aa.aa.a../.a..a...a..a.',
 spider:'a....a....a../.a.aaaaa.a.../a.ahhhhha.a../.aawwkwwaa.../..aakkkkaa.../aaahhhhhaaa../a.ahhhhha.a../.a.aaaaa.a.../a...a.a...a..',
 slug:'....h...h..../....a...a..../...aahhhaa.../...awkkkwa.../..ahhhaaahaa./.ahhaahhhhhaa/ahhaahhaahhaa/aaaaaaaaaaaaa',
 hat:'......aaa..../.....ahha..../....ahha...../...ahhhaa..../.ahhhhhhaaa../aaaaaaaaaaaaa/..akkwwkka.../...akkkka..../..aahhhaa..../.ahhahhhaa.../aaaaaaaaaaa..',
 skull:'...aaaaa..../..ahhhhha.../.ahhhhhhha../.hkkhhkkha../.hwwhhwwha../..hhkkhha.../...hkhkh..../..aaaaaaa.../.ahhaahhha../..ahhhhaa...',
 flask:'...ggg.../...hhh.../...a.a.../..h...a../.h..w..a./.hbbbbba./.hwbbbba./.hbbbaaa./..aaaaa..',
 cup:'hhhhhhhhh/hgggggggh/ahgggggha/.ahgggga./..aaaaa../....g..../....g..../..hggga../.hhhhhhh.',
 gem:'...hhh.../..hwhha../.hwhhgaa./hhhhhggga/ahhhgggaa/.ahgggaa./..aggaa../...aaa...',
 sword:'.......hh/......hwh/.....hwh./....hwh../.g.hwh.../..gwh..../...g...../..a.g..../.g...g...',
 hammer:'...hhha../..hhhhha./.ahhwhhha/..ahhhha./...agha../...g...../..g....../.g.......',
 flame:'...h../..hh../.aha.h/ahhhha/ahwwha/.ahha.'
}
function sprite(key,x,y,k,h,a,b='#345577',edge='#090b14'){
 const rows=art[key].split('/'),pal={h,a,b,w:'#fff9e3',k:'#11121e',g:'#efac39',o:'#974424'}
 for(const outline of [true,false])rows.forEach((row,j)=>[...row].forEach((ch,i)=>{
  if(ch==='.')return
  const u=Math.round(x+(i-rows[0].length/2)*k),v=Math.round(y+(j-rows.length/2)*k)
  if(outline)box(u-2,v-2,k+4,k+4,edge)
  else box(u,v,k,k,pal[ch])
 }))
}
export function icon(id,x,y,k=3){
 const t=items[id],key=id<2?'hammer':t.kind==='weapon'?'sword':id===38?'cup':t.kind==='bait'?'flask':'gem'
 sprite(key,x,y,k,id===38?'#fff196':colors[t.tag],['#ac6423','#35718c','#a33420','#6939a2'][t.tag],id===24?'#4dceff':colors[t.tag])
}
function stone(x,y,w,h,t){
 box(x,y,w,h,'#10141e');box(x+2,y+2,w-4,h-5,t)
 box(x+3,y+2,w-7,2,'#ffffff12');box(x+3,y+5,2,h-11,'#ffffff08')
 box(x+w-5,y+5,3,h-9,'#0002');box(x+2,y+h-7,w-4,3,'#0003')
}
function torch(x,y){
 box(x-5,y,10,23,'#15121a');box(x-9,y,18,6,'#7c5840')
 glow(x,y-5,119,'#ff882896');sprite('flame',x,y-8,4,'#ffbe38','#e34920')
}
function shadow(x,y,r=30){
 c.fillStyle='#01041099';c.beginPath();c.ellipse(x,y+21,r,11,0,0,7);c.fill()
}
function column(x,y,b){
 const h=['#689899','#af805f','#96836c','#998d89','#ffcd60'][b]
 const a=['#284a53','#533b33','#51443c','#665e65','#7a431d'][b]
 stone(x-35,y-28,70,62,a)
 for(let j=-2;j<=2;j++)box(x+j*12-5,y-22,7,46,h)
 for(const dy of [-34,21])stone(x-43,y+dy,86,16,h)
 if(!b)for(let j=0;j<13;j++)box(x-40+j*6,y-30,6,6+(j*17)%23,j%2?'#548b46':'#88b458')
 if(b===3)sprite('skull',x,y,3,'#b5a79a','#827675')
 if(b===4)text('◆',x,y,28,'#502416','center')
}
function terrain(x,y,p,b){
 const base=['#275065','#34323e','#584743','#554954','#292639'][b]
 stone(x-46,y-34,92,68,base)
 box(x-44,y-31,88,60,'rgba(0,0,16,'+(p*7%10)/65+')')
 if(b===1){
  for(const j of [-38,38])disc(x+j,y-24,2.5,'#69606a')
 }
 if(b<2&&[0,7].includes(p/10|0)){
  const lava=b===1
  if(lava)y+=p<10?-13:13
  box(x-46,y-19,92,38,lava?'#fa5015':'#1385a3')
  glow(x,y,82,lava?'#ff570292':'#02dff465')
  for(let i=0;i<23;i++){
   const u=x-46+(p*41+i*23+i*i)%78,v=y-18+(i*i+7*p)%34
   box(u,v,5+i%12,3,lava?i%2?'#ffad21':'#ffec6b':i%2?'#54e7ed':'#137299')
  }
  for(const j of [-20,19])box(x-46,y+j,92,3,lava?'#ff902f':'#52c4bc')
 }
 if(b===4&&[4,5].includes(p/10|0)){
  box(x-46,y-33,92,66,'#792536')
  const j=p<50?-1:1
  for(const d of [21,30])box(x-46,y+d*j,92,3,'#e7a54c')
  text('◆',x,y,20,'#b8653c','center')
 }
}
function hazard(t,x,y){
 box(x-29,y-24,58,48,'#171624','#a36355')
  if(t.spent&&t.id!==6)return
 if(t.id===0){
  glow(x,y,47,'#ff234585')
  for(const j of [-18,0,18]){
   for(let i=0;i<9;i++)box(x+j-i,y-22+5*i,2*i+2,5,i<3?'#ff364a':'#dcecff')
   box(x+j,y-7,3,30,'#829bb1')
  }
 }else if(t.id===1){
  for(const j of [-1,1]){
   line(x-18,y,x+9,y+26*j,'#ffb749',7)
   line(x+9,y+26*j,x+23,y,'#faf1d7',2)
  }
  line(x-31,y,x+25,y,'#ffc765',6);text('◀',x-26,y,24,'#ff344e','center')
 }else if(t.id===2){
  box(x-24,y-19,48,38,'#e34322','#ff9651')
  for(let j=-18;j<=18;j+=9)box(x+j-3,y-17,6,34,'#292739')
  box(x-25,y-3,50,6,'#171822')
 }else if(t.id===6)sprite('bell',x,y,5,'#ffe583','#b66c22')
 else text(traps[t.id].icon,x,y,34,'#ff9d7a','center','serif')
}
export function board(s){
 const b=(s.f-1)>>1
 c.save();c.beginPath();c.rect(10,58,924,548);c.clip()
 box(10,58,924,548,'#121421','#c0985a')
 for(let p=0;p<80;p++){
  const [x,y]=xy(p)
  terrain(x,y,p,b)
  for(let i=0;i<(b===1?0:15);i++){
   const u=x-27+(p*17+i*i*7)%53,v=y-26+(p*p+i*31)%51
   box(u,v,2+i%5,2,i%3?'#090a1428':'#a9b4cb10')
  }
  if(b!==1&&p%7===2){
   line(x-31,y-18,x-13,y-8,'#10152099',2);line(x-13,y-8,x-18,y+1,'#10152099',2)
   line(x-18,y+1,x+3,y+12,'#10152099',2)
  }
  if(s.walls.includes(p))column(x,y,b)
 }
 for(const x of [33,910])for(const y of [183,496])torch(x,y)
 for(const d of s.doors.concat(s.stairs==null?[]:[{p:s.stairs}])){
  const [x,y]=xy(d.p)
  disc(x,y,31,'#090d19');box(x-31,y,62,32,'#090d19')
  for(let j=0;j<9;j++){
   const a=j*Math.PI/8
   stone(x+29*Math.cos(a)-7,y-29*Math.sin(a)-5,16,15,'#988c7f')
  }
  for(const j of [-1,1])for(let k=0;k<2;k++)stone(x+29*j-7,y+8+k*13,16,15,'#827970')
  c.save();c.translate(x,y+6)
  c.rotate(d.r==null?Math.PI/2:d.p===40?Math.PI:0)
  for(const j of [-1,1])line(12,0,1,j*10,'#ffdd86',4)
  line(-13,0,13,0,'#ffdd86',4);c.restore()
 }
 for(const t of s.traps){
  const [x,y]=xy(t.p)
  hazard(t,x,s.scene==='mid'&&t.id===6?y-12:y)
 }
 if(s.scene==='mid'){
  glow(794,376,70,'#ff471abb')
  hazard({id:0},794,390)
  // The crow and its prize belong only to this frozen resolution frame.
  const crow=species[7]
  s={...s,mobs:[...s.mobs,{type:crow.id,p:64,hp:crow.hp}],
   drops:[...s.drops,{id:2,p:65}]}
 }
 if(s.scene==='betrayal'){
  c.save()
  for(const [p,dx,dy] of [[15,-12,6],[42,9,8],[66,-8,-6]]){
   const [x,y]=xy(p)
   for(const [u,v] of [[-5,3],[7,4],[1,-4]]){
    const cx=x+dx+u,cy=y+dy+v
    disc(cx,cy+1,8,'#633816')
    disc(cx,cy,7,'#ffda47')
    disc(cx,cy,4,'#efa12a')
   }
   text('✦',x+dx-10,y+dy-10,23,'#fffbd2','center')
  }
  c.restore()
 }
 for(const x of s.drops){
  const [u,v]=xy(x.p)
  shadow(u,v);glow(u,v,60,'#ffc129c9')
  c.strokeStyle='#edb546';c.lineWidth=1.5;c.beginPath();c.ellipse(u,v+15,21,7,0,0,7);c.stroke()
  if(x.blood)text('♦',u,v,35,'#ff435a','center')
  else if([40,43,14].includes(x.id))sprite('chest',u,v,5,'#ffe382','#a64221')
  else icon(x.id,u,v-4,5)
  text('✦',u+20,v-16,13,'#ffe58b','center')
 }
 for(const m of s.mobs){
  const [x,y]=xy(m.p),d=species[m.type],k=m.power?5:4.5
  shadow(x,y)
  if(m.type===23){
   const center=x+(s.scene==='boss'?36:18)
   glow(center,y-32,119,'#ffa51c55')
   sprite('king',center,y-39,9,'#ffe496','#3a354a')
   m.hoard?.forEach((id,i)=>{
    const u=center+(i?1:-1)*84
    glow(u,y-75,53,'#ffce47cf');icon(id,u,y-75,5)
   })
   continue
  }
  if(s.scene==='mid'&&m.type===8){
   glow(x+30,y+9,125,'#48faffdd')
   sprite('block',x+30,y+14,9,'#87ffff','#20659b','#345577','#ffe388')
   sprite('hammer',x+116,y-17,10,'#fff478','#148ae8','#fff','#a4ffff')
   continue
  }
  const bait=m.gild||s.scene==='betrayal'&&m.ally
  const tint=s.scene==='betrayal'&&({18:['#fff9eb','#908997'],22:['#c493ff','#6d39bc'],17:['#ff5268','#961834']})[m.type]
  const h=bait?'#ffe366':tint?tint[0]:colors[d.tag]
  glow(x,y,bait?94:51,bait?'#ffdb26fc':m.power?'#e553edaa':h+'55')
  if(bait){c.strokeStyle='#40ffcb';c.lineWidth=6;c.beginPath();c.ellipse(x,y+23,42,13,0,0,7);c.stroke()}
  sprite(d.body,x,y-3,bait?6:k,h,bait?'#d5790b':tint?tint[1]:['#ae512c','#29689a','#ad2739','#693aa3'][d.tag])
  box(x-18,y+22,36,5,'#10101a');box(x-17,y+23,34*Math.min(1,m.hp/d.hp),3,'#e65556')
  text('◆'.repeat(d.tier),x,y-29,9,h,'center')
  if(m.power||m.gild)text('♛',x+23,y-21,20,'#ffd458','center')
  if(threatens(m,s.p))text('!',x-24,y-16,18,'#ff7760','center')
 }
 const [x,y]=xy(s.p)
 shadow(x,y);glow(x,y,68,'#77eeff80');sprite('hero',x,y,5,'#95ffff','#138999','#23678e','#f7ffff')
 c.restore()
}
