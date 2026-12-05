/* ===== KickZone · بوكسات النجوم (وضع فردي) ===== */
(function(){
var CSS=''
+'.dnrow4{display:grid;grid-template-columns:1fr 1fr;gap:10px;margin:12px 0}'
+'.dnbox{position:relative;height:118px;border-radius:16px;border:2px solid #f7c948;background:linear-gradient(160deg,#22376b,#0b1a3d);color:#ffe58a;font:800 14px inherit;display:flex;flex-direction:column;align-items:center;justify-content:center;gap:6px;box-shadow:0 6px 16px #0008;cursor:pointer;padding:6px}'
+'.dnbox b{font-size:34px;line-height:1}'
+'.dnbox small{font-size:10px;opacity:.8;font-weight:700}'
+'.dnbox.pick{border-color:#7ee0a0;box-shadow:0 0 0 3px #7ee0a055,0 6px 16px #0008}'
+'.dnbox.miss{opacity:.6;border-color:#ffffff3d}'
+'.dnbox.dead{opacity:.35;pointer-events:none}'
+'.dncell{border-radius:14px;background:#0b1a3d55;border:1.5px solid #ffffff2e;padding:4px;overflow:hidden;min-height:120px;display:flex;align-items:flex-start;justify-content:center}'
+'.dncell .fcard.mini{margin:0 auto -56px}'
+'.dncap{font:700 10.5px inherit;text-align:center;color:#b9c7ee;margin-top:2px}'
+'.dnline{display:flex;gap:6px;flex-wrap:wrap;margin:6px 0 2px}'
+'.dnchip{font:700 11px inherit;padding:4px 9px;border-radius:999px;background:#ffffff14;border:1px solid #ffffff33;color:#dbe6ff}'
+'.dnchip.on{background:#f7c94822;border-color:#f7c948;color:#ffe58a}'
+'.dncoach{border-radius:16px;padding:12px 10px;text-align:center;color:#fff;border:2px solid #7c4dff;background:linear-gradient(160deg,#2b1b6b,#0f1b38);height:132px;display:flex;flex-direction:column;align-items:center;justify-content:center;gap:4px}'
+'.dncoach b{font-size:17px;line-height:1.3}'
+'.dncoach i{font-style:normal;font-size:11px;opacity:.85}'
+'.dncoach u{text-decoration:none;font-size:15px;font-weight:900;color:#ffe58a}'
+'.dnnote{font:700 12.5px inherit;color:#b9c7ee;text-align:center;margin:8px 0 0}'
+'.dnrate{display:flex;align-items:center;justify-content:center;gap:10px;margin:10px 0 2px}'
+'.dnrate b{font-size:44px;line-height:1;background:linear-gradient(180deg,#fff,#f7c948 70%,#b8860b);-webkit-background-clip:text;background-clip:text;color:transparent}'
+'.dnrate span{font:800 12px inherit;color:#b9c7ee}'
+'.dnbig{display:flex;justify-content:center;margin:6px 0 2px}'
+'.dnmiss{display:grid;grid-template-columns:1fr 1fr 1fr;gap:6px;margin:8px 0 0}'
+'.dnmiss .m{background:#0b1a3d55;border:1px dashed #ffffff33;border-radius:12px;padding:6px 4px 0;overflow:hidden}'
+'.dnmiss .m .fcard{transform:scale(.5);transform-origin:top center;margin:0 auto -90px}'
+'.dnmiss .cap{font:700 10px inherit;color:#9fb0d8;text-align:center;padding:2px 0 6px}'
+'.dnline2{display:grid;grid-template-columns:1fr 1fr;gap:6px;margin:8px 0 2px}'
+'.dnline2 .dnchip{white-space:normal;line-height:1.35;text-align:center;font-size:11px}'
+'.dnline2 .dnchip.full{grid-column:1/-1}'
+'.dnpick{display:flex;gap:8px;margin-top:10px}'
+'.dnpick .btn{flex:1;margin:0}';
var st=document.createElement('style');st.textContent=CSS;document.head.appendChild(st);

try{if(typeof ART!=='undefined'&&!ART.box)ART.box='<svg viewBox="0 0 64 64"><rect x="8" y="27" width="48" height="29" rx="4" fill="#1e5bd6" stroke="#f7c948" stroke-width="3"/><rect x="5" y="18" width="54" height="11" rx="3" fill="#2b62d9" stroke="#f7c948" stroke-width="3"/><path d="M32 18v38" stroke="#f7c948" stroke-width="3"/><path d="M32 19c-3-10-17-8-17 0" fill="none" stroke="#ffe58a" stroke-width="3" stroke-linecap="round"/><path d="M32 19c3-10 17-8 17 0" fill="none" stroke="#ffe58a" stroke-width="3" stroke-linecap="round"/></svg>'}catch(e){}
var COACH=[
 {n:'بيپ غوارديولا',c:'مانشستر سيتي',ov:93,b:5},
 {n:'كارلو أنشيلوتي',c:'ريال مدريد',ov:92,b:5},
 {n:'يورغن كلوب',c:'ليفربول',ov:90,b:5},
 {n:'جوزيه مورينيو',c:'فنربخشة',ov:88,b:3},
 {n:'لويس إنريكي',c:'باريس سان جيرمان',ov:88,b:3},
 {n:'ديدييه ديشامب',c:'فرنسا',ov:87,b:3},
 {n:'مارسيلو بييلسا',c:'أوروغواي',ov:85,b:3},
 {n:'حسام حسن',c:'منتخب مصر',ov:82,b:2},
 {n:'كارلوس كيروش',c:'منتخب مصر',ov:81,b:2},
 {n:'هيكتور كوبر',c:'منتخب مصر',ov:80,b:2}
];
COACH.forEach(function(c){c.n=c.n.replace('\u0628\u064a\u067e','\u0628\u064a\u0628')});

var FORMS={
 5:{name:'خماسي',label:'٥ ضد ٥',target:82,slots:['حارس','مدافع','وسط','جناح','مهاجم']},
 7:{name:'سباعي',label:'٧ ضد ٧',target:84,slots:['حارس','مدافع','مدافع','وسط','وسط','جناح','مهاجم']},
 11:{name:'حداشر',label:'١١ ضد ١١',target:86,slots:['حارس','مدافع','مدافع','مدافع','مدافع','وسط','وسط','وسط','جناح','جناح','مهاجم']}
};

var DN={mode:0,queue:[],i:0,lineup:[],coach:null,used:{},cands:[],pick:-1,phase:'pick',swapped:false,tok:0};

function pool(pos,extra){
 var a=DECK.filter(function(c){return c.p===pos&&!DN.used[c.id]});
 if(extra&&extra.length)a=a.filter(function(c){return extra.indexOf(c.id)<0});
 return a;
}
function draw(pos,n,extra){
 var a=pool(pos,extra).slice();
 for(var i=a.length-1;i>0;i--){var j=Math.floor(Math.random()*(i+1));var t=a[i];a[i]=a[j];a[j]=t}
 return a.slice(0,n);
}
function coachPool(){
 var a=COACH.filter(function(c){return !DN.used['c_'+c.n]});
 for(var i=a.length-1;i>0;i--){var j=Math.floor(Math.random()*(i+1));var t=a[i];a[i]=a[j];a[j]=t}
 return a;
}
function posLabel(p){return p==='مدرب'?'مدرب':p}

function shell(inner){
 app.innerHTML=head()+XB+inner;
}

function dondMenu(){
 DN.tok++;
 var u=document.createElement('div');
 shell('<h2 style="margin:6px 0 4px">بوكسات النجوم</h2>'
 +'<p class="small" style="margin:0 0 4px">كل مركز له ٤ بوكسات، تفتح واحد وتشوف اللي جواه واللي فاتك، وتقرر تخلّيه أو تبدّله مرة واحدة. آخر بوكس في الجولة هو المدرب، وبونصه بيتحسب على فريقك.</p>'
 +'<div class="sec"><div class="sh"><h3>اختار حجم الملعب</h3></div>'
 +[5,7,11].map(function(m){var f=FORMS[m];return '<button class="tile" data-m="'+m+'" style="width:100%;margin-bottom:10px"><b style="font-size:22px">'+f.label+'</b><small>'+f.slots.length+' بوكس + بوكس المدرب</small></button>'}).join('')
 +'</div>'
 +'<div class="sec card"><div class="small" style="margin:0">تقييم فريقك = متوسط اللاعبين + بونص المدرب. الهدف: ٨٢ في الخماسي، ٨٤ في السباعي، ٨٦ في الحداشر.</div></div>');
 app.querySelectorAll('[data-m]').forEach(function(b){b.onclick=function(){dondStart(+b.dataset.m)}});
}

function dondStart(mode){
 DN.tok++;
 DN.mode=mode;DN.queue=FORMS[mode].slots.concat(['مدرب']);DN.i=0;DN.lineup=[];DN.coach=null;DN.used={};DN.pick=-1;DN.phase='pick';DN.swapped=false;DN.swapFrom=null;
 dondRound();
}

function dondRound(){
 if(DN.i>=DN.queue.length)return dondResult();
 DN.phase='pick';DN.pick=-1;DN.swapped=false;DN.swapFrom=null;
 var pos=DN.queue[DN.i];
 DN.cands=pos==='مدرب'?coachPool().slice(0,4):draw(pos,4);
 // if pool short, allow reuse from used
 if(DN.cands.length===0){DN.cands=pos==='مدرب'?COACH.slice(0,4):draw(pos,4);}
 dondRender();
}


function coachCard(c,big){
 return '<div class="dncoach"'+(big?' style="width:190px;height:auto;padding:18px 10px"':' style="height:auto;padding:10px 6px;border-width:1.5px"')+'>'
  +'<b style="font-size:'+(big?'20px':'13px')+'">'+esc(c.n)+'</b>'
  +'<i>'+esc(c.c)+'</i>'
  +'<u style="font-size:'+(big?'20px':'14px')+'">+'+c.b+'</u>'
  +'<i style="opacity:.7">بونص المدرب</i></div>';
}

function boxHtml(i){
 var c=DN.cands[i];
 var cls='dnbox';
 if(DN.pick>=0){cls+=i===DN.pick?' pick':' miss';}
 var open=DN.pick>=0;
 if(!open)return '<button class="'+cls+'" data-b="'+i+'"><b>?</b><small>بوكس '+(i+1)+'</small></button>';
 if(!c)return '<div class="'+cls+' dead"><b>—</b></div>';
 if(c.b){
  return '<div class="'+cls+'" data-b="'+i+'"><div class="dncoach"><b>'+esc(c.n)+'</b><i>'+esc(c.c)+'</i><u>+'+c.b+' بونص</u></div></div>';
 }
 return '<div class="'+cls+'" data-b="'+i+'" style="padding:0;border:none;background:transparent;box-shadow:none;height:auto"><div class="dncell" style="border:none;background:transparent;min-height:0">'+cardHtml(c,0,true)+'</div></div>';
}

function dondRender(){
 var pos=DN.queue[DN.i],f=FORMS[DN.mode];
 var done=DN.lineup.filter(function(x){return x}).length;
 var head1='<h2 style="margin:6px 0 2px">بوكسات النجوم · '+f.label+'</h2>';
 var chips='<div class="dnline">'+DN.queue.map(function(p,idx){
   var nm=p==='مدرب'?'مدرب':p;
   return '<span class="dnchip'+(idx<DN.i?' on':'')+'"'+(idx===DN.i?' style="border-color:#7ee0a0;color:#7ee0a0"':'')+'>'+(idx<DN.i?'✓ ':'')+nm+'</span>';
 }).join('')+'</div>';
 var title=pos==='مدرب'?'بوكس المدرب':'بوكس '+pos;
 var sub='المركز '+(DN.i+1)+' من '+DN.queue.length+' · '+title;
 var h=head1+chips+'<div class="sec card"><div class="sh" style="margin:0 0 6px"><h3>'+sub+'</h3></div>';
 if(DN.phase==='pick'){
  h+='<p class="small" style="margin:0 0 4px">افتح واحد من الأربعة بوكسات، وشوف مين جواه.</p>'+'<div class="dnrow4">'+[0,1,2,3].map(boxHtml).join('')+'</div>'
;
 }else{
  var c=DN.cands[DN.pick];
  var others=DN.cands.filter(function(x,i){return i!==DN.pick&&x});
  var big=c&&c.b?coachCard(c,true):(c?'<div class="pfcard">'+cardHtml(c,0,false)+'</div>':'');
  var flipCls='';
  h+='<div class="dnbig'+flipCls+'">'+big+'</div>';
  if(c&&c.b){
   h+='<p class="dnnote">'+esc(c.n)+' · '+esc(c.c)+' · بيديك <b>+'+c.b+'</b> على تقييم فريقك.</p>';
  }else if(c){
   h+='<p class="dnnote">'+esc(c.n)+' · '+esc(c.p)+' · تقييم <b>'+c.ov+'</b>'+(DN.swapped?' <span style="color:#7ee0a0">(بديل)</span>':'')+'</p>';
  }
  if(others.length){
   h+='<p class="small" style="margin:10px 0 0">اللي كان في التلاتة التانيين:</p><div class="dnmiss">'
    +others.map(function(o){
      var inner=o.b?coachCard(o,false):('<div class="fcard-wrap">'+cardHtml(o,0,true)+'</div>');
      return '<div class="m">'+inner+(o.b?'':'<div class="cap">'+esc(o.n)+' · '+o.ov+'</div>')+'</div>';
     }).join('')
    +'</div>';
  }
  h+='<div class="dnpick"><button class="btn gold" id="dnkeep">'+(c&&c.b?'خد البونص':'خلّيه يلعب')+'</button>'
   +(DN.swapped?'':'<button class="btn s" id="dnswap">بدّله مرة واحدة</button>')+'</div>';
 }
 h+='</div>';
 if(done){
  h+='<div class="sec"><div class="sh"><h3>فريقك لحد دلوقتي</h3></div><div class="dnline">'
   +DN.lineup.map(function(x){return x.b?'<span class="dnchip on">'+esc(x.n)+' +'+x.b+'</span>':'<span class="dnchip">'+esc(x.n)+' '+x.ov+'</span>'}).join('')
   +'</div></div>';
 }
 shell(h);
 app.querySelectorAll('[data-b]').forEach(function(b){b.onclick=function(){if(DN.phase==='pick')dondOpen(+b.dataset.b)}});
 var k=document.getElementById('dnkeep');if(k)k.onclick=dondKeep;
 var s=document.getElementById('dnswap');if(s)s.onclick=dondSwap;
}

function dondOpen(i){
 if(DN.phase!=='pick'||DN.pick>=0)return;
 DN.pick=i;DN.phase='decide';
 dondRender();
}

function dondSwap(){
 if(DN.swapped||DN.phase!=='decide')return;
 var pos=DN.queue[DN.i];
 var shown=DN.cands.filter(function(c){return c}).map(function(c){return c.b?('c_'+c.n):c.id});
 var nw;
 if(pos==='مدرب'){nw=coachPool().filter(function(c){return shown.indexOf('c_'+c.n)<0})[0];}
 else{nw=draw(pos,1,shown)[0];}
 if(!nw){dondToast('مفيش بديل متاح');return}
 DN.swapFrom=DN.cands[DN.pick];DN.cands[DN.pick]=nw;DN.swapped=true;
 dondRender();
}

function dondToast(t){
 var d=document.createElement('div');
 d.style.cssText='position:fixed;left:50%;bottom:26px;transform:translateX(-50%);background:#0b1a3dee;border:1.5px solid #f7c948;color:#ffe58a;font:700 13px inherit;padding:9px 16px;border-radius:999px;z-index:9999';
 d.textContent=t;document.body.appendChild(d);setTimeout(function(){d.remove()},1600);
}

function dondKeep(){
 if(DN.phase!=='decide'||DN.pick<0)return;
 var c=DN.cands[DN.pick];
 if(!c)return;
 if(c.b){DN.coach=c;DN.used['c_'+c.n]=1}
 else{DN.lineup.push(c);DN.used[c.id]=1}
 DN.i++;
 dondRound();
}

function dondResult(){
 DN.tok++;
 var players=DN.lineup,f=FORMS[DN.mode];
 var sum=players.reduce(function(a,c){return a+c.ov},0);
 var avg=players.length?Math.round(sum/players.length):0;
 var bonus=DN.coach?DN.coach.b:0;
 var rating=avg+bonus;
 var ok=rating>=f.target;
 var pts=Math.round(rating/4)+(ok?4:0);
 try{addScore(pts)}catch(e){}
 try{confetti(ok)}catch(e){}
 var h='<h2 style="margin:6px 0 2px">فريقك جاهز</h2>'
  +'<div class="dnrate"><b>'+rating+'</b><span>تقييم الفريق<br>'+f.label+'</span></div>'
  +'<p class="c" style="margin:0 0 4px">'+(ok?'عدّيت الهدف ('+f.target+'). فريق محترم!':'الهدف كان '+f.target+'. قرّب تاني وجرب.' )+'</p>'
  +'<div class="sec"><div class="sh"><h3>التشكيل</h3></div><div class="dnline2">'
  +players.map(function(c){return '<span class="dnchip">'+esc(c.n)+' · '+esc(c.p)+' '+c.ov+'</span>'}).join('')
  +(DN.coach?'<span class="dnchip on full">'+esc(DN.coach.n)+' · مدرب +'+DN.coach.b+'</span>':'')
  +'</div><div class="small">مجموع اللاعبين '+sum+' · المتوسط '+avg+(bonus?' · بونص المدرب +'+bonus:'')+'</div></div>'
  +'<div class="sec card"><div class="small" style="margin:0">نقطتك في الجولة: <b>'+pts+'</b></div></div>'
  +'<button class="btn gold" id="dnagain" style="width:100%">العب تاني</button>'
  +'<button class="btn s" id="dnmodes" style="width:100%">غيّر حجم الملعب</button>'
  +'<button class="btn s" id="dnhome" style="width:100%">القايمة الرئيسية</button>';
 shell(h);
 document.getElementById('dnagain').onclick=function(){dondStart(DN.mode)};
 document.getElementById('dnmodes').onclick=dondMenu;
 document.getElementById('dnhome').onclick=home;
}

window.dondMenu=dondMenu;window.dondStart=dondStart;window.__DN=DN;
})();
