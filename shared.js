
const tt=document.getElementById('theme-toggle');
if(tt)tt.addEventListener('click',()=>{const h=document.documentElement;const next=h.dataset.theme==='light'?'dark':'light';if(next==='light')h.dataset.theme='light';else delete h.dataset.theme;try{localStorage.setItem('theme',next)}catch(e){}});
const io=new IntersectionObserver(es=>es.forEach(e=>{if(e.isIntersecting){e.target.classList.add('in');io.unobserve(e.target)}}),{threshold:.08});
document.querySelectorAll('.reveal').forEach(el=>io.observe(el));
document.querySelectorAll('.filters button').forEach(b=>b.onclick=()=>{document.querySelectorAll('.filters button').forEach(x=>x.classList.remove('active'));b.classList.add('active');const f=b.dataset.f;document.querySelectorAll('.proj').forEach(p=>p.style.display=(f==='all'||p.dataset.cat===f)?'':'none')});

// scroll progress + spotlight + page transitions + counters + stagger
const bar=document.createElement('div');bar.id='progress';document.body.appendChild(bar);
const spot=document.createElement('div');spot.id='spot';document.body.appendChild(spot);
addEventListener('scroll',()=>{const h=document.documentElement;bar.style.width=(h.scrollTop/(h.scrollHeight-h.clientHeight)*100)+'%'},{passive:true});
addEventListener('pointermove',e=>{spot.style.setProperty('--mx',e.clientX+'px');spot.style.setProperty('--my',e.clientY+'px')},{passive:true});
document.querySelectorAll('a[href$=".html"]').forEach(a=>a.addEventListener('click',e=>{if(e.metaKey||e.ctrlKey)return;e.preventDefault();document.body.classList.add('leaving');setTimeout(()=>location.href=a.href,260)}));
document.querySelectorAll('.reveal').forEach((el,i)=>el.style.setProperty('--i',i%6));
const cio=new IntersectionObserver(es=>es.forEach(e=>{if(!e.isIntersecting)return;cio.unobserve(e.target);const end=+e.target.dataset.count;const t0=performance.now();const tick=t=>{const p=Math.min((t-t0)/1100,1);e.target.textContent=Math.round(end*(1-Math.pow(1-p,3)))+'+';if(p<1)requestAnimationFrame(tick)};requestAnimationFrame(tick)}),{threshold:.6});
document.querySelectorAll('[data-count]').forEach(el=>cio.observe(el));
document.querySelectorAll('.hack').forEach(c=>c.addEventListener('pointermove',e=>{const r=c.getBoundingClientRect();c.style.setProperty('--mx',((e.clientX-r.left)/r.width*100)+'%');c.style.setProperty('--my',((e.clientY-r.top)/r.height*100)+'%')}));
document.querySelectorAll('.btn').forEach(b=>{b.addEventListener('pointermove',e=>{const r=b.getBoundingClientRect();b.style.transform=`translate(${(e.clientX-r.left-r.width/2)*.12}px,${(e.clientY-r.top-r.height/2)*.22}px)`});b.addEventListener('pointerleave',()=>b.style.transform='')});

const form=document.getElementById('contact-form');
if(form){form.addEventListener('submit',async e=>{e.preventDefault();const btn=form.querySelector('button');const note=document.getElementById('form-note');if(form.website.value)return;btn.disabled=true;btn.textContent='Sending…';try{const r=await fetch('https://email-service-request.vercel.app/api/sendEmail',{method:'POST',headers:{'Content-Type':'application/json'},body:JSON.stringify({from_name:form.name.value,from_email:form.email.value,subject:form.subject.value,message:form.message.value})});const d=await r.json().catch(()=>({}));if(r.ok&&d.success!==false){note.textContent='Message sent. Thank you — I will get back to you as soon as possible.';form.reset()}else{note.textContent='Something went wrong. Please try again, or reach me on LinkedIn.'}}catch(_){note.textContent='Something went wrong. Please try again, or reach me on LinkedIn.'}btn.disabled=false;btn.textContent='Send Message'})}
