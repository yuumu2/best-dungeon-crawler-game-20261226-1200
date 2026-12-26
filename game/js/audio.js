let context
export function sound(kind){
 if(!window.AudioContext)return
 context??=new AudioContext()
 const osc=context.createOscillator(),gain=context.createGain(),t=context.currentTime
 osc.type=kind==='strike'?'sawtooth':'triangle'
 osc.frequency.value=({throw:700,strike:150,spell:950,feat:540})[kind]||210
 osc.frequency.exponentialRampToValueAtTime(70,t+.16)
 gain.gain.setValueAtTime(.06,t);gain.gain.exponentialRampToValueAtTime(.0001,t+.18)
 osc.connect(gain).connect(context.destination);osc.start();osc.stop(t+.2)
}
