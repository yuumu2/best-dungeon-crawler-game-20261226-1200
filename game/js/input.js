import {dist,options} from './tithe_throw.js'
import {spells} from './data_spells.js'
import {items} from './data_items.js'
import {tags} from './data_species.js'
export function bind(canvas,get,ui,act,draw){
 function key(k,shift=false){
  const s=get()
  if(s.end){if(k==='r')act({kind:'reset'});return}
  if(k==='h'||k==='escape'){ui.help=!ui.help;draw();return}
  if(ui.help)return
  ui.inspect=false
  const delta={arrowleft:-1,a:-1,arrowright:1,d:1,arrowup:-10,w:-10,arrowdown:10,s:10}[k]
  if(delta){
   const p=(shift?s.aim:s.p)+delta
   if(!shift)return act({kind:'move',p})
   if(p>=0&&p<80&&dist(p,s.aim)===1&&!s.walls.includes(p)){
    s.aim=p
    if(s.scene==='betrayal')s.scene=''
   }
  }
  if(k==='q'||k==='e'){
   ui.choice=Number(k==='e')
   if(s.scene==='mid'||(k==='q'&&s.scene==='betrayal'))s.scene=''
  }
  if(k==='enter'||k===' '){
   if(s.scene==='betrayal'&&!ui.choice)return act({kind:'spell',id:1,p:s.aim})
   return act(options(s)[ui.choice])
  }
  if(s.bag[Number(k)-1])s.slot=Number(k)-1
  const i='zxcv'.indexOf(k),j='jkl'.indexOf(k)
  if(i>=0)return act({kind:'spell',id:s.slots[i],p:s.aim})
  if(j>=0&&s.shrine[j]!=null)return act({kind:'feat',id:s.shrine[j]})
  draw()
 }
 window.addEventListener('keydown',e=>{
  if(e.ctrlKey||e.metaKey||e.altKey)return
  e.preventDefault();if(!e.repeat)key(e.key.toLowerCase(),e.shiftKey)
 })
 function pointer(e,click){
  const r=canvas.getBoundingClientRect(),x=(e.clientX-r.left)*1280/r.width,y=(e.clientY-r.top)*720/r.height,s=get()
  const slot=s.bag[Math.floor((y-386)/54)]
  const spell=x>=956&&x<1268&&y>=259&&y<346
  canvas.title=spell?spells[s.slots[Math.floor((x-956)/78)]].name:
   x>=956&&slot?tags[items[slot.id].tag]+' • Tier '+slot.tier+' • '+items[slot.id].equip:''
  if(s.end||ui.help){if(click)key(s.end?'r':'h');return}
  if(click){
   if(x>=944){
    if(y>=386&&y<710)key(String(1+Math.floor((y-386)/54)))
    else if(y>=259&&y<346&&x>=956&&x<1268)key('zxcv'[Math.floor((x-956)/78)])
    return
   }
   if(y>=610){
    const i=Number(x>=472)
    if(!i&&s.scene==='betrayal')key('x')
    else key(ui.choice===i?'enter':'qe'[i])
    return
   }
   if(s.shrine.length&&s.scene!=='betrayal'&&y>=547&&y<=604&&x>=12&&x<930){key('jkl'[Math.floor((x-12)/306)]);return}
  }
  if(x>=12&&x<932&&y>=60&&y<604){
   const p=Math.floor((x-12)/92)+10*Math.floor((y-60)/68)
   if(click&&dist(s.p,p)===1&&e.shiftKey)return act({kind:'move',p})
   if(click&&!s.walls.includes(p)){
    if(s.scene==='betrayal'&&p!==s.aim)s.scene=''
    s.aim=p;ui.choice=0
   }
   ui.inspect=click?false:p
   draw()
  }
 }
 canvas.addEventListener('click',e=>pointer(e,true))
 canvas.addEventListener('pointermove',e=>pointer(e,false))
}
