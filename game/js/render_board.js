import {species} from './data_species.js'
import {items} from './data_items.js'
import {traps} from './data_traps.js'
import {threatens} from './covet_engine.js'
export const c=document.querySelector('canvas').getContext('2d')
c.scale(2,2)
export const colors=['#f3bd53','#64cde6','#ff6846','#b38aff']
export const xy=p=>[73+p%10*68,153+(p/10|0)*68]
export function box(x,y,w,h,col,border){
 c.fillStyle=col;c.fillRect(x,y,w,h)
 if(border){c.strokeStyle=border;c.lineWidth=1;c.strokeRect(x+.5,y+.5,w-1,h-1)}
}
export function text(t,x,y,size=13,col='#b7b3ac',align='left',font='monospace',weight=500){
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
 glow(x,y-5,78,'#ff882860');sprite('flame',x,y-8,3,'#f89638','#b74020')
}
export function board(s){
 box(15,95,728,592,'#10121b','#6a5941')
 for(let i=0;i<14;i++){
  for(const y of [98,664])stone(18+51.5*i,y,52,21,'#37343a')
  for(const x of [18,720])stone(x,119+i*39,21,39,'#39373e')
 }
 const base=['#283745','#403034','#393336','#302e3c','#303343'][(s.f-1)>>1]
 for(let p=0;p<80;p++){
  const [x,y]=xy(p)
  stone(x-34,y-34,68,68,base)
  box(x-32,y-32,63,61,'rgba(0,0,10,'+((p*73%13)/65)+')')
  for(let i=0;i<15;i++){
   const u=x-27+(p*17+i*i*7)%53,v=y-26+(p*p+i*31)%51
   box(u,v,2+i%5,2,i%3?'#090a1428':'#a9b4cb10')
  }
  if(p%7===2){
   line(x-31,y-18,x-13,y-8,'#10152099',2);line(x-13,y-8,x-18,y+1,'#10152099',2)
   line(x-18,y+1,x+3,y+12,'#10152099',2)
  }
  if(s.walls.includes(p)){
   box(x-31,y-16,62,51,'#14151e')
   for(let j=0;j<3;j++)stone(x-31,y-32+j*18,63,20,'#48474e')
   stone(x-34,y-40,68,28,'#59565a');box(x-22,y-34,44,13,'#373942','#716759')
  }
 }
 for(const x of [29,729])for(const y of [201,564])torch(x,y)
 for(const d of s.doors.concat(s.stairs==null?[]:[{p:s.stairs}])){
  const [x,y]=xy(d.p)
  box(x-24,y-26,48,52,'#10141b','#77684c')
  text(d.r==null?'≋':d.p===40?'«':'»',x,y-5,30,'#d0ac69','center')
  text(d.r==null?'DOWN':'0'+(d.r+1),x,y+15,10,'#b69965','center')
 }
 for(const t of s.traps){
  const [x,y]=xy(t.p)
  box(x-23,y-22,46,44,'#1b1d26','#564042')
  if(!t.spent)text(traps[t.id].icon,x,y,29,'#c17760','center','serif')
  for(const a of [-18,18])for(const b of [-17,17])disc(x+a,y+b,1.7,'#956658')
 }
 for(const x of s.drops){
  const [u,v]=xy(x.p)
  glow(u,v,45,'#f9b31999')
  c.strokeStyle='#edb546';c.lineWidth=1.5;c.beginPath();c.ellipse(u,v+15,21,7,0,0,7);c.stroke()
  if(x.blood)text('♦',u,v,35,'#ff435a','center')
  else icon(x.id,u,v-4,4)
  text('✦',u+20,v-16,13,'#ffe58b','center')
 }
 for(const m of s.mobs){
  const [x,y]=xy(m.p),d=species[m.type],k=m.type===23?5:m.power?4:3.5
  const h=m.gild?'#ffe366':colors[d.tag]
  glow(x,y,41,h+'40')
  sprite(d.body,x,y-3,k,h,['#ae512c','#29689a','#ad2739','#693aa3'][d.tag])
  if(m.hoard)m.hoard.forEach((id,i)=>{
   const u=x+(i?1:-1)*27
   glow(u,y-24,22,'#ffbc3799');icon(id,u,y-24,2)
  })
  box(x-18,y+22,36,5,'#10101a');box(x-17,y+23,34*Math.min(1,m.hp/d.hp),3,'#e65556')
  text('◆'.repeat(d.tier),x,y-29,9,h,'center')
  if(m.power||m.gild)text('♛',x+23,y-21,20,'#ffd458','center')
  if(threatens(m,s.p))text('!',x-24,y-16,18,'#ff7760','center')
 }
 const [x,y]=xy(s.p)
 glow(x,y,49,'#77eeff50');sprite('hero',x,y,4,'#95ffff','#138999','#23678e','#f7ffff')
}
