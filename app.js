
function enc(){try{return JSON.parse(localStorage.ritmo_enc||'[]')}catch(e){return[]}}
function guardarEnc(a){localStorage.ritmo_enc=JSON.stringify(a);var n=a.reduce(function(s,i){return s+i.qty},0);var c=document.getElementById('encCount');if(c)c.textContent=n>0?' ('+n+')':'';}
function adicionar(id,qty){var a=enc();var f=a.find(function(i){return i.id===id});if(f)f.qty+=(qty||1);else a.push({id:id,qty:qty||1});guardarEnc(a);var m=document.getElementById('addMsg');if(m)m.textContent='Adicionado à encomenda.';}
function fmt(v){return Number(v).toLocaleString('pt-PT')+' MT'}
function card(p){return '<article class="card"><a class="ph" href="produto.html?id='+p.id+'"><img src="'+p.img+'" alt="'+p.nome+'" loading="lazy"></a><div class="cat">'+p.cat+' · '+p.cor+'</div><h3>'+p.nome+'</h3><div class="price">'+fmt(p.preco)+'</div><div class="row"><a class="btn ghost" href="produto.html?id='+p.id+'">Detalhes</a><button class="btn dark" onclick="adicionar('+p.id+')">Encomendar</button></div></article>'}
document.addEventListener('DOMContentLoaded',function(){
 guardarEnc(enc());
 var burger=document.getElementById('burger'),overlay=document.getElementById('overlay');
 function menu(open){document.body.classList.toggle('menuopen',open);if(burger)burger.setAttribute('aria-expanded',open?'true':'false');}
 if(burger)burger.addEventListener('click',function(){menu(!document.body.classList.contains('menuopen'))});
 if(overlay)overlay.addEventListener('click',function(){menu(false)});
 document.querySelectorAll('.drawer a').forEach(function(a){a.addEventListener('click',function(){menu(false)})});
 if(location.hash==='#menu')setTimeout(function(){menu(true)},350);
 document.addEventListener('keydown',function(e){if(e.key==='Escape')menu(false)});
 var v=document.querySelector('.hero video');
 if(v){v.muted=true;var p=v.play();if(p&&p.catch)p.catch(function(){});}
 var els=document.querySelectorAll('section,.tile,.split,.benefits div,.wrap,.intro>*');
 els.forEach(function(e,i){e.classList.add('reveal');e.style.transitionDelay=((i%4)*0.09)+'s';});
 function checkReveal(){els.forEach(function(e){var r=e.getBoundingClientRect();if(r.top<innerHeight*1.05&&r.bottom>0)e.classList.add('in')});}
 if('IntersectionObserver' in window){
  var io=new IntersectionObserver(function(es){es.forEach(function(e){if(e.isIntersecting){e.target.classList.add('in');io.unobserve(e.target)}})},{threshold:.02});
  els.forEach(function(e){io.observe(e)});
 }
 addEventListener('scroll',checkReveal,{passive:true});
 setTimeout(checkReveal,120);setTimeout(checkReveal,900);setTimeout(checkReveal,2200);
 var rail=document.getElementById('spot');
 if(rail){
  var paused=false,dir=1;
  ['pointerdown','touchstart','wheel'].forEach(function(ev){rail.addEventListener(ev,function(){paused=true;clearTimeout(rail._t);rail._t=setTimeout(function(){paused=false},3500)},{passive:true})});
  setInterval(function(){
   if(paused||document.hidden)return;
   var r=rail.getBoundingClientRect();
   if(r.bottom<0||r.top>innerHeight)return;
   rail.scrollLeft+=dir*1.4;
   if(rail.scrollLeft+rail.clientWidth>=rail.scrollWidth-4)dir=-1;
   if(rail.scrollLeft<=2)dir=1;
  },30);
 }
});
