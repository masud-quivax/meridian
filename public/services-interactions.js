
    (function () {
      var btn = document.getElementById('mobile-menu-btn');
      var menu = document.getElementById('mobile-menu');
      if (btn && menu) {
        btn.addEventListener('click', function () {
          var isHidden = menu.hasAttribute('hidden');
          if (isHidden) {
            menu.removeAttribute('hidden');
            btn.setAttribute('aria-expanded', 'true');
          } else {
            menu.setAttribute('hidden', '');
            btn.setAttribute('aria-expanded', 'false');
          }
        });
      }

      var filterBtns = document.querySelectorAll('.filter-btn');
      var cards = document.querySelectorAll('.practice-card');
      filterBtns.forEach(function (button) {
        button.addEventListener('click', function () {
          var filter = button.getAttribute('data-filter');
          filterBtns.forEach(function (b) {
            b.classList.remove('bg-light-primary', 'text-light-on-primary');
            b.classList.add('bg-light-surface-container-low', 'text-light-on-surface-variant', 'border', 'border-light-outline-variant/60');
          });
          button.classList.remove('bg-light-surface-container-low', 'text-light-on-surface-variant', 'border', 'border-light-outline-variant/60');
          button.classList.add('bg-light-primary', 'text-light-on-primary');

          cards.forEach(function (card) {
            if (filter === 'all' || card.getAttribute('data-category') === filter) {
              card.removeAttribute('hidden');
            } else {
              card.setAttribute('hidden', '');
            }
          });
        });
      });
    })();
  
