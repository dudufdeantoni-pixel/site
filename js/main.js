(function(){
  var bb=document.getElementById('buybar'),off=document.getElementById('oferta'),cp=document.querySelector('.copy'),C=function(v){return Math.max(0,Math.min(1,v))},root=document.documentElement,pin=document.getElementById('pin'),story=document.getElementById('story');
  /* palavras */
  var w=document.getElementById('words');w.innerHTML=w.textContent.split(' ').map(function(x){return '<span>'+x+'</span>'}).join(' ');
  var ws=w.querySelectorAll('span');
  function prog(box,el){var r=box.getBoundingClientRect();el.style.setProperty('--p',C(-r.top/(r.height-innerHeight)));return C(-r.top/(r.height-innerHeight))}
  function win(box,p){box.querySelectorAll('[data-a]').forEach(function(e){var a=+e.dataset.a,b=+e.dataset.b;e.style.setProperty('--t',C((p-a)/(b-a)));e.style.setProperty('--u',e.dataset.c?C((p-e.dataset.c)/(e.dataset.d-e.dataset.c)):0)})}
  function frame(){
    var y=scrollY,h=root.scrollHeight-innerHeight;
    root.style.setProperty('--sp',h>0?y/h:0);root.style.setProperty('--sy',y);
    var pp=prog(pin,pin);win(pin,pp);cp.style.visibility=pp>.24?'hidden':'';var o=off.getBoundingClientRect();bb.classList.toggle('show',y>innerHeight*.7&&!(o.top<innerHeight*.75&&o.bottom>0));win(story,prog(story,story));
    var r=w.getBoundingClientRect(),k=C((innerHeight*.85-r.top)/(r.height+innerHeight*.4)),n=Math.floor(k*ws.length*1.15);
    ws.forEach(function(s,i){s.classList.toggle('on',i<n)});
  }
  var tk=false;function on(){if(!tk){tk=true;requestAnimationFrame(function(){tk=false;frame()})}}
  addEventListener('scroll',on,{passive:true});addEventListener('resize',on);frame();
  /* spotlight + tilt */
  document.querySelectorAll('[data-tilt]').forEach(function(el){
    el.addEventListener('pointermove',function(e){var r=el.getBoundingClientRect(),x=(e.clientX-r.left)/r.width,y=(e.clientY-r.top)/r.height;
      el.style.setProperty('--mx',x*100+'%');el.style.setProperty('--my',y*100+'%');el.style.setProperty('--cy',(x-.5)*12+'deg');el.style.setProperty('--cx',(.5-y)*12+'deg')});
    el.addEventListener('pointerleave',function(){el.style.setProperty('--cy','0deg');el.style.setProperty('--cx','0deg')});
  });
  /* botoes magneticos */
  document.querySelectorAll('[data-mag]').forEach(function(b){
    b.addEventListener('pointermove',function(e){var r=b.getBoundingClientRect();b.style.transform='translate('+((e.clientX-r.left-r.width/2)*.2)+'px,'+((e.clientY-r.top-r.height/2)*.3)+'px)'});
    b.addEventListener('pointerleave',function(){b.style.transform=''});
  });
  /* contagem + entrada */
  function count(el){var n=+el.dataset.n,t0=performance.now();(function s(t){var k=C((t-t0)/1400);el.textContent=Math.round(n*(1-Math.pow(1-k,3)))+(el.hasAttribute('data-plus')&&k===1?'+':'');if(k<1)requestAnimationFrame(s)})(t0)}
  var rm=matchMedia('(prefers-reduced-motion:reduce)').matches;
  if('IntersectionObserver' in window&&!rm){
    var io=new IntersectionObserver(function(es){es.forEach(function(e){if(e.isIntersecting){e.target.classList.add('in');io.unobserve(e.target)}})},{threshold:.12});
    document.querySelectorAll('.head,.grid,.offer,.stack,.row,.cmp,.final .wrap').forEach(function(el){el.classList.add('rv');io.observe(el)});
    var io2=new IntersectionObserver(function(es){es.forEach(function(e){if(e.isIntersecting){count(e.target);io2.unobserve(e.target)}})},{threshold:.6});
    document.querySelectorAll('[data-n]').forEach(function(el){io2.observe(el)});
  }else{document.querySelectorAll('[data-n]').forEach(function(el){el.textContent=el.dataset.n+(el.hasAttribute('data-plus')?'+':'')})}
})();
