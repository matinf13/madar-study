/* Orthographic projection of a rotating sphere. Precompute coordinates and lighting once. */
(()=>{
const hero=document.querySelector('article'),reduce=matchMedia('(prefers-reduced-motion:reduce)'),small=matchMedia('(max-width:720px),(pointer:coarse)').matches
const scene=document.createElement('div')
scene.className='sky';scene.ariaHidden='true'
scene.innerHTML='<div class="saturn"><div class="orbitBand"></div><canvas></canvas><div class="orbitBand near"></div><div class="moon"></div></div>'
hero.append(scene)
const canvas=scene.querySelector('canvas'),ctx=canvas.getContext('2d')
if(ctx){
const N=small?176:292,W=512,H=256,tex=new Uint8Array(W*H),frame=ctx.createImageData(N,N),out=frame.data
canvas.width=canvas.height=N
const map=new Int32Array(N*N),light=new Float32Array(N*N),edge=new Float32Array(N*N)
const {sin,cos,sqrt,atan2,PI}=Math
for(let j=0;j<H;j++)for(let i=0;i<W;i++){
 const t=i*2*PI/W,v=j/H
 const u=v+.009*sin(t*4+v*18)+.004*cos(t*9-v*34)+.002*sin(t*20+v*70)
 const storm=Math.exp(-((cos(t)+.96)**2*140+(v-.62)**2*1500))
 tex[j*W+i]=128+48*sin(u*84)+27*cos(u*233)+21*sin(u*401)+13*sin(u*747)+12*sin(t*7+u*38)+storm*24
}
for(let j=0;j<N;j++)for(let i=0;i<N;i++){
 const x=(i+.5)*2/N-1,y=(j+.5)*2/N-1,z=sqrt(Math.max(0,1-x*x-y*y)),k=j*N+i
 if(!z)continue
 const lat=y*.985+z*.172,lon=atan2(x,z*.985-y*.172)
 map[k]=Math.min(255,Math.floor((Math.asin(lat)/PI+.5)*H))*W+Math.floor((lon/PI+.5)*W)
 light[k]=Math.pow(Math.max(0,-x*.36-y*.81+z*.47),.67)
 edge[k]=Math.pow(1-z,2.6);out[k*4+3]=255
}
function spin(ms){
 const shift=Math.floor(ms/72)
 for(let k=0;k<map.length;k++){
 const n=k*4;if(!out[n+3])continue
 const a=map[k],v=tex[(a&~511)+((a+shift)&511)]/255,l=light[k],s=edge[k]
 out[n]=47+179*l+v*(32+66*l)+s*104
 out[n+1]=20+85*l+v*(12+111*l)+s*91
 out[n+2]=103+32*l+v*39+s*112
 }
 ctx.putImageData(frame,0,0)
}
let visible=false,timer,frameId
function run(){
 clearTimeout(timer);cancelAnimationFrame(frameId)
 if(!visible||document.hidden||reduce.matches)return
 spin(performance.now())
 timer=setTimeout(()=>{frameId=requestAnimationFrame(run)},small?115:68)
}
spin(0);hero.classList.add('live')
if('IntersectionObserver' in window)new IntersectionObserver(([e])=>{visible=e.isIntersecting;run()}).observe(hero)
else{visible=true;run()}
document.addEventListener('visibilitychange',run);reduce.addEventListener('change',run)
}
for(let n=0;n<3;n++){
 let layer=document.createElement('div');layer.className='sparks'
 layer.style.cssText='animation-delay:-'+n*2+'s;box-shadow:'+Array.from({length:small?18:40},()=>Math.round(Math.random()*1250)+'px '+Math.round(Math.random()*265)+'px '+(Math.random()<.4?'2':'0')+'px #fff').join(',')
 scene.append(layer)
}
const toggle=document.querySelector('#theme')
let changing=false
toggle.onclick=()=>{
 if(changing)return
 const change=()=>mode(document.documentElement.dataset.mode==='dark'?'light':'dark')
 if(reduce.matches||!document.startViewTransition)return change()
 const r=toggle.getBoundingClientRect(),x=r.left+r.width/2,y=r.top+r.height/2
 const radius=Math.hypot(Math.max(x,innerWidth-x),Math.max(y,innerHeight-y))
 const transition=document.startViewTransition(change)
 changing=true;transition.finished.finally(()=>{changing=false}).catch(()=>{})
 transition.ready.then(()=>document.documentElement.animate({clipPath:[0,radius].map(v=>'circle('+v+'px at '+x+'px '+y+'px)')},{duration:520,easing:'cubic-bezier(.22,.7,.34,1)',pseudoElement:'::view-transition-new(root)'})).catch(()=>{})
}
})()
