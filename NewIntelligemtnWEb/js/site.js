const one=s=>document.querySelector(s), all=s=>document.querySelectorAll(s)
function menuState(open){
 one('#links').classList.toggle('open',open)
 one('#menu').setAttribute('aria-expanded',open)
}
one('#menu').onclick=()=>menuState(!one('#links').classList.contains('open'))
document.addEventListener('click',e=>{if(!e.target.closest('#menu'))menuState(false)})
document.addEventListener('keydown',e=>{if(e.key==='Escape')menuState(false)})
const skills=all('[data-skill]')
skills.forEach(b=>b.onclick=()=>{
 skills.forEach(s=>s.setAttribute('aria-pressed',s===b))
 one('#match').textContent=b.dataset.skill
})
skills[0].click()
all('#events button.round').forEach((b,i)=>b.onclick=()=>one('.events').scrollBy({left:(i?1:-1)*(one('.events article').offsetWidth+18),behavior:matchMedia('(prefers-reduced-motion:reduce)').matches?'instant':'smooth'}))
const dialog=one('dialog'), form=one('form')
one('.close').onclick=()=>dialog.close()
all('[data-action],[data-info]').forEach(b=>b.onclick=()=>{
 one('#subject').textContent=b.dataset.action||b.querySelector('span').textContent
 one('#note').textContent=b.dataset.info||'Prepare a personal copy of your request. Online submissions are not connected yet. Nothing is sent.'
 form.hidden=!!b.dataset.info
 dialog.showModal()
})
form.onsubmit=e=>{
 e.preventDefault()
 const data=[one('#subject').textContent,...new FormData(form).values()].join('\n\n')
 const a=document.createElement('a')
 a.href=URL.createObjectURL(new Blob([data],{type:'text/plain'}))
 a.download='Intelligement-request.txt'
 a.click()
 setTimeout(()=>URL.revokeObjectURL(a.href),3000)
 dialog.close()
 form.reset()
}
const observer=new IntersectionObserver(entries=>entries.forEach(({target,isIntersecting})=>{
 if(isIntersecting){target.classList.add('seen');observer.unobserve(target)}
}),{threshold:.12})
all('.tile,.step,.ambitions article').forEach(el=>observer.observe(el))
