(function () {
const btns=document.querySelectorAll('#teqvim .k button'),days=document.querySelectorAll('#teqvim .g span[class]');
btns.forEach(b=>b.onclick=()=>{const f=b.dataset.f;let n=0;
btns.forEach(x=>x.setAttribute('aria-pressed',x===b));
days.forEach(d=>{const c=d.classList,ok=f==='all'||(f==='work'?!['h','t','w'].some(k=>c.contains(k)):c.contains(f));c.toggle('off',!ok);if(ok)n++});
document.querySelector('#teqvim .k output').textContent=n+' gün';
document.querySelectorAll('#teqvim section ul').forEach(u=>u.hidden=!(f==='all'||f==='h'))});
})();
