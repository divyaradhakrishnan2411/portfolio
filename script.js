document.documentElement.classList.add('js');
// mobile menu
const burger=document.querySelector('.burger'),links=document.querySelector('.links');
burger.addEventListener('click',()=>links.classList.toggle('open'));
links.querySelectorAll('a').forEach(a=>a.addEventListener('click',()=>links.classList.remove('open')));

// reveal on scroll
const io=new IntersectionObserver(es=>es.forEach(e=>{if(e.isIntersecting){e.target.classList.add('in');io.unobserve(e.target)}}),{threshold:.12});
document.querySelectorAll('.reveal').forEach(el=>io.observe(el));
setTimeout(()=>document.querySelectorAll('.reveal').forEach(el=>el.classList.add('in')),2500);

// active nav link + back to top
const secs=[...document.querySelectorAll('section[id]')],navA=[...links.querySelectorAll('a')],toTop=document.querySelector('.top');
addEventListener('scroll',()=>{
  const y=scrollY+120;let cur='';
  secs.forEach(s=>{if(y>=s.offsetTop)cur=s.id});
  navA.forEach(a=>a.classList.toggle('active',a.getAttribute('href')==='#'+cur));
  toTop.classList.toggle('show',scrollY>600);
});
toTop.addEventListener('click',()=>scrollTo({top:0,behavior:'smooth'}));

// lightbox
const lb=document.querySelector('.lb'),lbImg=lb.querySelector('img');
const figs=[...document.querySelectorAll('[data-zoom]')];let idx=0;
const show=i=>{idx=(i+figs.length)%figs.length;const im=figs[idx].querySelector('img');lbImg.src=im.src;lbImg.alt=im.alt;lb.classList.add('open')};
figs.forEach((f,i)=>{f.tabIndex=0;f.addEventListener('click',()=>show(i));f.addEventListener('keydown',e=>{if(e.key==='Enter')show(i)})});
lb.querySelector('.x').onclick=()=>lb.classList.remove('open');
lb.querySelector('.pv').onclick=()=>show(idx-1);
lb.querySelector('.nx').onclick=()=>show(idx+1);
lb.addEventListener('click',e=>{if(e.target===lb)lb.classList.remove('open')});
addEventListener('keydown',e=>{if(!lb.classList.contains('open'))return;if(e.key==='Escape')lb.classList.remove('open');if(e.key==='ArrowLeft')show(idx-1);if(e.key==='ArrowRight')show(idx+1)});
