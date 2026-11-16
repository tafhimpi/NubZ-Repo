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

/* heading: types itself, then keeps re-typing the last word */
var h1=$('#h1'),h1a=$('#h1a'),h1b=$('#h1b'),caret=document.createElement('i');caret.className='tcaret';
async function typeTo(el,txt,sp){for(var i=0;i<=txt.length;i++){el.textContent=txt.slice(0,i);el.parentNode.appendChild(caret);if(i<txt.length)await sleep(sp+Math.random()*35)}}
async function eraseTo(el,sp){var t=el.textContent;for(var i=t.length-1;i>=0;i--){el.textContent=t.slice(0,i);await sleep(sp)}}
if(reduce){h1.classList.add('go')}
else{h1a.textContent='';h1b.textContent='';h1.classList.add('go');(async function(){
  await sleep(400);await typeTo(h1a,'Driven by',70);await typeTo(h1b,'curiosity.',75);
  while(true){await sleep(5200);await eraseTo(h1b,50);await sleep(350);await typeTo(h1b,'curiosity.',80)}
})()}

/* pixel cat sprites (shared by the desk cats and the cursor cat) */
var CD={"BODY": ["................b......b", "................bp....pb", "................bbbssbbb", "................bbbsbbbb", "................bbbbbbbb", ".........bsbbbbbbbbbbbbb", "......bsbbsbbsbbbbbppbbb", "....bbbsbbsbbsbbbbllllbb", "...bbbbbbbbbbbbbbbbllbb.", "...bssbbbbbbbbbbbbssss..", "....sbblllllllllbbb.....", ".....blllllllllllb......"], "TAIL": [".ss.....................", "bb......................", "bb......................", "ss......................", "bb......................", "bb......................", "ss......................", ".bb.....................", "..bb....................", "........................"], "EYE": ["........................", "........................", "........................", "........................", "..................g..g..", "..................g..g..", "........................", "........................", "........................", "........................", "........................", "........................"], "EYEC": ["........................", "........................", "........................", "........................", "........................", ".................kk..kk.", "........................", "........................", "........................", "........................", "........................", "........................"], "LEGS": {"S": [".....bb.ss...bb.ss......", ".....bb.ss...bb.ss......", ".....bb.ss...bb.ss......", ".....ll.ss...ll.ss......"], "A": [".....bb.ss...bb.ss......", "....bb...ss...bbs.......", "....bb...ss...bbs.......", "...ll.....ss..sll......."], "B": [".....bb.ss...bb.ss......", "......bbs...bb...ss.....", "......bbs...bb...ss.....", "......sll..ll.....ss...."], "J": [".....bb.ss...bb.ss......", "....bb...ss...bbs.......", "...bb.....ss..sbb.......", "..ll.......ssss.ll......"]}},PALS={"silver": {"b": "#cbced4", "s": "#8f949c", "l": "#eef0f3", "p": "#e39a9a", "g": "#9fd3a8", "k": "#2a2a2a"}, "orange": {"b": "#e6a35f", "s": "#b56f35", "l": "#f6dcb5", "p": "#e39a9a", "g": "#9fd3a8", "k": "#2a2a2a"}, "slate": {"b": "#7d8794", "s": "#565e69", "l": "#cfd5dd", "p": "#e39a9a", "g": "#9fd3a8", "k": "#1c1c1c"}};
function layer(rows,pal){var o='';rows.forEach(function(r,y){var x=0;while(x<r.length){var c=r.charAt(x);if(pal[c]){var e=x;while(e+1<r.length&&r.charAt(e+1)===c)e++;o+='<rect x="'+x+'" y="'+y+'" width="'+(e-x+1)+'" height="1" fill="'+pal[c]+'"/>';x=e+1}else x++}});return o}
function catSVG(name){var p=PALS[name];
  return '<svg class="ct" viewBox="0 0 24 16" shape-rendering="crispEdges" aria-hidden="true"><g class="tail">'+layer(CD.TAIL,p)+'</g><g class="bodyg">'
   +['S','A','B','J'].map(function(k){return '<g class="lg'+k+'" transform="translate(0 12)">'+layer(CD.LEGS[k],p)+'</g>'}).join('')
   +layer(CD.BODY,p)+'<g class="eye">'+layer(CD.EYE,p)+'</g><g class="eyec">'+layer(CD.EYEC,p)+'</g></g></svg>'}

