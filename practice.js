function notesPanel(area){
 const panel=document.createElement('details')
 panel.className='moreNotes'
 panel.innerHTML='<summary>درس‌نامهٔ تکمیلی · '+fa(chapters.length)+' بخش</summary>'+chapters.map(([title,notes])=>'<details><summary dir="auto">'+title+'</summary><ul>'+notes.map(n=>'<li dir="auto">'+n+'</li>').join('')+'</ul></details>').join('')
 area.prepend(panel)
 const input=area.querySelector('input'),previous=input.oninput
 input.oninput=e=>{
  previous(e)
  let any=false
  for(const d of panel.querySelectorAll('details')){
   const match=fold(d.firstChild.textContent).includes(fold(input.value))
   for(const li of d.querySelectorAll('li'))li.hidden=!match&&!fold(li.textContent).includes(fold(input.value))
   d.hidden=!d.querySelector('li:not([hidden])')
   d.open=!!input.value&&!d.hidden
   any ||= !d.hidden
  }
  panel.hidden=!any
  panel.open=!!input.value&&any
  if(any)area.querySelector('p').hidden=true
 }
 area.prepend(input)
}
function practice(area){
 const storage='practice-v1-'+key
 let results={},list=[],pos=0
 try{const x=JSON.parse(localStorage[storage]);if(x&&typeof x==='object')results=x}catch{}
 area.innerHTML='<div class="practice"><div class="modes">'+['همه','چهارگزینه‌ای','جای خالی','تشریحی','اشتباه‌ها','حل‌نشده'].map(t=>'<button>'+t+'</button>').join('')+'</div><p class="totals"></p><div class="sheet"></div></div>'
 const sheet=area.querySelector('.sheet'), modes=area.querySelectorAll('.modes button')
 function stats(){
  const scores=bank.map((_,n)=>results[n])
  area.querySelector('.totals').textContent=fa(scores.filter(x=>x===true).length)+' درست · '+fa(scores.filter(x=>x===false).length)+' برای مرور · از '+fa(bank.length)+' تمرین'
 }
 function show(){
  stats()
  if(!list.length){sheet.textContent='تمرینی در این بخش باقی نمانده.';return}
  const n=list[pos], [q,a,opts]=bank[n]
  sheet.innerHTML='<article class="glass-card"><small>'+fa(pos+1)+' از '+fa(list.length)+' · '+(opts.length?'گزینهٔ درست را انتخاب کن':q.includes('……')?'جای خالی را کامل کن':'پاسخ کوتاه')+'</small><h2 dir="auto"></h2><div class="choices"></div><div class="feedback" role="status"></div><div class="turn"><button>قبلی</button><button class="active">'+(pos===list.length-1?'پایان مرور':'بعدی ←')+'</button></div></article>'
  sheet.querySelector('h2').textContent=q
  const box=sheet.querySelector('.choices'),feedback=sheet.querySelector('.feedback'),[prev,next]=sheet.querySelectorAll('.turn button')
  prev.disabled=!pos
  prev.onclick=()=>{pos--;show()}
  next.onclick=()=>{
   if(++pos<list.length){show();return}
   sheet.innerHTML='<p>پایان مرور · '+fa(list.filter(n=>results[n]===true).length)+' پاسخ درست از '+fa(list.length)+'</p><button>مرور دوباره</button>'
   sheet.querySelector('button').onclick=()=>area.querySelector('.modes .active').click()
  }
  function mark(ok){
   results[n]=ok
   try{localStorage[storage]=JSON.stringify(results)}catch{}
   feedback.textContent=(ok?'✓ درست بود. ':'برای مرور ذخیره شد. ')+'پاسخ: '+a
   box.querySelectorAll('button').forEach(b=>{b.disabled=true;if(b.textContent===a)b.classList.add('right')})
   stats()
  }
  function choice(label,action){
   const b=document.createElement('button')
   b.dir='auto';b.textContent=label;b.onclick=action;box.append(b)
  }
  if(opts.length)opts.forEach(o=>choice(o,()=>mark(o===a)))
  else choice('نمایش پاسخ',()=>{
   box.textContent=''
   const answer=document.createElement('p')
   answer.dir='auto';answer.textContent=a;box.append(answer)
   choice('درست گفتم',()=>mark(true))
   choice('نیاز به مرور',()=>mark(false))
  })
 }
 modes.forEach((b,j)=>b.onclick=()=>{
  modes.forEach(x=>x.setAttribute('aria-pressed',x.classList.toggle('active',x===b)))
  list=bank.map((_,n)=>n).filter(n=>[true,bank[n][2].length,bank[n][0].includes('……'),!bank[n][2].length&&!bank[n][0].includes('……'),results[n]===false,results[n]===undefined][j])
  pos=0;show()
 })
 modes[0].click()
}
