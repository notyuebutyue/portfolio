(function(){
  var reduce=window.matchMedia&&matchMedia('(prefers-reduced-motion: reduce)').matches;
  var io=(!reduce&&'IntersectionObserver' in window)?new IntersectionObserver(function(es){
    es.forEach(function(e){if(e.isIntersecting){e.target.classList.add('in');io.unobserve(e.target);}});
  },{threshold:.1}):null;
  if(io)document.documentElement.classList.add('js');
  function mark(){
    document.querySelectorAll('.skills .main>div,.exp article,.arch li,.creds .grid>div,.case,.wrow,.blk,.dl-aside .card,.pcard,.sg,.sk-card').forEach(function(n,i){
      if(n.dataset.fx)return;n.dataset.fx='1';n.classList.add('rv');
      n.style.setProperty('--d',(i%4)*70+'ms');
      if(io)io.observe(n);else n.classList.add('in');
    });
  }
  function progress(){
    if(reduce||!document.querySelector('.dl'))return;
    var b=document.createElement('div');b.className='progress';document.body.appendChild(b);
    function u(){var h=document.documentElement.scrollHeight-innerHeight;b.style.transform='scaleX('+(h>0?Math.min(1,scrollY/h):0)+')';}
    addEventListener('scroll',u,{passive:true});addEventListener('resize',u);u();
  }
  function init(){
    mark();progress();
    if('MutationObserver' in window){var t;new MutationObserver(function(){clearTimeout(t);t=setTimeout(mark,60);}).observe(document.body,{childList:true,subtree:true});}
  }
  if(document.readyState==='loading')document.addEventListener('DOMContentLoaded',init);else init();
})();

(function(){
  var mq=window.matchMedia('(max-width: 640px)');
  function set(){document.querySelectorAll('details.acc').forEach(function(d,i){d.open=mq.matches?i===0:true;});}
  document.addEventListener('click',function(e){var s=e.target.closest&&e.target.closest('details.acc>summary');if(s&&!mq.matches)e.preventDefault();});
  if(document.readyState==='loading')document.addEventListener('DOMContentLoaded',set);else set();
  if(mq.addEventListener)mq.addEventListener('change',set);
})();

/* mobile menu button: a pill with a burger that turns into an X */
(function(){
  var bar=document.querySelector('.bar'),nav=bar&&bar.querySelector('nav');if(!nav||bar.querySelector('.menu-btn'))return;
  nav.id=nav.id||'mnav';
  var b=document.createElement('button');b.type='button';b.className='menu-btn';b.setAttribute('aria-controls',nav.id);b.setAttribute('aria-expanded','false');
  b.innerHTML='<span class="mb-bars" aria-hidden="true"><i></i><i></i><i></i></span><span class="mb-t">Menu</span>';
  bar.insertBefore(b,nav);document.documentElement.classList.add('has-menu');
  function set(o){bar.classList.toggle('open',o);b.setAttribute('aria-expanded',String(o));b.querySelector('.mb-t').textContent=o?'Close':'Menu';}
  b.addEventListener('click',function(e){e.stopPropagation();set(!bar.classList.contains('open'));});
  nav.addEventListener('click',function(e){if(e.target.closest('a'))set(false);});
  document.addEventListener('click',function(e){if(!bar.contains(e.target))set(false);});
  document.addEventListener('keydown',function(e){if(e.key==='Escape')set(false);});
  var mq=window.matchMedia('(min-width: 821px)');if(mq.addEventListener)mq.addEventListener('change',function(m){if(m.matches)set(false);});
})();
