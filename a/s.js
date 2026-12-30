(function(){
var B='https://abdoyousri25-a11y.github.io/Moodboard',R=window.ROOT,WA='https://wa.me/201092919395?text=',D=window.DB,K='basyoun-fav',M='basyoun-mute';
var $=function(s){return document.querySelector(s)},ls={get:function(k){try{return localStorage.getItem(k)}catch(e){return null}},set:function(k,v){try{localStorage.setItem(k,v)}catch(e){}}};
var F={};try{F=JSON.parse(ls.get(K)||'{}')}catch(e){}
var save=function(){ls.set(K,JSON.stringify(F));count()},mute=ls.get(M)==='1',ac;
// short wooden click, softer double note for the heart
function snd(kind){if(mute)return;try{ac=ac||new (window.AudioContext||window.webkitAudioContext)();if(ac.state==='suspended')ac.resume();var t=ac.currentTime;
 var n=ac.createBuffer(1,ac.sampleRate*.03,ac.sampleRate),d=n.getChannelData(0);for(var i=0;i<d.length;i++)d[i]=(Math.random()*2-1)*Math.pow(1-i/d.length,6);
 var s=ac.createBufferSource(),f=ac.createBiquadFilter(),g=ac.createGain();s.buffer=n;f.type='bandpass';f.frequency.value=kind==='off'?1300:2300;f.Q.value=1.1;g.gain.value=.55;s.connect(f);f.connect(g);g.connect(ac.destination);s.start(t);
 (kind==='heart'?[[660,0],[990,.07]]:kind==='off'?[[420,0]]:[[880,0]]).forEach(function(x){var o=ac.createOscillator(),q=ac.createGain();o.type='sine';o.frequency.value=x[0];q.gain.setValueAtTime(0,t+x[1]);q.gain.linearRampToValueAtTime(kind==='heart'?.16:.07,t+x[1]+.006);q.gain.exponentialRampToValueAtTime(.0008,t+x[1]+(kind==='heart'?.2:.07));o.connect(q);q.connect(ac.destination);o.start(t+x[1]);o.stop(t+x[1]+.25)})}catch(e){}
 try{navigator.vibrate&&navigator.vibrate(kind==='heart'?18:9)}catch(e){}}
var tt;function toast(m){var e=$('#toast');e.textContent=m;e.classList.add('on');clearTimeout(tt);tt=setTimeout(function(){e.classList.remove('on')},1800)}
function count(){var n=Object.keys(F).length,e=$('#cnt');if(e){e.textContent=n;e.style.display=n?'':'none'}}
var path=function(id){return (D.IT[id].t==='p'?'/p/':'/c/')+id+'/'},esc=function(s){return String(s).replace(/[&<>"]/g,function(c){return{'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;'}[c]})};
var dets=function(id,f){var L=D.DT[D.IT[id].r]||[];return (f.d||[]).slice().sort().map(function(i){return L[i-1]}).filter(Boolean)};
function line(id){var i=D.IT[id];return i.t==='p'?id+' ('+D.RN[i.r]+'، '+D.AR[i.s]+')':i.t==='b'?i.n+': '+D.AR[i.s]:i.t==='k'?i.n+' '+D.AR[i.s]:(i.w+': '+i.n+' ('+D.AR[i.s]+')')}
function mb(){var b=$('#mute');if(!b)return;b.classList.toggle('off',mute);b.setAttribute('aria-pressed',mute);b.onclick=function(){mute=!mute;ls.set(M,mute?'1':'0');b.classList.toggle('off',mute);if(!mute)snd('tap');toast(mute?'الصوت مقفول':'الصوت شغال')}}
function go(u){location.href=u}
function item(id){var i=D.IT[id],q=new URLSearchParams(location.search),h=$('.heart'),ta=$('textarea');
 function draw(){var f=F[id];h.classList.toggle('on',!!f);h.setAttribute('aria-pressed',!!f);document.querySelectorAll('.chip').forEach(function(c){var on=!!f&&(f.d||[]).indexOf(+c.dataset.i)>=0;c.classList.toggle('on',on);c.setAttribute('aria-pressed',on)})}
 function like(){if(!F[id])F[id]={d:[],c:ta.value,t:Date.now()}}
 function pop(){h.classList.remove('pop');void h.offsetWidth;h.classList.add('pop')}
 if(F[id])ta.value=F[id].c||'';draw();
 if(q.get('h')){setTimeout(function(){like();var d=+q.get('d');if(d&&F[id].d.indexOf(d)<0)F[id].d.push(d);save();draw();pop();snd('heart');toast('اتضافت في «اللي عجبني»')},350);try{history.replaceState(null,'',location.pathname)}catch(e){}}
 h.onclick=function(){if(F[id]){delete F[id];snd('off');toast('اتشالت من «اللي عجبني»')}else{like();pop();snd('heart');toast('اتضافت في «اللي عجبني»')}save();draw()};
 document.querySelectorAll('.chip').forEach(function(c){c.onclick=function(){like();var a=F[id].d,n=+c.dataset.i,x=a.indexOf(n);x<0?a.push(n):a.splice(x,1);snd(x<0?'tap':'off');save();draw()}});
 ta.oninput=function(){if(ta.value){like();draw()}if(F[id]){F[id].c=ta.value;save()}};
 function msg(link){var f=F[id]||{},o=[(i.t==='p'?'عجبتني الصورة ':'اخترت ')+line(id)],d=dets(id,f);if(d.length)o.push('عجبني فيها: '+d.join('، '));if((ta.value||'').trim())o.push('تعليقي: '+ta.value.trim());if(link)o.push(B+path(id));return o.join('\n')}
 $('#send').onclick=function(){like();save();draw();snd('tap');setTimeout(function(){go(WA+encodeURIComponent(msg(true)))},140)};
 var sh=$('#img'),src=$('.ph img').getAttribute('src'),file;
 try{if(navigator.canShare&&navigator.canShare({files:[new File([new Blob(['x'])],'a.jpg',{type:'image/jpeg'})]})){sh.hidden=false;fetch(src).then(function(r){return r.blob()}).then(function(b){file=new File([b],id+'.jpg',{type:'image/jpeg'})}).catch(function(){sh.hidden=true})}}catch(e){}
 sh.onclick=function(){if(!file){toast('ثانية، الصورة بتجهز');return}like();save();draw();snd('tap');navigator.share({files:[file],text:msg(false)}).catch(function(){})}}
function fav(){var m=$('main'),by='room',q=new URLSearchParams(location.search).get('i'),view=null;
 if(q){view={};q.split(',').forEach(function(x){var a=x.split('.');if(D.IT[a[0]])view[a[0]]={d:(a[1]||'').split('').map(Number).filter(Boolean),c:''}})}
 function draw(){var S=view||F,ids=Object.keys(S).filter(function(k){return D.IT[k]}),G={},ord=[];
  if(!ids.length){m.innerHTML='<div class="emp">لسه مفيش اختيارات هنا.<br>ارجع للملف ودوس على القلب في أي صورة عجبتك.</div>';$('.bar').hidden=true;return}
  $('.bar').hidden=!!view;
  var rk=function(i){return i.t==='b'||i.t==='k'?'ستايل الشقة':i.t==='m'?'الخامات':D.RN[i.r]},RO=['ستايل الشقة'].concat(D.RO.map(function(r){return D.RN[r]}),['الخامات']),SO=D.SO.map(function(s){return D.AR[s]});
  ids.forEach(function(k){var i=D.IT[k],g=by==='room'?rk(i):D.AR[i.s];(G[g]=G[g]||[]).push(k)});ord=(by==='room'?RO:SO).filter(function(g){return G[g]});
  m.innerHTML='<h1>'+(view?'اختيارات العميل':'اللي عجبني')+' <span class="cd">'+ids.length+'</span></h1><div class="seg"><button class="chip'+(by==='room'?' on':'')+'" data-b="room">حسب الفراغ</button><button class="chip'+(by==='style'?' on':'')+'" data-b="style">حسب الستايل</button></div>'+ord.map(function(g){return '<section class="grp"><h2>'+g+'</h2><div class="grid">'+G[g].sort(function(a,b){return D.SO.indexOf(D.IT[a].s)-D.SO.indexOf(D.IT[b].s)}).map(function(k){var i=D.IT[k],f=S[k],d=dets(k,f);return '<div class="card'+(i.t==='m'?' m':'')+'" style="--c:'+D.AC[i.s]+'"><a href="..'+path(k)+'"><img loading="lazy" src="../i/'+i.i+'.jpg" alt=""><div class="st"><span>'+D.AR[i.s]+'</span><span dir="ltr">'+(i.t==='p'?k:'')+'</span></div><p>'+esc(i.t==='m'?i.w+': '+i.n:i.n)+'</p></a>'+(d.length?'<div class="ds">'+d.map(function(x){return '<span>'+x+'</span>'}).join('')+'</div>':'')+(f.c?'<p class="cm">'+esc(f.c)+'</p>':'')+(view?'':'<button class="x" data-x="'+k+'" aria-label="شيل">X</button>')+'</div>'}).join('')+'</div></section>'}).join('')}
 draw();m.addEventListener('click',function(e){var x=e.target.closest('[data-x]'),b=e.target.closest('[data-b]');if(x){delete F[x.dataset.x];save();snd('off');toast('اتشالت');draw()}if(b){by=b.dataset.b;snd('tap');draw()}});
 $('#send').onclick=function(){snd('tap');var ids=Object.keys(F).filter(function(k){return D.IT[k]}),o=['اختياراتي ('+ids.length+')'],P=ids.filter(function(k){return D.IT[k].t==='p'}),L=ids.filter(function(k){return D.IT[k].t!=='p'});
  P.concat(L).forEach(function(k){var d=dets(k,F[k]);o.push('- '+line(k)+(d.length?': '+d.join('، '):'')+((F[k].c||'').trim()?' | '+F[k].c.trim():''))});
  o.push('',B+'/fav/?i='+ids.map(function(k){var d=(F[k].d||[]).slice().sort().join('');return k+(d?'.'+d:'')}).join(','));setTimeout(function(){go(WA+encodeURIComponent(o.join('\n')))},140)}}
count();mb();window.ITEM?item(window.ITEM):fav();
window.addEventListener('pageshow',function(e){if(e.persisted)location.reload()});
})();