/* cat corner: three cats playing with a ball of yarn */
(function(){
var scene=$('#scene');if(!scene)return;
var FLOOR=30,CW=96,CH=64,BR=8,W=0,H=0;
function size(){W=scene.clientWidth;H=scene.clientHeight}size();addEventListener('resize',size);
var ball=document.createElement('div');ball.className='ball';
ball.innerHTML='<svg viewBox="0 0 16 16"><circle cx="8" cy="8" r="7.2" fill="#e39a9a"/><path d="M2.5 6.5c3-2 8-2 11 0M1.8 9.5c4-2.4 9-2.4 12.4 0M4 12.6c3-1.6 6-1.6 8.4 0M5.5 2.8c-1 3.5-1 6.5 .6 10M9.6 2.2c1 3.5 1 7-.6 11" fill="none" stroke="#b86a6a" stroke-width=".9" stroke-linecap="round"/><circle cx="5.6" cy="5.2" r="1.6" fill="#fff" opacity=".35"/></svg>';
scene.appendChild(ball);
var B={x:W*.5,z:0,vx:0,vz:0,rot:0};
var defs=['silver','orange','slate'];
function setCls(c,cls){if(cls!==c.cls){c.el.classList.remove('st','w1','w2','jp','lf','hp');c.el.classList.add(cls);c.cls=cls}}
var cats=defs.map(function(n,i){
  var el=document.createElement('div');el.className='pc st';el.tabIndex=0;el.setAttribute('role','button');el.setAttribute('aria-label','Give the '+n+' cat some love');
  el.innerHTML='<div class="sp">'+catSVG(n)+'</div><i class="zz">z</i>';scene.appendChild(el);
  var c={el:el,sp:$('.sp',el),x:W*(.16+.3*i),z:0,vz:0,dir:i%2?-1:1,mode:'rest',t:800+i*700,tx:0,cool:0,fr:0,ft:0,cls:'st',fd:null,hit:true};
  el.addEventListener('click',function(){love(c)});
  el.addEventListener('keydown',function(e){if(e.key==='Enter'||e.key===' '){e.preventDefault();love(c)}});
  return c});
cats[0].mode='play';cats[0].t=7000;cats[1].mode='play';cats[1].t=6000;cats[2].mode='nap';cats[2].t=8000;
function pick(c){
  c.mode='rest';var r=Math.random(),np=cats.filter(function(k){return k.mode==='play'||k.mode==='pounce'}).length,nn=cats.filter(function(k){return k.mode==='nap'}).length;
  if(np<2&&r<.5){c.mode='play';c.t=5000+Math.random()*5000}
  else if(r<.74){c.mode='wander';c.tx=24+Math.random()*(W-CW-48);c.t=7000}
  else if(r<.9||nn>=1){c.t=2000+Math.random()*2500}
  else{c.mode='nap';c.t=6000+Math.random()*3500}}
function separate(){for(var i=0;i<cats.length;i++)for(var k=i+1;k<cats.length;k++){var a=cats[i],b=cats[k],d=a.x-b.x,ov=92-Math.abs(d);
  if(ov>0){var sg=d>=0?1:-1,na=a.mode==='nap',nb=b.mode==='nap';
    if(na&&!nb)b.x-=sg*ov*.4;else if(nb&&!na)a.x+=sg*ov*.4;else if(!na&&!nb){a.x+=sg*ov*.25;b.x-=sg*ov*.25}}}}
function step(dt){
  var s=dt/1000,base=H-FLOOR+8;
  B.vx*=Math.pow(.4,s);B.x+=B.vx*s;
  if(B.x<BR){B.x=BR;B.vx=Math.abs(B.vx)*.8}if(B.x>W-BR){B.x=W-BR;B.vx=-Math.abs(B.vx)*.8}
  if(B.z>0||B.vz!==0){B.vz-=900*s;B.z+=B.vz*s;if(B.z<=0){B.z=0;B.vz=Math.abs(B.vz)>40?-B.vz*.45:0}}
  B.rot+=B.vx*s*3;
  ball.style.transform='translate('+(B.x-BR)+'px,'+(base-2*BR-B.z)+'px) rotate('+B.rot+'deg)';
  cats.forEach(function(c){
    c.t-=dt;if(c.cool>0)c.cool-=dt;
    var cx=c.x+CW/2,moving=false,sp=0,want=null;
    if(c.mode==='happy'){if(c.t<=0){c.mode='rest';c.t=1500}}
    else if(c.mode==='pounce'){c.vz-=900*s;c.z+=c.vz*s;c.x+=c.dir*70*s;
      if(!c.hit&&c.vz<=0){c.hit=true;var kk=c.dir;if(kk>0&&B.x>W*.7)kk=-1;else if(kk<0&&B.x<W*.3)kk=1;B.vx=kk*(170+Math.random()*190);B.vz=130+Math.random()*100}
      if(c.z<=0){c.z=0;c.vz=0;c.mode='play';c.cool=700}}
    else if(c.mode==='play'){
      var d=B.x-cx;
      if(Math.abs(d)<50&&c.cool<=0){c.mode='pounce';c.vz=230;c.hit=false;c.dir=d>=0?1:-1}
      else{want=B.x-(d>=0?1:-1)*40;sp=150}
      if(c.t<=0){c.mode='rest';c.t=1500}}
    else if(c.mode==='wander'){want=c.tx;sp=70;if(Math.abs(want-cx)<6||c.t<=0){c.mode='rest';c.t=1800+Math.random()*2000}}
    else if(c.t<=0)pick(c);
    if(want!==null){var dx=want-cx;if(Math.abs(dx)>4){c.x+=Math.sign(dx)*Math.min(sp*s,Math.abs(dx));c.dir=dx>0?1:-1;moving=true}}
    c.x=Math.max(2,Math.min(W-CW-2,c.x));
    var cls;if(c.mode==='happy')cls='hp';else if(c.mode==='pounce')cls='jp';else if(c.mode==='nap')cls='lf';
    else if(moving){c.ft+=dt;if(c.ft>(sp>100?110:170)){c.ft=0;c.fr=1-c.fr}cls=c.fr?'w1':'w2'}else cls='st';
    setCls(c,cls);
    if(c.dir!==c.fd){c.sp.style.transform=c.dir<0?'scaleX(-1)':'';c.fd=c.dir}
    });separate();cats.forEach(function(c){c.x=Math.max(2,Math.min(W-CW-2,c.x));c.el.style.transform='translate('+c.x+'px,'+(base-CH-c.z)+'px)'})}
var words=['love','care','purr','mew'],wi=0,stt;
function love(c){
  c.mode='happy';c.t=2600;c.z=0;c.vz=0;if(reduce){setCls(c,'hp');setTimeout(function(){setCls(c,'st')},2600)}
  var cx=c.x+CW/2,base=H-FLOOR+8;
  var sy=document.createElement('span');sy.className='say';sy.textContent=words[wi++%words.length];sy.style.left=cx+'px';sy.style.top=(base-CH-18)+'px';sy.addEventListener('animationend',function(){sy.remove()});scene.appendChild(sy);
  for(var i=0;i<4;i++)(function(i){var h=document.createElement('i');h.className='hrt';h.textContent='♥';h.style.left=(cx+(i-1.5)*9)+'px';h.style.top=(base-CH+6)+'px';h.style.setProperty('--dx',((i-1.5)*10)+'px');h.style.animationDelay=(i*90)+'ms';h.addEventListener('animationend',function(){h.remove()});scene.appendChild(h)})(i);
  var st=$('#catst');st.textContent='♥ feeling loved';clearTimeout(stt);stt=setTimeout(function(){st.textContent='● 3 cats playing'},2600)}
var vis=false,raf=0,last=0;
function frame(ts){raf=0;if(!vis||document.hidden)return;if(!last)last=ts;var dt=Math.min(50,ts-last);last=ts;step(dt);raf=requestAnimationFrame(frame)}
function go(){if(!raf&&vis&&!reduce){last=0;raf=requestAnimationFrame(frame)}}
if(reduce){cats[2].mode='nap';step(16)}
else if('IntersectionObserver' in window){new IntersectionObserver(function(e){vis=e[0].isIntersecting;go()},{threshold:.1}).observe(scene);document.addEventListener('visibilitychange',go)}
else{vis=true;go()}
})();

