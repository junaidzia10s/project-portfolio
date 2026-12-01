/* Progressive enhancement: native scrolling, no external dependencies. */
(()=>{'use strict';
 const root=document.documentElement, body=document.body, q=s=>document.querySelector(s), qa=(s,base=document)=>Array.from(base.querySelectorAll(s));
 const header=q('#header'), main=q('#main'); if(!header||!main)return;
 const media=matchMedia('(prefers-reduced-motion: reduce)');
 const wide=matchMedia('(min-width:721px)');
 const progress=document.createElement('div');progress.className='reading-progress';progress.setAttribute('aria-hidden','true');header.append(progress);
 const top=document.createElement('button');top.type='button';top.className='motion-top';top.textContent='↑';top.setAttribute('aria-label','Back to top');top.title='Back to top';body.append(top);
 top.addEventListener('click',()=>window.scrollTo({top:0,behavior:media.matches?'auto':'smooth'}));
 const cv=q('.cv-scroll'), cvToolbar=q('.cv-toolbar'), cvLabel=q('.cv-toolbar span');
 let cvImages=cv?qa('img',cv):[];
 function updateCV(){if(!cv||!cvToolbar)return;const max=cv.scrollHeight-cv.clientHeight;cvToolbar.style.setProperty('--cv-reading',max>0?Math.min(1,Math.max(0,cv.scrollTop/max)):1);if(cvLabel&&cvImages.length){const box=cv.getBoundingClientRect();let best=0,visible=-1;cvImages.forEach((img,i)=>{const r=img.getBoundingClientRect();const amount=Math.max(0,Math.min(r.bottom,box.bottom)-Math.max(r.top,box.top));if(amount>visible){visible=amount;best=i}});cvLabel.textContent=`PDF · Page ${best+1} / ${cvImages.length} · Scroll to read ↓`;}}
 if(cv){cv.addEventListener('scroll',updateCV,{passive:true});cvImages.forEach(i=>i.addEventListener('load',updateCV));}
 const links=qa('.navlinks a');
 const sections=links.map(a=>({a,section:document.getElementById(a.hash.slice(1))})).filter(x=>x.section).sort((a,b)=>a.section.offsetTop-b.section.offsetTop);
 const exp=q('.experience');let queued=false;
 function update(){queued=false;const max=root.scrollHeight-innerHeight;const y=Math.max(0,window.scrollY);progress.style.setProperty('--reading',max>0?Math.min(1,y/max):0);q('.header')?.classList.toggle('motion-scrolled',y>12);top.classList.toggle('is-visible',y>innerHeight*1.25);
  let active=null;const threshold=header.getBoundingClientRect().height+Math.min(180,innerHeight*.25);for(const entry of sections){if(entry.section.getBoundingClientRect().top<=threshold)active=entry;}if(max>0&&y>=max-4&&sections.length)active=sections[sections.length-1];for(const entry of sections){if(entry===active)entry.a.setAttribute('aria-current','location');else entry.a.removeAttribute('aria-current');}
  if(exp){const r=exp.getBoundingClientRect();if(!media.matches&&wide.matches&&r.bottom>0&&r.top<innerHeight){const v=Math.max(-1,Math.min(1,(innerHeight/2-(r.top+r.height/2))/innerHeight));exp.style.setProperty('--photo-shift',`${v*18}px`);exp.style.setProperty('--travel-shift',`${-v*13}px`);}else{exp.style.removeProperty('--photo-shift');exp.style.removeProperty('--travel-shift');}}
 }
 function schedule(){if(!queued){queued=true;requestAnimationFrame(update);}}
 addEventListener('scroll',schedule,{passive:true});addEventListener('resize',()=>{schedule();updateCV()},{passive:true});addEventListener('load',()=>{schedule();updateCV()});
 let observer;
 function finish(el){el.classList.remove('motion-pending','motion-enter');el.classList.add('motion-done');observer?.unobserve(el);}
 function enter(el){if(!el.classList.contains('motion-pending'))return;observer?.unobserve(el);el.classList.remove('motion-pending');el.classList.add('motion-enter');el.addEventListener('animationend',()=>finish(el),{once:true});setTimeout(()=>finish(el),1500);}
 function register(el,type='copy',delay=0){if(!observer||media.matches||!el||el.dataset.motion)return;el.dataset.motion=type;el.style.setProperty('--motion-delay',`${delay}ms`);const r=el.getBoundingClientRect();if(r.bottom<=0){el.classList.add('motion-done');return;}el.classList.add('motion-pending');observer.observe(el);}
 function initial(){if(media.matches||!('IntersectionObserver'in window))return;body.classList.add('motion-on');observer=new IntersectionObserver(entries=>entries.forEach(e=>{if(e.isIntersecting)enter(e.target)}),{rootMargin:'0px 0px -12px 0px',threshold:0});
  const hero=qa('.hero-grid > div > .overline,.hero-grid h1,.hero-grid h2,.hero-grid > div > p,.hero-grid .actions,.hero-grid .availability');hero.forEach((e,i)=>register(e,'copy',Math.min(250,i*50)));register(q('.hero .portrait'),'art',100);
  qa('.fact').forEach((e,i)=>register(e,'copy',i*65));qa('.section-head').forEach(e=>register(e));
  qa('.feature').forEach((e,i)=>{register(e.querySelector('.feature-art'),'art',i%2*65);register(e.querySelector('.feature-body'),'copy',70+i%2*65)});
  qa('.expgrid > div:first-child > .eyebrow,.expgrid h2,.expgrid > div:first-child > p,.expgrid .actions').forEach(e=>register(e));qa('.timeline > div').forEach((e,i)=>register(e,'row',i*40));register(q('.experience-images'),'art');
  qa('.work').forEach((e,i)=>register(e,'row',i%3*35));qa('.award,.interest-grid > div').forEach((e,i)=>register(e,'copy',i%2*75));register(q('.cv-frame'),'copy');qa('.contact-grid > div').forEach((e,i)=>register(e,'copy',i*70));
  qa('.case-intro > *').forEach((e,i)=>register(e,'copy',Math.min(i*45,180)));register(q('.case-identity'),'copy');register(q('.case-art'),'art',75);qa('.chapter-copy').forEach(e=>register(e));qa('.chapter-art').forEach(e=>register(e,'art',65));register(q('.case-context'));register(q('.more'));
 }
 initial();
 // The existing filter rebuilds its rows; animate newly visible entries without changing its data or logic.
 const list=q('#work-list');if(list&&'MutationObserver'in window)new MutationObserver(()=>{qa('.work',list).forEach((e,i)=>register(e,'row',i%3*35));schedule()}).observe(list,{childList:true});
 document.addEventListener('focusin',e=>{const target=e.target.closest('[data-motion]');if(target)finish(target);});
 function revealAnchor(){if(!location.hash)return;let target;try{target=document.getElementById(decodeURIComponent(location.hash.slice(1)))}catch{return}if(target){if(target.dataset.motion)finish(target);qa('[data-motion]',target).forEach(e=>{if(e.getBoundingClientRect().top<innerHeight)finish(e)});}}
 addEventListener('hashchange',()=>{requestAnimationFrame(revealAnchor);schedule()});if(location.hash)requestAnimationFrame(revealAnchor);
 media.addEventListener('change',()=>{if(media.matches){body.classList.remove('motion-on');qa('[data-motion]').forEach(finish);observer?.disconnect();observer=null;}else if(!observer){qa('[data-motion]').forEach(e=>{delete e.dataset.motion;e.classList.remove('motion-done')});initial();}schedule()});
 update();updateCV();
})();
