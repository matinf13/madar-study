(()=>{
const reduced=matchMedia('(prefers-reduced-motion:reduce)')
const host=document.querySelector('#grid')||document

function glint(e){
 if(reduced.matches||e.type==='pointermove'&&e.pointerType!=='mouse')return
 const tile=e.target.closest('#grid a,.glass-card,.chapter-chip,.card,.action-btn,.btn-enter')
 if(!tile||tile.closest('.flip-card')||(!tile.matches('#grid a')&&tile.querySelector('textarea:focus')))return
 const r=tile.getBoundingClientRect()
 let shine=tile.querySelector(':scope > .madarLight')
 if(!shine){
  if(getComputedStyle(tile).position==='static')tile.style.position='relative'
  shine=document.createElement('span');shine.className='madarLight';shine.ariaHidden='true'
  tile.append(shine)
  tile.addEventListener('pointerleave',()=>shine.style.opacity='0')
 }
 shine.style.background='radial-gradient(ellipse 150px 110px at '+(e.clientX-r.left)+'px '+(e.clientY-r.top)+'px,#ffffff42,transparent 88%)'
 if(e.pointerType==='mouse')shine.style.opacity='1'
 else shine.animate([{opacity:0},{opacity:1,offset:.18},{opacity:0}],{duration:560})
}
let nextFrame=0,latest
host.addEventListener('pointermove',e=>{
 if(e.pointerType!=='mouse'||reduced.matches)return
 latest=e
 if(!nextFrame)nextFrame=requestAnimationFrame(()=>{
 nextFrame=0
 if(latest.target.isConnected&&latest.target.matches(':hover'))glint(latest)
 })
},{passive:true})
host.addEventListener('pointerdown',glint,{passive:true})
if(host!==document)return
let prev=0
function gauge(anchor,value){
 const pct=Math.max(0,Math.min(100,Math.round(value)||0))
 let ring=anchor.querySelector('.orbitMeter')
 if(!ring){
 ring=document.createElement('span');ring.className='orbitMeter'
 ring.innerHTML='<svg viewBox="0 0 48 48" aria-hidden="true"><circle cx="24" cy="24" r="20"/><circle cx="24" cy="24" r="20" pathLength="100" stroke-dasharray="100"/></svg><b></b>'
 anchor.append(ring)
 }
 if(ring.dataset.value===String(pct))return
 ring.dataset.value=pct
 ring.querySelector('b').textContent=pct.toLocaleString('fa-IR')+'٪'
 const arc=ring.querySelector('circle:last-child')
 arc.style.strokeDashoffset=100-pct
 if(!reduced.matches&&prev!==pct)arc.animate([{strokeDashoffset:String(100-prev)},{strokeDashoffset:String(100-pct)}],{duration:570,easing:'ease-out'})
 prev=pct
}
const progress=document.querySelector('progress'),count=document.querySelector('#count')
if(progress&&count){
 const dock=document.createElement('div');dock.className='meterLine';count.before(dock);dock.append(count)
 progress.hidden=true
 const update=()=>gauge(dock,progress.position*100)
 new MutationObserver(update).observe(progress,{attributes:true});update()
}else if(document.querySelector('#mainContent')){
 const daily=()=>{let fill=document.querySelector('.db-fill');if(fill)gauge(fill.closest('.daily-bar'),parseFloat(fill.style.width))}
 new MutationObserver(daily).observe(document.querySelector('#mainContent'),{childList:true,subtree:true});daily()
}else if(document.querySelector('#progressFill')&&!document.querySelector('.progress-ring-wrap')){
 const f=document.querySelector('#progressFill'),row=document.querySelector('.stats')
 if(row){let fn=()=>gauge(row,parseFloat(f.style.width));new MutationObserver(fn).observe(f,{attributes:true});fn()}
}
document.addEventListener('click',e=>{
 document.querySelectorAll('[data-orbit-copy]').forEach(x=>x.remove())
 const reveal=e.target.closest('#flashReveal,#answers button')
 if(!reveal||reduced.matches||(!reveal.id&&!reveal.textContent.includes('نمایش پاسخ')))return
 const selector=reveal.id?'.study-card':'main article'
 const card=document.querySelector(selector);if(!card)return
 const front=card.cloneNode(true)
 front.dataset.orbitCopy='true'
 front.querySelectorAll('[role]').forEach(x=>x.removeAttribute('role'))
 front.inert=true;front.setAttribute('aria-hidden','true')
 front.querySelectorAll('[id]').forEach(x=>x.removeAttribute('id'))
 front.querySelectorAll('.madarLight').forEach(x=>x.remove())
 requestAnimationFrame(()=>{
 const back=document.querySelector(selector);if(!back||(!reveal.id&&back!==card)||reveal.id&&!document.querySelector('[data-fans]'))return
 const r=back.getBoundingClientRect()
 Object.assign(front.style,{position:'fixed',top:r.top+'px',left:r.left+'px',width:r.width+'px',height:r.height+'px',zIndex:90,pointerEvents:'none',overflow:'hidden'})
 front.style.setProperty('margin','0','important');document.body.append(front)
 const anim=front.animate([{transform:'perspective(950px) rotateY(0deg)'},{transform:'perspective(950px) rotateY(-90deg)',filter:'brightness(.72)'}],{duration:205,easing:'ease-in',fill:'forwards'})
 const clear=()=>front.remove()
 anim.onfinish=anim.oncancel=clear
 setTimeout(clear,330)
 back.animate([{transform:'perspective(950px) rotateY(90deg)',filter:'brightness(.72)'},{transform:'perspective(950px) rotateY(0deg)',filter:'brightness(1)'}],{delay:204,duration:285,fill:'backwards',easing:'ease-out'})
 })
},true)
})()

