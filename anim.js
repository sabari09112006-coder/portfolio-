document.documentElement.classList.add('js');
const io=new IntersectionObserver(es=>es.forEach(e=>{if(e.isIntersecting){e.target.classList.add('in');io.unobserve(e.target)}}),{threshold:.15});
document.querySelectorAll('section[id] h2,.big,.rv,form').forEach(el=>{el.classList.add('rv');io.observe(el)});
const g=document.querySelector('.glow'),back=document.querySelector('.back');
addEventListener('mousemove',e=>{g.style.left=e.clientX+'px';g.style.top=e.clientY+'px'});
addEventListener('scroll',()=>back.style.transform=`translateY(${scrollY*.4}px)`);
const t=document.getElementById('type'),words=['FRONTEND DEVELOPER','REACT ENTHUSIAST','FULL STACK LEARNER'];
let w=0,n=words[0].length,d=-1;
(function type(){n+=d;t.textContent=words[w].slice(0,n)||'\u00a0';let wait=d<0?50:100;
if(n===0){d=1;w=(w+1)%words.length}else if(n===words[w].length){d=-1;wait=1800}
setTimeout(type,wait)})();
