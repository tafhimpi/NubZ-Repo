(function(){
var $=function(s,c){return(c||document).querySelector(s)},$$=function(s,c){return[].slice.call((c||document).querySelectorAll(s))};
var reduce=matchMedia('(prefers-reduced-motion:reduce)').matches;
var sleep=function(ms){return new Promise(function(r){setTimeout(r,ms)})};

/* clock */
function tick(){var d=new Date();$('#clock').textContent=('0'+d.getHours()).slice(-2)+':'+('0'+d.getMinutes()).slice(-2)}tick();setInterval(tick,20000);

/* hero: fake cursor clicks the extension icon, popup drops */
var sheet=$('#sheet'),cur=$('#hcur'),me=$('#me');
function play(){
  var s=sheet.getBoundingClientRect(),m=me.getBoundingClientRect();
  cur.style.setProperty('--to','translate('+(m.left-s.left+m.width/2-3)+'px,'+(m.top-s.top+m.height/2-2)+'px)');
  cur.style.setProperty('--from','translate('+(s.width*.55)+'px,'+(s.height*.8)+'px)');
  sheet.classList.add('enter');
}
if(reduce||!('IntersectionObserver' in window)){sheet.classList.add('enter')}
else{var io=new IntersectionObserver(function(e){if(e[0].isIntersecting){io.disconnect();play()}},{threshold:.25});io.observe(sheet)}

/* spotify card */
var sw=$('#sw'),source=$('#source'),playing=true;
function setPlay(v){playing=v;sw.checked=v;source.classList.toggle('on',v);source.setAttribute('aria-pressed',v);
  $('#tag').textContent=v?'♪ playing':'♪ paused';$('#state').textContent=v?'● playing now':'○ paused';
  var rc=$('#rec');rc.classList.toggle('on',v);$('#recst').textContent=v?'● spinning':'○ paused'}
sw.addEventListener('click',function(e){e.stopPropagation();setPlay(sw.checked)});
source.addEventListener('click',function(){setPlay(!playing)});
source.addEventListener('keydown',function(e){if(e.key==='Enter'||e.key===' '){e.preventDefault();setPlay(!playing)}});

/* hero graph */
var bars=$('#bars'),vals=[];
for(var i=0;i<30;i++){bars.appendChild(document.createElement('i'));vals.push(.3)}
setInterval(function(){vals.shift();vals.push(playing?.2+Math.random()*.8:.08);
  $$('i',bars).forEach(function(b,i){b.style.height=Math.round(vals[i]*20)+'px'})},140);

/* focus tiles */
var words={code:['coding','coding'],music:['listening','listening'],design:['designing','designing']};
$$('#tiles .tile').forEach(function(t){t.addEventListener('click',function(){
  $$('#tiles .tile').forEach(function(x){x.setAttribute('aria-checked',x===t)});
  var w=words[$('b',t).textContent][0];$('#stchip').textContent=w;$('#now').textContent=w})});

/* heading: types itself, then keeps re-typing "repeat." */
var h1=$('#h1'),h1a=$('#h1a'),h1b=$('#h1b'),caret=document.createElement('i');caret.className='tcaret';
async function typeTo(el,txt,sp){for(var i=0;i<=txt.length;i++){el.textContent=txt.slice(0,i);el.parentNode.appendChild(caret);if(i<txt.length)await sleep(sp+Math.random()*35)}}
async function eraseTo(el,sp){var t=el.textContent;for(var i=t.length-1;i>=0;i--){el.textContent=t.slice(0,i);await sleep(sp)}}
if(reduce){h1.classList.add('go')}
else{h1a.textContent='';h1b.textContent='';h1.classList.add('go');(async function(){
  await sleep(400);await typeTo(h1a,'Code on',70);await typeTo(h1b,'repeat.',80);
  while(true){await sleep(5200);await eraseTo(h1b,55);await sleep(350);await typeTo(h1b,'repeat.',85)}
})()}

/* desk: pixel objects */
function pix(art,pal,u){var r='';art.forEach(function(row,y){for(var x=0;x<row.length;x++){var c=row.charAt(x);if(pal[c])r+='<rect x="'+x*u+'" y="'+y*u+'" width="'+u+'" height="'+u+'" fill="'+pal[c]+'"/>'}});return r}
var CAT=["....##........##....", "....#d#......#d#....", "....#dd#....#dd#....", "....############....", "...##############...", "...##############...", "...##############...", "...##############...", "...#######nn#####...", "....############....", ".....##########.....", "....############....", "...##############...", "...##############...", "...##############...", "....#####..#####....", "....#####..#####...."],TAIL=["....................", "....................", "....................", "....................", "....................", "....................", "....................", "....................", "....................", "....................", "..................#.", "...................#", "...................#", "..................##", ".................##.", "....................", "...................."],CUP=["....................", "....................", "....................", "....................", "....................", "....############....", "....#kkkkkkkkkk#....", "....############.##.", "....############...#", "....gggggggggggg...#", "....############.##.", ".....##########.....", "...dddddddddddddd...", "....................", "....................", "....................", "...................."];
$('#cat').innerHTML='<g class="tail">'+pix(TAIL,{'#':'#cfcfcf'},4)+'</g><g class="cbody">'+pix(CAT,{'#':'#cfcfcf',d:'#8d8d8d',n:'#e39a9a'},4)+'<g class="eyes"><rect x="24" y="24" width="8" height="8" fill="#9fd3a8"/><rect x="48" y="24" width="8" height="8" fill="#9fd3a8"/></g></g>';
$('#cup').innerHTML=pix(CUP,{'#':'#d6d6d6',k:'#6b4f3a',g:'#9fd3a8',d:'#585858'},4)+'<rect class="st s1" x="28" y="14" width="4" height="4" fill="#8d8d8d"/><rect class="st s2" x="40" y="14" width="4" height="4" fill="#8d8d8d"/><rect class="st s3" x="52" y="14" width="4" height="4" fill="#8d8d8d"/>';
var pet,stage=$('#catstage');
function petCat(){var hh=$('#heart');hh.classList.remove('go');void hh.offsetWidth;hh.classList.add('go');$('#catst').textContent='● purring';clearTimeout(pet);pet=setTimeout(function(){$('#catst').textContent='● chilling'},2200)}
stage.addEventListener('click',petCat);
stage.addEventListener('keydown',function(e){if(e.key==='Enter'||e.key===' '){e.preventDefault();petCat()}});

/* cursor styles that unlock as the mouse moves */
(function(){
if(!matchMedia('(hover:hover) and (pointer:fine)').matches)return;
var S=[{id:'default',n:'default',at:0},{id:'dot',n:'dot',at:1500},{id:'pixel',n:'pixels',at:4000},{id:'box',n:'brackets',at:8000},{id:'paw',n:'paws',at:14000},{id:'note',n:'notes',at:22000}];
var st={d:0,s:'default'},root=document.documentElement;
try{var sv=JSON.parse(localStorage.getItem('tafhim-cur'));if(sv&&typeof sv.d==='number'){st.d=sv.d;st.s=sv.s}}catch(e){}
function top(){var t=0;S.forEach(function(x,i){if(st.d>=x.at)t=i});return t}
var hi=top();
if(!S.some(function(x,i){return x.id===st.s&&i<=hi}))st.s='default';
function mk(tag,cls){var e=document.createElement(tag);e.className=cls;document.body.appendChild(e);return e}
var fx=mk('div','fx'),kd=mk('div','k-d'),kr=mk('div','k-r'),kb=mk('div','k-b');
var box=mk('aside','curbox');box.setAttribute('aria-label','Cursor styles');
box.innerHTML='<div class="ch"><span>cursor</span><b id="cn"></b></div><div class="cprog"><i id="cpi"></i></div><p class="cnext" id="cx"></p><div class="cchips" id="cc"></div>';
var cn=$('#cn'),cpi=$('#cpi'),cx=$('#cx'),cc=$('#cc'),msg=0;
function fmt(n){return Math.max(0,Math.ceil(n)).toLocaleString('en-US')}
function chips(){cc.innerHTML='';S.forEach(function(x,i){var b=document.createElement('button');b.className='cchip';b.textContent=x.n;b.dataset.id=x.id;
  b.setAttribute('aria-pressed',st.s===x.id);if(st.d<x.at){b.disabled=true;b.title='move your mouse '+fmt(x.at-st.d)+' px more'}cc.appendChild(b)})}
function ui(){var t=top(),nx=S[t+1];cn.textContent=(t+1)+'/'+S.length;
  cpi.style.width=(nx?Math.min(100,(st.d-S[t].at)/(nx.at-S[t].at)*100):100)+'%';
  if(!msg)cx.textContent=nx?'next: '+nx.n+' · '+fmt(nx.at-st.d)+' px to go':'all unlocked ✦'}
function apply(){root.dataset.cur=st.s;chips();ui();save()}
function save(){try{localStorage.setItem('tafhim-cur',JSON.stringify({d:Math.round(st.d),s:st.s}))}catch(e){}}
cc.addEventListener('click',function(e){var b=e.target.closest('button');if(!b||b.disabled)return;st.s=b.dataset.id;apply()});
$('.ch',box).addEventListener('click',function(){box.classList.toggle('min')});
apply();

var PAW='<svg viewBox="0 0 14 14"><g fill="currentColor"><ellipse cx="7" cy="9.6" rx="3.4" ry="2.8"/><circle cx="2.6" cy="6.4" r="1.5"/><circle cx="5.2" cy="3.6" r="1.5"/><circle cx="8.8" cy="3.6" r="1.5"/><circle cx="11.4" cy="6.4" r="1.5"/></g></svg>';
var gap={pixel:14,paw:36,note:50},flip=1,acc=0,lx=null,ly=null,mx=0,my=0,rx=0,ry=0,dirty=false;
function spawn(dx,dy){
  var s=st.s;if(reduce||!gap[s]||acc<gap[s])return;acc=0;
  var p=document.createElement('i');p.className='pt '+s;
  if(s==='pixel'){p.style.left=mx+'px';p.style.top=my+'px';p.style.setProperty('--x',(Math.random()*18-9)+'px');p.style.setProperty('--y',(Math.random()*18-9)+'px')}
  else if(s==='paw'){var a=Math.atan2(dy,dx);p.style.left=(mx-Math.sin(a)*7*flip)+'px';p.style.top=(my+Math.cos(a)*7*flip)+'px';flip=-flip;p.style.setProperty('--rot',(a*180/Math.PI+90)+'deg');p.innerHTML=PAW}
  else{p.textContent=Math.random()<.5?'♪':'♫';p.style.left=mx+'px';p.style.top=(my-8)+'px';p.style.setProperty('--x',(Math.random()*30-15)+'px')}
  p.addEventListener('animationend',function(){p.remove()});fx.appendChild(p)}
addEventListener('mousemove',function(e){
  mx=e.clientX;my=e.clientY;root.classList.add('moved');root.classList.remove('out');
  kd.style.transform='translate('+mx+'px,'+my+'px)';
  if(lx!==null){var dx=mx-lx,dy=my-ly,dd=Math.hypot(dx,dy);
    if(dd<400){st.d+=dd;acc+=dd;spawn(dx,dy);var t=top();
      if(t>hi){hi=t;st.s=S[t].id;apply();msg=1;box.classList.remove('flash');void box.offsetWidth;box.classList.add('flash');cx.textContent='unlocked: '+S[t].n+' ✦';setTimeout(function(){msg=0;ui()},3200)}
      dirty=true}}
  lx=mx;ly=my},{passive:true});
(function loop(){rx+=(mx-rx)*.2;ry+=(my-ry)*.2;var t='translate('+rx+'px,'+ry+'px)';kr.style.transform=t;kb.style.transform=t;
  if(dirty){dirty=false;ui()}requestAnimationFrame(loop)})();
document.addEventListener('mouseover',function(e){var h=!!e.target.closest('a,button,[role=button],label,input,.tile,.source');kr.classList.toggle('h',h);kb.classList.toggle('h',h)});
root.addEventListener('mouseleave',function(){root.classList.add('out')});
setInterval(save,2500);addEventListener('pagehide',save);
})();

/* copy */
var toast=$('#toast'),tm;
$$('[data-copy]').forEach(function(a){a.addEventListener('click',function(e){e.preventDefault();
  var done=function(){toast.classList.add('show');clearTimeout(tm);tm=setTimeout(function(){toast.classList.remove('show')},1400)};
  if(navigator.clipboard)navigator.clipboard.writeText(a.getAttribute('data-copy')).then(done,done);else done();
})});
})();
