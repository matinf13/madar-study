const source=window.parent
// Forward only explicit choices from this lesson's native palette.
document.addEventListener('click',event=>{
 if(event.target.closest('.theme-swatch,.theme-btn,.theme-option')&&source!==window)source.postMessage('orbit-native','*')
},true)
addEventListener('message',e=>{
 if(e.data==='orbit-native'&&source!==window&&Array.from(document.querySelectorAll('iframe')).some(f=>f.contentWindow===e.source))source.postMessage('orbit-native','*')
})
addEventListener('message',e=>{
 if(e.source!==source||!e.data?.madarSkin)return
 const {madarSkin:m,color:c}=e.data
 if(!['original','cosmic','jade','rose','paper'].includes(m)||!/^#[a-f0-9]{6}$/i.test(c))return
 const root=document.documentElement
 root.style.setProperty('--subject',c)
 if(m==='original')delete root.dataset.orbit
 else root.dataset.orbit=m
 document.querySelectorAll('iframe').forEach(f=>f.contentWindow?.postMessage(e.data,'*'))
})
addEventListener('load',()=>source.postMessage('orbit-ready','*'))
addEventListener('message',e=>{if(e.data==='orbit-ready'&&e.source!==window&&source!==window)source.postMessage('orbit-ready','*')})
if(source!==window)source.postMessage('orbit-ready','*')
;(()=>{
const paths=[
'M12 6Q7 3 2 5V20Q7 18 12 21Q17 18 22 20V5Q17 3 12 6V21',
'M4 10A8 8 0 1 1 5 17M4 4V10H10M12 8V13L15 15',
'M17 10A7 7 0 1 1 3 10A7 7 0 1 1 17 10M15 15L21 21',
'M7 5H17Q21 5 22 17Q22 22 17 17L15 15H9L7 17Q2 22 2 17Q3 5 7 5M6 10H10M8 8V12M16 11H16.2M18 9H18.2',
'M3 8L12 3L21 8ZM5 11V17M12 11V17M19 11V17M3 21H21',
'M3 7L16 3L20 16L7 20ZM9 8L14 7M10 12L15 11',
'M3 6H21M3 12H21M3 18H21M7 4V8M16 10V14M9 16V20']
document.querySelectorAll('.bottom-nav .nav-icon').forEach((el,i)=>{
 i=['study','review','search','quiz','bank','flash','settings'].indexOf(el.closest('button')?.dataset.tab)
if(!paths[i])return
 el.classList.add('orbitIcon')
 el.insertAdjacentHTML('beforeend','<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linejoin="round" stroke-linecap="round"><path d="'+paths[i]+'"/></svg>')
})
})()

addEventListener('message',e=>{
 if(e.data==='orbit-library'&&source!==window&&Array.from(document.querySelectorAll('iframe')).some(f=>f.contentWindow===e.source))source.postMessage('orbit-library','*')
})