(() => {
 const bar=document.querySelector('.masthead'), menu=document.querySelector('#mobile-menu'), button=document.querySelector('#mobile-menu-btn');
 const close=()=>{menu.hidden=true;button.setAttribute('aria-expanded','false')};
 menu.addEventListener('click',e=>{if(e.target.closest('a'))close()});
 document.addEventListener('keydown',e=>{if(e.key==='Escape'&&!menu.hidden){close();button.focus()}});
 document.addEventListener('click',e=>{if(!bar.contains(e.target))close()});
 matchMedia('(min-width:1024px)').addEventListener('change',close);
 const links=[...bar.querySelectorAll('nav a[href^="#"]')].filter(a=>a.hash&&document.getElementById(a.hash.slice(1)));
 function update(){
   bar.classList.toggle('scrolled',scrollY>12);
   const y=bar.offsetHeight+innerHeight*.22;
   links.forEach(a=>{
     const b=document.getElementById(a.hash.slice(1)).getBoundingClientRect();
     if(b.top<=y&&b.bottom>y)a.setAttribute('aria-current','location');else a.removeAttribute('aria-current');
   });
 }
 update();addEventListener('scroll',update,{passive:true});addEventListener('resize',update);
 const reduce=matchMedia('(prefers-reduced-motion: reduce)');
 if(!window.IntersectionObserver||!Element.prototype.animate||reduce.matches)return;
 const cards='main article,.impact-column > .rounded-lg,.testimonial-card,#about .rounded-lg.bg-light-surface-bright,.contact-main .rounded-xl,.section-compact .grid-cols-2 > div,main details';
 const text='.hero-content h1,.hero-content p,main h2,main h3,main h4,main blockquote,main p:not(details p),main .text-label-md:not(.material-symbols-outlined)';
 const extras='.hero-content [data-reveal="rise"],.cta-panel > a,#about .media-ratio,#firm .media-ratio,[role=tablist]';
 const targets=[...document.querySelectorAll([cards,text,extras].join(','))];
 const running=new Map(),pending=new Set();
 const ease='cubic-bezier(.19,.76,.21,1)';
 // Each gradient follows a rendered line, keeping native wrapping and accessible text intact.
 function ink(el,heading){
   const style=getComputedStyle(el);
   const count=Math.max(1,Math.min(12,Math.round(el.offsetHeight/parseFloat(style.lineHeight))||1));
   const join=fn=>Array.from({length:count},(_,i)=>fn(i)).join(',');
   const maskImage=join(()=>'linear-gradient(105deg, black 38%, transparent 61%)');
   const maskSize=join(()=>'300% '+(100/count+.07)+'%');
   const stagger=heading ? .18 : .12;
   const frames=[];
   for(let k=0;k<=16;k++){
     const t=k/16;
     const maskPosition=join(i=>{
       const progress=Math.max(0,Math.min(1,t*(1+(count-1)*stagger)-stagger*i));
       return (100*(1-progress))+'% '+(count===1?0:i*100/(count-1))+'%';
     });
     frames.push({maskImage,maskSize,maskRepeat:'no-repeat',maskPosition,
       opacity:Math.min(1,t*2.6),filter:'blur('+((heading?4:2)*(1-t))+'px)',
       transform:'translateY('+((1-t)*(heading?.45:.32))+'em) skewY('+((1-t)*(heading?1.6:0))+'deg)'});
   }
   return frames;
 }
 function finish(el){
   running.get(el)?.cancel();running.delete(el);
   pending.delete(el);el.removeAttribute('data-waiting');
 }
 function show(el){
   if(!pending.has(el))return;
   io.unobserve(el);
   const isCard=el.matches(cards),heading=el.matches('h1,h2,h3,h4,blockquote');
   const parent=el.parentElement.closest(cards);
   
   const col=isCard?[...el.parentElement.children].filter(s=>s!==el&&s.matches(cards)&&!s.hidden&&Math.abs(s.offsetTop-el.offsetTop)<5&&s.offsetLeft<el.offsetLeft).length:0;
   let delay=Math.min(col,3)*155;
   if(parent)delay=(Number(parent.dataset.beat)||0)+(heading?280:405);
   else if(el.matches('p'))delay=el.closest('.hero-content')?340:180;
   else if(el.matches(extras))delay=el.closest('.hero-content')?560:190;
   if(isCard)el.dataset.beat=delay;
   let frames,duration;
   if(isCard||el.matches('img')){
     const edge=col%2?'100% 95%,100% 100%,0 100%,0 77%':'100% 77%,100% 100%,0 100%,0 95%';
     frames=[
      {opacity:0,clipPath:'polygon('+edge+')',transform:'perspective(1100px) translateY(30px) rotateX(5deg) scale(.966)'},
      {opacity:1,clipPath:'polygon(100% 0%,100% 100%,0 100%,0 0%)',transform:'perspective(1100px) translateY(0) rotateX(0deg) scale(1)'}];
     duration=1550;
   }else if(el.matches('h1,h2,h3,h4,blockquote,p')){
     frames=ink(el,heading);duration=el.matches('h1')?1750:heading?1450:1350;
   }else{
     frames=[{opacity:0,transform:'translateY(10px)',filter:'blur(3px)'},{opacity:1,transform:'none',filter:'blur(0px)'}];duration=1150;
   }
   const anim=el.animate(frames,{duration,delay,easing:ease,fill:'backwards'});
   running.set(el,anim);pending.delete(el);el.removeAttribute('data-waiting');
   anim.onfinish=()=>{if(running.get(el)===anim)running.delete(el)};
 }
 const io=new IntersectionObserver(entries=>{
   for(const entry of entries)if(entry.isIntersecting){
     try{show(entry.target)}catch{finish(entry.target)}
   }
 },{rootMargin:'0px 0px 12px'});
 function queue(el){
   if(reduce.matches)return;
   finish(el);pending.add(el);el.setAttribute('data-waiting','');io.observe(el);
 }
 targets.forEach(queue);
 document.addEventListener('focusin',e=>{
   for(const el of targets)if(el.contains(e.target)||e.target.contains(el)){io.unobserve(el);finish(el)}
 });
 document.querySelectorAll('.filter-btn').forEach(btn=>btn.addEventListener('click',()=>{
   document.querySelectorAll('.practice-card').forEach(card=>{
     for(const el of [card,...card.querySelectorAll('h3,p')]){
       io.unobserve(el);finish(el);if(!card.hidden)queue(el);
     }
   });
 }));
 reduce.addEventListener('change',()=>{io.disconnect();targets.forEach(finish)});
})();
