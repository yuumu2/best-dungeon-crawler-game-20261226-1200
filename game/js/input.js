import {dist,options} from './tithe_throw.js'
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
   if(p>=0&&p<80&&dist(p,s.aim)===1&&!s.walls.includes(p))s.aim=p
  }
  if(k==='q'||k==='e'){
   ui.choice=Number(k==='e')
   if(['mid','betrayal'].includes(s.scene))s.scene=''
  }
  if(k==='enter'||k===' ')return act(options(s)[ui.choice])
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
  const r=canvas.getBoundingClientRect(),x=(e.clientX-r.left)*1000/r.width,y=(e.clientY-r.top)*800/r.height,s=get()
  if(s.end||ui.help){if(click)key(s.end?'r':'h');return}
  if(click){
   if(x>755){
    if(y>742)key('h')
    else if(y>=434&&y<692)key(String(1+Math.floor((y-434)/43)))
    else if(y>=297&&y<401)key('zxcv'[Math.floor((y-297)/26)])
    return
   }
   if(y>=697){const i=Number(x>380);key(ui.choice===i?'enter':'qe'[i]);return}
   if(s.shrine.length&&y>=603&&y<=651&&x>=136&&x<703){key('jkl'[Math.floor((x-136)/189)]);return}
  }
  if(x>=39&&x<719&&y>=119&&y<663){
   const p=Math.floor((x-39)/68)+10*Math.floor((y-119)/68)
   if(click&&dist(s.p,p)===1&&e.shiftKey)return act({kind:'move',p})
   if(click&&!s.walls.includes(p)){s.aim=p;ui.choice=0}
   ui.inspect=click?false:p
   draw()
  }
 }
 canvas.addEventListener('click',e=>pointer(e,true))
 canvas.addEventListener('pointermove',e=>pointer(e,false))
}
