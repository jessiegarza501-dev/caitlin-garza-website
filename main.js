(function(){
var lb=document.getElementById('lb'),img=lb.querySelector('img'),list=[],i=0;
function show(n){i=(n+list.length)%list.length;img.src=list[i].src}
document.querySelectorAll('.strip').forEach(function(s){
  var imgs=[].slice.call(s.querySelectorAll('img[data-lb]'));
  imgs.forEach(function(el,k){el.addEventListener('click',function(){list=imgs;lb.hidden=false;show(k)})});
});
lb.querySelector('.x').onclick=function(){lb.hidden=true};
lb.querySelector('.p').onclick=function(){show(i-1)};
lb.querySelector('.n').onclick=function(){show(i+1)};
lb.addEventListener('click',function(e){if(e.target===lb)lb.hidden=true});
addEventListener('keydown',function(e){if(lb.hidden)return;if(e.key==='Escape')lb.hidden=true;if(e.key==='ArrowLeft')show(i-1);if(e.key==='ArrowRight')show(i+1)});
document.addEventListener('play',function(e){document.querySelectorAll('video').forEach(function(v){if(v!==e.target)v.pause()})},true);
})();
(function(){
document.querySelectorAll('.strip').forEach(function(s){
  var sec=s.parentNode;
  function mk(c,d){var b=document.createElement('button');b.className='arr '+c;b.setAttribute('aria-label',c==='next'?'Next':'Previous');
    b.innerHTML='<svg viewBox="0 0 16 16"><path d="'+d+'"/></svg>';sec.appendChild(b);return b}
  var nx=mk('next','M5 2l6 6-6 6'),pv=mk('prev','M11 2L5 8l6 6');
  function place(){var y=s.offsetTop+s.offsetHeight/2;nx.style.top=pv.style.top=y+'px'}
  function upd(){place();pv.hidden=s.scrollLeft<4;nx.hidden=s.scrollLeft+s.clientWidth>=s.scrollWidth-4}
  nx.onclick=function(){s.scrollBy({left:s.clientWidth*.8,behavior:'smooth'})};
  pv.onclick=function(){s.scrollBy({left:-s.clientWidth*.8,behavior:'smooth'})};
  s.addEventListener('scroll',upd,{passive:true});addEventListener('resize',upd);addEventListener('load',upd);upd();
});
})();
