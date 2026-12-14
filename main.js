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
