import {stage,step,forecast} from './covet_engine.js'
import {board} from './render_board.js'
import {rail} from './render_rail.js'
import {overlay} from './render_forecast.js'
import {sound} from './audio.js'
import {bind} from './input.js'
import {checks} from './validate.js'

const params=new URLSearchParams(location.search)
let state=stage(params.get('scene')||'')
const ui={choice:0,help:false,inspect:false}
let feedback
function draw(){
 rail(state,ui)
 board(state)
 overlay(state,ui,forecast(state))
}
function act(a){
 const before=state
 state=a.kind==='reset'?stage(''):step(state,a)
 ui.choice=0;ui.inspect=false
 clearTimeout(feedback)
 ui.result=''
 if(state.turn>before.turn&&state.f===before.f&&state.r===before.r){
  const delta=state.hp-before.hp,k=state.kills-before.kills
  const log=state.events.map(e=>e.name).join('  ›  ')
  if(log||delta||k)ui.result=(delta>0?'+':'')+delta+' HP    '+(k?k+' slain    ':'')+log
  feedback=setTimeout(()=>{ui.result='';draw()},1150)
 }
 sound(a.kind);draw()
}
bind(document.querySelector('canvas'),()=>state,ui,act,draw)
draw()
if(params.get('validate')==='1')checks()
