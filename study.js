const $=s=>document.querySelector(s),fa=n=>n.toLocaleString('fa-IR'),key='learn-'+location.pathname.split('/').pop()
let done=[],tab=0,i=0,score=0,locked=false
try{done=JSON.parse(localStorage[key]||'[]')}catch{}
const order=arr=>{let a=arr.slice();for(let j=a.length-1;j>0;j--){let k=Math.floor(Math.random()*(j+1));[a[j],a[k]]=[a[k],a[j]]}return a}
let seq=[],miss=[],pool=[]
function view(t){
window.scrollTo(0,0)
tab=t;i=score=0;seq=order(cards.map((_,n)=>n))
document.querySelectorAll('nav button').forEach((b,n)=>b.setAttribute('aria-pressed',b.classList.toggle('active',n===t)));draw()
}
function draw(){
$('#count').textContent=fa(done.length)+' از '+fa(cards.length)+' نکته را یاد گرفتی'
$('progress').value=done.length/cards.length
const area=$('main')
if(tab===0){
area.innerHTML='<input type="search" placeholder="جست‌وجو در نکته‌ها" aria-label="جست‌وجو">'+cards.map(([a,b],n)=>'<article class="glass-card"><small>نکتهٔ '+fa(n+1)+'</small><h2 dir="auto">'+a+'</h2><p>'+b+'</p><button data-n="'+n+'">'+(done.includes(n)?'✓ یاد گرفتم · لغو':'یاد گرفتم')+'</button></article>').join('')+'<p hidden>نتیجه‌ای پیدا نشد.</p>'
$('input').oninput=e=>{let found=false;document.querySelectorAll('article').forEach((a,n)=>{a.hidden=!cards[n].join(' ').includes(e.target.value.trim());if(!a.hidden)found=true});$('main>p').hidden=found}
area.querySelectorAll('button').forEach((b,n)=>{b.setAttribute('aria-pressed',done.includes(n));b.onclick=()=>{done=done.includes(n)?done.filter(x=>x!==n):done.concat(n);try{localStorage[key]=JSON.stringify(done)}catch{}b.setAttribute('aria-pressed',done.includes(n));b.textContent=done.includes(n)?'✓ یاد گرفتم · لغو':'یاد گرفتم';$('progress').value=done.length/cards.length;$('#count').textContent=fa(done.length)+' از '+fa(cards.length)+' نکته را یاد گرفتی'}})
return}
if(tab===2){quiz(area);return}
if(i===cards.length){area.innerHTML='<article class="glass-card"><h2>'+(tab===1?'مرور تمام شد':fa(score)+' پاسخ درست از '+fa(i))+'</h2><button>شروع دوباره</button></article>';area.querySelector('button').onclick=()=>view(tab);return}
let n=seq[i],[a,b]=cards[n];locked=false
area.innerHTML='<article class="glass-card"><small>'+fa(i+1)+' از '+fa(cards.length)+'</small><h2>این توضیح مربوط به کدام مفهوم است؟</h2><p>'+b+'</p><div id="answers"></div><p role="status"></p><button id="next" hidden>بعدی ←</button></article>'
$('#next').onclick=()=>{i++;draw()}
if(tab===1){$('#answers').innerHTML='<button>نمایش پاسخ</button>';$('#answers button').onclick=()=>{$('#answers').textContent=a;$('#next').hidden=false};return}
}
function start(arr){
 pool=arr;seq=order(arr);miss=[];i=score=0;ask()
}
function quiz(area){
 const defs=cards.map(([a,b],n)=>['کدام گزینه با این توضیح سازگار است؟ '+b,a,...order(cards.filter((_,j)=>j!==n)).slice(0,3).map(x=>x[0]),b])
 const groups=[tasks,defs,[...tasks,...defs]]
 area.innerHTML='<article class="glass-card"><h2>نوع تمرین را انتخاب کن</h2><div id="answers">'+['تمرین کاربردی','مرور مفاهیم','آزمون ترکیبی'].map((t,n)=>'<button>'+t+' · '+fa(groups[n].length)+' سؤال</button>').join('')+'</div><small>تمرین کاربردی شامل سؤال‌های چهارگزینه‌ای و درست یا نادرست است.</small></article>'
 area.querySelectorAll('button').forEach((b,n)=>b.onclick=()=>start(groups[n]))
}
function ask(){
 window.scrollTo(0,0)
 let area=$('main')
 if(i===seq.length){
 area.innerHTML='<article class="glass-card"><h2>'+fa(score)+' پاسخ درست از '+fa(seq.length)+'</h2><div id="answers">'+(miss.length?'<button id="retry">مرور '+fa(miss.length)+' اشتباه</button>':'')+'<button id="again">تکرار آزمون</button><button id="menu">انتخاب تمرین</button></div></article>'
 if(miss.length)$('#retry').onclick=()=>start(miss)
 $('#again').onclick=()=>start(pool);$('#menu').onclick=()=>view(2);return}
 let q=seq[i],opts=order(q.slice(1,-1))
 area.innerHTML='<article class="glass-card"><small>سؤال '+fa(i+1)+' از '+fa(seq.length)+' · '+(opts.length===2?'بله یا خیر':'چهارگزینه‌ای')+'</small><h2 dir="auto"></h2><div id="answers"></div><p role="status"></p><button id="next" hidden>'+(i+1===seq.length?'نتیجهٔ آزمون':'سؤال بعدی ←')+'</button></article>'
 area.querySelector('h2').textContent=q[0]
 $('#next').onclick=()=>{i++;ask()}
 opts.forEach(x=>{let b=document.createElement('button');b.textContent=x;$('#answers').append(b)
 b.onclick=()=>{let ok=x===q[1];if(ok)score++;else miss.push(q)
 area.querySelectorAll('#answers button').forEach(a=>{a.disabled=true;if(a.textContent===q[1]){a.style.border='2px solid #16bb8e';a.textContent+=' ✓'}})
 if(!ok)b.style.borderColor='#ef5677'
 $('[role=status]').textContent=(ok?'آفرین، درست بود. ':'پاسخ درست «'+q[1]+'» است. ')+(tasks.includes(q)?q.at(-1):'')
 $('#next').hidden=false}})
}
document.querySelectorAll('nav button').forEach((b,n)=>b.onclick=()=>view(n));view(0)