/* cursor styles: a cat that follows the pointer is the default */
(function(){
if(!matchMedia('(hover:hover) and (pointer:fine)').matches)return;
var root=document.documentElement,S=[['cat','cat'],['arrow','arrow'],['dot','dot'],['pixel','pixels'],['box','brackets'],['paw','paws'],['note','notes']];
var cur=reduce?'arrow':'cat';
try{var sv=localStorage.getItem('tafhim-cur2');if(sv&&S.some(function(x){return x[0]===sv}))cur=sv}catch(e){}
function mk(tag,cls,inner){var e=document.createElement(tag);e.className=cls;if(inner)e.innerHTML=inner;document.body.appendChild(e);return e}
var fx=mk('div','fx'),kd=mk('div','k-d'),kr=mk('div','k-r'),kb=mk('div','k-b'),kc=mk('div','kc st','<div class="sp">'+catSVG('orange')+'</div><i class="zz">z</i>');
var box=mk('aside','curbox','<div class="ch"><span>cursor</span><b>pick a style</b></div><div class="cchips" id="cc"></div>');
box.setAttribute('aria-label','Cursor styles');var cc=$('#cc');
var px=-60,py=innerHeight*.62,pdir=1,mx=innerWidth*.34,my=innerHeight*.55,idle=0,cf=0,cft=0,ccls='',catRaf=0,cl=0,cfd=null;
kc.style.transform='translate(-100px,'+py+'px)';
function chips(){cc.innerHTML='';S.forEach(function(x){var b=document.createElement('button');b.className='cchip';b.textContent=x[1];b.dataset.id=x[0];b.setAttribute('aria-pressed',cur===x[0]);cc.appendChild(b)})}
function apply(){root.dataset.cur=cur;chips();try{localStorage.setItem('tafhim-cur2',cur)}catch(e){}if(cur==='cat')startCat()}
function setC(c){if(c!==ccls){kc.classList.remove('st','w1','w2','lf');kc.classList.add(c);ccls=c}}
function catFrame(ts){
  catRaf=0;if(cur!=='cat')return;
  if(!cl)cl=ts;var dt=Math.min(50,ts-cl);cl=ts;var s=dt/1000;
  var tx=Math.max(26,Math.min(innerWidth-26,mx-34)),ty=Math.max(36,Math.min(innerHeight-4,my+26));
  var dx=tx-px,dy=ty-py,d=Math.hypot(dx,dy);
  if(d>8){var sp=Math.min(d>300?480:d>120?300:170,d*7),k=Math.min(sp*s,d)/d;px+=dx*k;py+=dy*k;idle=0;
    if(Math.abs(dx)>3)pdir=dx>0?1:-1;
    cft+=dt;if(cft>(sp>250?100:160)){cft=0;cf=1-cf}setC(cf?'w1':'w2')}
  else{idle+=dt;setC(idle>4500?'lf':'st')}
  kc.style.transform='translate('+(px-24)+'px,'+(py-32)+'px)';
  if(pdir!==cfd){$('.sp',kc).style.transform=pdir<0?'scaleX(-1)':'';cfd=pdir}
  catRaf=requestAnimationFrame(catFrame)}
function startCat(){if(!catRaf){cl=0;catRaf=requestAnimationFrame(catFrame)}}
cc.addEventListener('click',function(e){var b=e.target.closest('button');if(!b)return;cur=b.dataset.id;apply()});
$('.ch',box).addEventListener('click',function(){box.classList.toggle('min')});
apply();

var PAW='<svg viewBox="0 0 14 14"><g fill="currentColor"><ellipse cx="7" cy="9.6" rx="3.4" ry="2.8"/><circle cx="2.6" cy="6.4" r="1.5"/><circle cx="5.2" cy="3.6" r="1.5"/><circle cx="8.8" cy="3.6" r="1.5"/><circle cx="11.4" cy="6.4" r="1.5"/></g></svg>';
var gap={pixel:14,paw:36,note:50},flip=1,acc=0,lx=null,ly=null,rx=0,ry=0;
function spawn(dx,dy){
  if(reduce||!gap[cur]||acc<gap[cur])return;acc=0;
  var p=document.createElement('i');p.className='pt '+cur;
  if(cur==='pixel'){p.style.left=mx+'px';p.style.top=my+'px';p.style.setProperty('--x',(Math.random()*18-9)+'px');p.style.setProperty('--y',(Math.random()*18-9)+'px')}
  else if(cur==='paw'){var a=Math.atan2(dy,dx);p.style.left=(mx-Math.sin(a)*7*flip)+'px';p.style.top=(my+Math.cos(a)*7*flip)+'px';flip=-flip;p.style.setProperty('--rot',(a*180/Math.PI+90)+'deg');p.innerHTML=PAW}
  else{p.textContent=Math.random()<.5?'♪':'♫';p.style.left=mx+'px';p.style.top=(my-8)+'px';p.style.setProperty('--x',(Math.random()*30-15)+'px')}
  p.addEventListener('animationend',function(){p.remove()});fx.appendChild(p)}
addEventListener('mousemove',function(e){
  mx=e.clientX;my=e.clientY;root.classList.add('moved');root.classList.remove('out');idle=0;
  kd.style.transform='translate('+mx+'px,'+my+'px)';
  if(lx!==null){var dx=mx-lx,dy=my-ly,dd=Math.hypot(dx,dy);if(dd<400){acc+=dd;spawn(dx,dy)}}
  lx=mx;ly=my},{passive:true});
(function loop(){if(cur==='dot'||cur==='box'){rx+=(mx-rx)*.2;ry+=(my-ry)*.2;var t='translate('+rx+'px,'+ry+'px)';kr.style.transform=t;kb.style.transform=t}requestAnimationFrame(loop)})();
document.addEventListener('mouseover',function(e){var h=!!e.target.closest('a,button,[role=button],label,input,.tile,.source');kr.classList.toggle('h',h);kb.classList.toggle('h',h)});
root.addEventListener('mouseleave',function(){root.classList.add('out')});
})();

/* copy */
var toast=$('#toast'),tm;
$$('[data-copy]').forEach(function(a){a.addEventListener('click',function(e){e.preventDefault();
  var done=function(){toast.classList.add('show');clearTimeout(tm);tm=setTimeout(function(){toast.classList.remove('show')},1400)};
  if(navigator.clipboard)navigator.clipboard.writeText(a.getAttribute('data-copy')).then(done,done);else done();
})});
})();
