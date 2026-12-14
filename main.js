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
  s.addEventListener('scroll',upd,{passive:true});addEventListener('resize',upd);addEventListener('load',upd);upd();s.addEventListener('load',upd,true);if(window.ResizeObserver){var ro=new ResizeObserver(upd);ro.observe(s);[].forEach.call(s.children,function(c){ro.observe(c)})}setTimeout(upd,1500);setTimeout(upd,4000);
});
})();
(function(){
var vm=document.createElement('div');vm.className='vm';vm.hidden=true;
vm.innerHTML='<button class="x" aria-label="Close">×</button><video controls playsinline></video>';
document.body.appendChild(vm);
var mv=vm.querySelector('video');
function close(){vm.hidden=true;mv.pause();mv.removeAttribute('src');mv.load()}
vm.querySelector('.x').onclick=close;
vm.addEventListener('click',function(e){if(e.target===vm)close()});
addEventListener('keydown',function(e){if(!vm.hidden&&e.key==='Escape')close()});
document.querySelectorAll('.vwrap').forEach(function(w){
  var v=w.querySelector('video');v.removeAttribute('controls');v.controls=false;v.style.pointerEvents='none';
  var p=document.createElement('div');p.className='play';p.innerHTML='<svg viewBox="0 0 24 24"><path d="M6 3l15 9-15 9z"/></svg>';w.appendChild(p);
  w.addEventListener('click',function(){
    mv.poster=v.getAttribute('poster')||'';mv.src=v.getAttribute('src');vm.hidden=false;
    var pr=mv.play();if(pr&&pr.catch)pr.catch(function(){});
  });
});
})();
(function(){var p=/portfolio/.test(location.pathname)?'portfolio':'';document.querySelectorAll('.pills a').forEach(function(a){if(p&&/portfolio/.test(a.getAttribute('href')))a.setAttribute('aria-current','page')})})();
document.querySelectorAll('.strip').forEach(function(s){s.style.scrollPaddingLeft=getComputedStyle(s).paddingLeft;s.scrollLeft=0;});
(function(){
var b=document.createElement('button');b.className='totop';b.setAttribute('aria-label','Back to top');
b.innerHTML='<svg viewBox="0 0 18 18"><path d="M3 12l6-6 6 6"/></svg>';document.body.appendChild(b);
b.onclick=function(){window.scrollTo({top:0,behavior:'smooth'})};
function t(){b.classList.toggle('show',window.scrollY>400)}
addEventListener('scroll',t,{passive:true});t();
})();
(function(){var h=document.querySelector('.hdr'),m=h.querySelector('.menu');
m.onclick=function(){var o=h.classList.toggle('open');m.setAttribute('aria-expanded',o)};
h.querySelectorAll('.pills a').forEach(function(a){a.addEventListener('click',function(){h.classList.remove('open')})});})();
