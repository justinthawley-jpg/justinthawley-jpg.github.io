/* Fugger Studio sample kit: shared helpers */
window.K={
 $:(s,r=document)=>r.querySelector(s),
 $$:(s,r=document)=>[...r.querySelectorAll(s)],
 esc:s=>String(s).replace(/[&<>"']/g,c=>({'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;',"'":'&#39;'}[c])),
 usd:(n,d=0)=>'$'+Number(n).toLocaleString('en-US',{minimumFractionDigits:d,maximumFractionDigits:d}),
 rm:matchMedia('(prefers-reduced-motion: reduce)').matches,
 toast(m){let t=document.querySelector('.toast');if(!t){t=document.createElement('div');t.className='toast';t.setAttribute('role','status');document.body.appendChild(t)}t.textContent=m;t.classList.add('on');clearTimeout(this._t);this._t=setTimeout(()=>t.classList.remove('on'),2800)},
 seg(el,fn){el.addEventListener('click',e=>{const b=e.target.closest('button');if(!b||!el.contains(b))return;el.querySelectorAll('button').forEach(x=>x.setAttribute('aria-pressed',x===b));fn(b.dataset.v,b)})},
 days(n,from=new Date()){return Array.from({length:n},(_,i)=>{const d=new Date(from);d.setDate(d.getDate()+i);return d})},
 rand(seed){let s=seed>>>0||1;return()=>(s=(s*1664525+1013904223)>>>0)/4294967296}
};
{const io=new IntersectionObserver(es=>es.forEach(x=>{if(x.isIntersecting){x.target.classList.add('in');io.unobserve(x.target)}}),{threshold:.15});
addEventListener('DOMContentLoaded',()=>document.querySelectorAll('.reveal').forEach(el=>io.observe(el)));
document.addEventListener('submit',e=>{if(e.target.dataset.demo!==undefined){e.preventDefault()}})}
