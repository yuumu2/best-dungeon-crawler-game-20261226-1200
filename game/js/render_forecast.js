import {c,box,text,line,disc,xy,glow} from './render_board.js'
import {feats} from './data_feats.js'
import {items} from './data_items.js'
import {species,tags} from './data_species.js'
import {traps} from './data_traps.js'
const amber='#ffbd4a',gold='#d7b67d'
function chain(s,events){
 let [x,y]=xy(s.p)
 events.forEach((e,i)=>{
  const [u,v]=xy(e.p),a=u+(s.scene==='boss'?[0,-23,-23,23,23][i]||0:0),b=v-23-(events.slice(0,i).some(t=>t.p===e.p)?30:0)
  const theta=Math.atan2(b-y,a-x)
  const dx=Math.cos(theta),dy=Math.sin(theta)
  const start=i?14:32
  if(Math.hypot(a-x,b-y)>start+14){
   line(x+dx*start,y+dy*start,a-dx*14,b-dy*14,'#21170e',6)
   line(x+dx*start,y+dy*start,a-dx*14,b-dy*14,amber,2.5)
   for(const j of [-1,1])line(a-dx*15,b-dy*15,a-dx*22+dy*j*5,b-dy*22-dx*j*5,amber,2.5)
  }
  glow(a,b,25,'#ffb62566');disc(a,b,15,'#21170e');disc(a,b,13,amber);disc(a,b,10.8,'#382414')
  text(i+1,a,b,14,'#ffdb82','center','monospace',700)
  x=a;y=b
 })
}
function card(s,o,i,active){
 const {a,after}=o,x=16+367*i,y=697
 const delta=after.hp-s.hp,kills=after.kills-s.kills
 const item=s.bag[s.slot]
 const spent=s.bag.length>after.bag.length
 let price=(delta>0?'+':'')+delta+' HP'
 if(spent)price+='   lose '+item.price+'g '+(item.id===24?'flask':item.id===2?'sword':items[item.id].kind)
 else if(a.kind==='rest'&&s.gold>=10)price+='   −10g'
 else if(item&&i)price+='   '+items[item.id].name+' kept'
 box(x,y,359,70,active?'#30271c':'#191c26',active?'#c99240':'#45424a')
 box(x+13,y+14,39,41,active?'#e7ae51':'#30313c',active?'#fed582':'#63616b')
 text('QE'[i],x+32,y+35,22,active?'#261c14':'#d6cbb9','center','monospace',700)
 text(a.name,x+65,y+22,18,active?'#ffda96':'#d6cbb9','left','Georgia,serif',700)
 text(price,x+65,y+48,12,delta<0?'#e98784':'#b9b5ae')
 if(kills)text(kills+' KILL'+(kills>1?'S':''),x+345,y+49,12,amber,'right')
}
export function overlay(s,ui,opts){
 const [x,y]=xy(s.aim),mid=s.scene==='mid',betray=s.scene==='betrayal'
 const events=mid||betray?s.events:opts[ui.choice].after.events
 if(mid){
  for(let i=0;i<3;i++){
   c.strokeStyle='#df9656';c.lineWidth=2;c.beginPath();c.arc(...xy(37),25+i*7,-1.3,1.3);c.stroke()
  }
  for(let i=0;i<6;i++)line(302+i*23,354,315+i*23,354,'#6cccdf',3)
  text('Ω',549,357,31,'#ecac55','center','serif')
  text('⚔',481,427,30,'#e1895d','center','serif')
 }else if(!ui.help){
  if(!ui.choice&&!betray){
   box(x-31,y-31,62,62,'#ffc34710',amber)
   if(!s.drops.some(d=>d.p===s.aim)&&!s.mobs.some(m=>m.p===s.aim))text('✧',x,y+4,29,amber,'center')
  }
  if(betray){
   for(const e of events.slice(1)){
    const [u,v]=xy(e.p)
    line(u,v-21,x,y-21,amber,2)
   }
   events.forEach((e,i)=>{
    const [u,v]=xy(e.p)
    disc(u,v-21,13,amber);disc(u,v-21,11,'#261a10')
    text(i+1,u,v-21,14,amber,'center')
   })
  }else chain(s,events)
 }
 function banner(msg,y,w=460){
  box(379-w/2,y,w,31,'#10121bf5','#776042')
  text(msg,379,y+16,13,gold,'center')
 }
 if(mid)banner('Storm Colossus  •  Thunder Hammer   /   Alarm +1 hunter',131)
 if(ui.result)banner(ui.result.slice(0,73),125,624)
 if(betray)banner('GILDING CURSE   /   Your ally is living bait',132)
 if(s.scene==='boss'){
  banner('VAULT WARDEN   •   24 HP   /   2 armour   /   2 relics',134)
  banner('RECORD    '+s.kills+' slain    '+s.gold+'g    '+s.seen.length+' rooms',600,366)
 }
 if(s.shrine.length&&!ui.help){
  box(49,603,660,48,'#161720f7','#756040')
  text('SHRINE',62,618,11,gold)
  s.shrine.forEach((id,i)=>text('['+'JKL'[i]+'] '+feats[id].name,136+i*189,618,13,gold))
  text(s.shrine.map(id=>feats[id].desc).join('  ·  '),379,638,10,'#aba6a3','center')
 }
 opts.forEach((o,i)=>card(s,o,i,ui.choice===i))
 const m=s.mobs.find(m=>m.p===ui.inspect),t=s.traps.find(t=>t.p===ui.inspect&&!t.spent)
 const d=m&&species[m.type]
 let caption=events.map((e,i)=>(i+1)+' '+e.name).join(' → ')
 if(ui.inspect!==false)caption=d?(m.power?d.apex:d.name)+' • '+m.hp+' HP • '+tags[d.tag]+' '+d.tier+' • '+d.attack+' '+d.damage+' dmg / range '+d.range:t?traps[t.id].name:caption
 if(!caption)caption='Move with WASD  ·  Click to aim  ·  1–6 equip  ·  H guide'
 text(caption,18,784,Math.min(12,905/caption.length),'#bc9d6c')
 text('ENTER  ↵  COMMIT',742,784,12,'#c3b8a0','right')
 if(s.end||ui.help){
  box(79,193,600,376,'#0f131efc','#b18d55')
  text(s.end||'FIELD GUIDE',379,236,29,gold,'center','Georgia,serif',700)
  const lines=s.end?['Floor '+s.f+'  •  '+s.seen.length+' chambers  •  '+s.turn+' turns',
   s.kills+' slain    '+s.throws+' tithes    '+s.gold+' gold','R  /  Begin a new descent']:
  ['WASD / arrows move and strike. Follow » doors to room 8.',
   'Step on ≋ to descend. Break the Warden on floor nine.',
   'Click a tile or use Shift + arrows to aim. 1–6 equip.',
   'Q previews a throw. E previews a strike, pickup or rest.',
   'Enter / Space commits. Click a selected card to commit.',
   'Match colour and tier diamonds. Rivals shove for loot.',
   'Kill a crowned claimant for an upgraded drop. ! = danger.',
   'Empty bag? Blood costs 3 HP. Rest trades 10g for 5 HP.',
   'Z X C V cast at aim for 2 HP. J K L choose a shrine law.',
   'Hover a hunter to inspect. H closes this guide.']
  lines.forEach((l,i)=>text(l,379,285+i*27,14,'#c5c0b6','center'))
 }
}
