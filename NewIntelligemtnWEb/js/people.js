const people=[
['Maya Cruz',0,2],['David Kim',1,1],['Elena Rossi',2,1],['Noah James',3,2],
['Lily Park',4,2],['Alex Reed',5,1],['Sara Ali',6,2],['Theo Cole',7,2],
['Zoe Ellis',8,2],['Ken Ito',9,1],['Eva Santos',10,2],['Liv Berg',11,1],
['Leo Silva',12,2],['Clara Bell',13,2],['Grace Chen',14,1],['Miles Brooks',15,1]]
const grid=document.querySelector('section'),tip=document.querySelector('output'),tabs=[...document.querySelectorAll('nav button')]
const narrow=matchMedia('(max-width:760px)')
let active=0,current
function hide(){current?.classList.remove('open');current=null;tip.hidden=true}
function show(b,name){
 hide();current=b;b.classList.add('open');tip.textContent=name;tip.hidden=false
 const r=b.getBoundingClientRect()
 tip.style.left=Math.max(6,Math.min(innerWidth-tip.offsetWidth-6,r.left+(r.width-tip.offsetWidth)/2))+'px'
 tip.style.top=(r.top>60?r.top-tip.offsetHeight-13:r.bottom+10)+'px'
}
function select(i){
 hide();active=i
 tabs.forEach((t,j)=>t.setAttribute('aria-pressed',i===j))
 grid.querySelectorAll('button').forEach(b=>b.classList.toggle('dim',!!i&&+b.dataset.group!==i))
}
tabs.forEach((t,i)=>t.onclick=()=>select(i))
function draw(){
 grid.replaceChildren()
 const rows=narrow.matches?[' a.b ','c.d.e','.fr.h','i.j.k','l.mn.',' o.p ']:
 ['          g.a','       ..b.. ','       c..d.e','    .hB.i..q.','g..j..k.g..l ',' .m.n..o .pB.','      r  .   ']
 let index=0
 rows.forEach((row,y)=>[...row].forEach((ch,x)=>{
 if(ch===' ')return
 const person=/[a-z]/.test(ch)&&ch!=='g'
 const b=document.createElement(person?'button':'div')
 b.style.gridArea=(y+1)+' / '+(x+1)
 b.className='cell '+({g:'gold',B:'blue',G:'peach'}[ch]||'')
 if(person){
 const [name,id,group]=people[index++]
 b.classList.add('person');b.dataset.group=group
 b.setAttribute('aria-label',name+', '+tabs[group].textContent)
 b.innerHTML='<span class="face"></span>'
 b.style.setProperty('--x',id%4*100/3+'%');b.style.setProperty('--y',Math.floor(id/4)*100/3+'%')
 b.onpointerenter=e=>{if(e.pointerType==='mouse')show(b,name)}
 b.onpointerleave=()=>{if(current===b)hide()}
 b.onfocus=()=>{if(b.matches(':focus-visible'))show(b,name)}
 b.onblur=()=>{if(current===b)hide()}
 b.onclick=()=>show(b,name)
 }
 grid.append(b)
 }))
 select(active)
}
document.addEventListener('pointerdown',e=>{if(!e.target.closest('.person'))hide()})
document.addEventListener('keydown',e=>{if(e.key==='Escape')hide()})
window.addEventListener('resize',hide);window.addEventListener('scroll',hide)
narrow.onchange=draw;draw()
