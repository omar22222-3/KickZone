/* ===== KickZone · بوكسات النجوم (وضع فردي) ===== */
(function(){
var CSS=''
+'.dnrow4{display:grid;grid-template-columns:1fr 1fr;gap:10px;margin:12px 0}'
+'.dnbox{position:relative;height:118px;border-radius:18px;border:2px solid #f7c948;background:linear-gradient(160deg,#2a4278,#0b1a3d 70%);color:#ffe58a;font:800 14px inherit;display:flex;flex-direction:column;align-items:center;justify-content:center;gap:4px;box-shadow:0 8px 18px #0009,inset 0 0 0 1px #ffffff22;cursor:pointer;padding:6px;overflow:hidden}'
+'.dnbox:before{content:"";position:absolute;inset:0;background:linear-gradient(115deg,transparent 30%,rgba(255,255,255,.16) 50%,transparent 70%);pointer-events:none}'
+'.dnbox b{font-size:34px;line-height:1;text-shadow:0 2px 8px #f7c94855}'
+'.dnbox small{font-size:10.5px;opacity:.85;font-weight:700}'
+'.dnbox.dead{opacity:.45;border-color:#ffffff33;cursor:default;box-shadow:none}'
+'.dnbox.passed{opacity:.75;border-color:#ff9f9f66;cursor:default}'
+'.dnbox .tag{position:absolute;bottom:5px;font:700 9.5px inherit;color:#ffb3b3}'
+'.dncell{display:flex;align-items:flex-start;justify-content:center;overflow:hidden;height:100%}'
+'.dncell .fcard{transform:scale(.52);transform-origin:top center;margin:0 auto}'
+'.dnbig{display:flex;justify-content:center;margin:6px 0 2px;perspective:700px}'
+'.dnflip{animation:dnflip .5s cubic-bezier(.2,.8,.3,1.1)}'
+'@keyframes dnflip{0%{transform:rotateY(88deg) scale(.92);opacity:0}70%{transform:rotateY(-6deg) scale(1.02);opacity:1}100%{transform:rotateY(0) scale(1)}}'
+'.dnrise{animation:dnrise .4s ease-out both}'
+'@keyframes dnrise{0%{opacity:0;transform:translateY(8px)}100%{opacity:1;transform:none}}'
+'@media (prefers-reduced-motion:reduce){.dnflip,.dnrise{animation:none}}'
+'.dnmiss{display:grid;grid-template-columns:1fr 1fr 1fr;gap:6px;margin:8px 0 0}'
+'.dnmiss .m{background:#0b1a3d55;border:1px dashed #ffffff33;border-radius:12px;padding:4px 2px 0;overflow:hidden}'
+'.dnmiss .m .fcard{transform:scale(.5);transform-origin:top center;margin:0 auto -90px}'
+'.dnmiss .cap{font:700 9.5px inherit;color:#9fb0d8;text-align:center;padding:2px 0 5px;line-height:1.3}'
+'.dnnote{font:700 12.5px inherit;color:#b9c7ee;text-align:center;margin:8px 0 0}'
+'.dnpick{display:flex;gap:8px;margin-top:10px}'
+'.dnpick .btn{flex:1;margin:0}'
+'.dncoach{border-radius:16px;padding:12px 10px;text-align:center;color:#fff;border:2px solid #7c4dff;background:linear-gradient(160deg,#2b1b6b,#0f1b38);display:flex;flex-direction:column;align-items:center;justify-content:center;gap:4px}'
+'.dncoach b{font-size:17px;line-height:1.3}'
+'.dncoach i{font-style:normal;font-size:11px;opacity:.85}'
+'.dncoach u{text-decoration:none;font-size:15px;font-weight:900;color:#ffe58a}'
+'.dnline{display:flex;gap:6px;flex-wrap:wrap;margin:6px 0 2px}'
+'.dnchip{font:700 11px inherit;padding:4px 9px;border-radius:999px;background:#ffffff14;border:1px solid #ffffff33;color:#dbe6ff}'
+'.dnchip.on{background:#f7c94822;border-color:#f7c948;color:#ffe58a}'
+'.dnline2{display:grid;grid-template-columns:1fr 1fr;gap:6px;margin:8px 0 2px}'
+'.dnline2 .dnchip{white-space:normal;line-height:1.35;text-align:center;font-size:11px}'
+'.dnline2 .dnchip.full{grid-column:1/-1}'
+'.dnrate{display:flex;align-items:center;justify-content:center;gap:10px;margin:10px 0 2px}'
+'.dnrate b{font-size:44px;line-height:1;background:linear-gradient(180deg,#fff,#f7c948 70%,#b8860b);-webkit-background-clip:text;background-clip:text;color:transparent}'
+'.dnrate span{font:800 12px inherit;color:#b9c7ee}'
+'.dnvs{display:grid;grid-template-columns:1fr auto 1fr;align-items:center;gap:8px;margin:10px 0}'
+'.dnvs .t{background:#0b1a3d99;border:1.5px solid #ffffff2e;border-radius:14px;padding:8px 6px;text-align:center;color:#fff}'
+'.dnvs .t b{display:block;font-size:13px;line-height:1.3}'
+'.dnvs .t i{font-style:normal;font-size:11px;color:#9fb0d8}'
+'.dnvs .sc{font:900 26px inherit;color:#ffe58a;white-space:nowrap}'
+'.dnmom{background:#0b1a3d55;border:1px solid #ffffff22;border-radius:12px;padding:8px 10px;margin:6px 0;font:700 12.5px inherit;color:#dbe6ff;animation:dnrise .3s ease-out both}'
+'.dnmom.goal{border-color:#7ee0a0;color:#c8ffd8;background:#0f2a1e88}'
+'.dnmom.against{border-color:#ff9f9f;color:#ffd6d6;background:#2a121888}'
+'.dnmom b{color:#ffe58a}'
+'.dnwait{font:700 12.5px inherit;color:#9fb0d8;text-align:center;padding:14px 0}'
+'.dnlist{display:flex;flex-direction:column;gap:6px;margin:6px 0 2px}'
+'.dnpl{display:flex;align-items:center;gap:8px;background:#0b1a3d99;border:1px solid #ffffff22;border-radius:12px;padding:7px 10px;color:#e8eeff;font:700 13px inherit}'
+'.dnpl .pp{font:700 10.5px inherit;color:#9fb0d8;min-width:42px}'
+'.dnpl b{flex:1;font-size:13px;line-height:1.25}'
+'.dnpl i{font-style:normal;font-weight:900;color:#ffe58a;font-size:13px}'
+'.dnpl.gk{border-color:#7ee0a066}'
+'.dntm{display:flex;align-items:center;justify-content:space-between;margin:0 0 6px}'
+'.dntm .dnt{font:800 15px inherit;color:#fff}'
+'.dntm span{font:800 12px inherit;color:#ffe58a}'
+'.dnpl.sel{border-color:#f7c948;background:#f7c94822}'
+'.dnpl.sh{border-color:#7ee0a0;background:#0f2a1e66}'
+'.dnpl.sh i{color:#9effc0}'
+'.dnbox.mystery{border-color:#f7c948;background:linear-gradient(160deg,#2a4278,#0b1a3d 70%);color:#ffe58a}'
+'.dnbox.mystery b{color:#ffe58a}'
+'.dnmystery{border-radius:18px;border:2px solid #f7c948;background:linear-gradient(160deg,#2a4278,#0b1a3d 70%);padding:22px 14px;text-align:center;color:#ffe58a;width:100%;box-shadow:0 8px 18px #0009,inset 0 0 0 1px #ffffff22}'
+'.dnmystery b{display:block;font-size:40px;line-height:1;color:#ffe58a}'
+'.dnmystery span{display:block;font:800 14px inherit;margin:6px 0 2px}'
+'.dnmystery small{display:block;font:700 10.5px inherit;color:#cfd8ee;line-height:1.4}'
+'.cardnote{color:#ffe58a}'
+'.dnchip.cardbtn{cursor:pointer}'
+'.dncardlog{margin:0 0 6px}'
+'.dnlogline{background:#2a1f4d99;border:1px solid #b07cff66;border-radius:10px;padding:6px 9px;margin:4px 0;font:700 11.5px inherit;color:#e6d6ff}';
var st=document.createElement('style');st.textContent=CSS;document.head.appendChild(st);

try{if(typeof ART!=='undefined'&&!ART.box)ART.box='<svg viewBox="0 0 64 64"><rect x="8" y="27" width="48" height="29" rx="4" fill="#1e5bd6" stroke="#f7c948" stroke-width="3"/><rect x="5" y="18" width="54" height="11" rx="3" fill="#2b62d9" stroke="#f7c948" stroke-width="3"/><path d="M32 18v38" stroke="#f7c948" stroke-width="3"/><path d="M32 19c-3-10-17-8-17 0" fill="none" stroke="#ffe58a" stroke-width="3" stroke-linecap="round"/><path d="M32 19c3-10 17-8 17 0" fill="none" stroke="#ffe58a" stroke-width="3" stroke-linecap="round"/></svg>'}catch(e){}

var COACH=[
 {n:'بيب غوارديولا',c:'مانشستر سيتي',ov:93,b:5},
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

var FORMS={
 5:{name:'خماسي',label:'٥ ضد ٥',target:82,slots:['حارس','مدافع','وسط','جناح','مهاجم']},
 7:{name:'سباعي',label:'٧ ضد ٧',target:84,slots:['حارس','مدافع','مدافع','وسط','وسط','جناح','مهاجم']},
 11:{name:'حداشر',label:'١١ ضد ١١',target:86,slots:['حارس','مدافع','مدافع','مدافع','مدافع','وسط','وسط','وسط','جناح','جناح','مهاجم']}
};

var DN={mode:0,queue:[],i:0,lineup:[],coach:null,used:{},boxes:[],pick:-1,passed:[],phase:'pick',final:false};

function shuffle(a){a=a.slice();for(var i=a.length-1;i>0;i--){var j=Math.floor(Math.random()*(i+1));var t=a[i];a[i]=a[j];a[j]=t}return a}
function draw(pos,n){return shuffle(DECK.filter(function(c){return c.p===pos&&!DN.used[c.id]})).slice(0,n)}
function coachPool(){return shuffle(COACH.filter(function(c){return !DN.used['c_'+c.n]}))}

function coachCard(c,big){
 var w=big?'width:190px;height:auto;padding:18px 10px':'padding:8px 4px;border-width:1.5px';
 return '<div class="dncoach" style="'+w+'">'
  +'<b style="font-size:'+(big?'20px':'12px')+'">'+esc(c.n)+'</b>'
  +'<i style="font-size:'+(big?'11px':'9.5px')+'">'+esc(c.c)+'</i>'
  +'<u style="font-size:'+(big?'20px':'14px')+'">+'+c.b+'</u>'
  +'<i style="font-size:9.5px;opacity:.7">بونص</i></div>';
}
function cardOf(c,big){
 if(!c)return '';
 if(c.b)return coachCard(c,big);
 return '<div class="pfcard">'+cardHtml(c,0,false)+'</div>';
}
function miniOf(c){
 if(!c)return '';
 if(c.b)return coachCard(c,false);
 return cardHtml(c,0,true);
}

function shell(inner){app.innerHTML=head()+XB+inner;}

function dondMenu(){
 DN.mode=0;
 shell('<h2 style="margin:6px 0 4px">بوكسات النجوم</h2>'
 +'<p class="small" style="margin:0 0 4px">كل مركز له ٤ بوكسات مقفولة. تفتح واحد وتشوف اللي جواه: عجبك خلّيه، مش عاجبك سيبه وافتح واحد تاني، وبعد ما تستقر بيتكشف لك اللي كان في الباقي. آخر بوكس هو المدرب وبونصه بيتحسب على فريقك.</p>'
 +'<div class="sec"><div class="sh"><h3>اختار حجم الملعب</h3></div>'
 +[5,7,11].map(function(m){var f=FORMS[m];return '<button class="tile" data-m="'+m+'" style="width:100%;margin-bottom:10px"><b style="font-size:22px">'+f.label+'</b><small>'+f.slots.length+' بوكس + بوكس المدرب</small></button>'}).join('')
 +'</div>'
 +'<div class="sec card"><div class="small" style="margin:0">تقييم فريقك = متوسط اللاعبين + بونص المدرب. الهدف: ٨٢ في الخماسي، ٨٤ في السباعي، ٨٦ في الحداشر.</div></div>');
 app.querySelectorAll('[data-m]').forEach(function(b){b.onclick=function(){dondStart(+b.dataset.m)}});
}

function cardRounds(mode){
 var n=FORMS[mode].slots.length+1,cap={5:1,7:2,11:3}[mode]||1,out=[];
 for(var j=0;j<cap;j++){var r=Math.round((j+1)*n/(cap+1));if(r<1)r=1;if(r>n)r=n;if(out.indexOf(r)<0)out.push(r)}
 return out;
}
function recalc(){
 var r=DN.result,opp=DN.pending&&DN.pending.opp;if(!r||!opp)return;
 r.rating=Math.round(DN.lineup.reduce(function(a,c){return a+c.ov},0)/Math.max(1,DN.lineup.length))+(DN.coach?DN.coach.b:0);
 opp.rating=Math.round(opp.team.reduce(function(a,c){return a+c.ov},0)/Math.max(1,opp.team.length));
}
function dondStart(mode){
 DN.mode=mode;DN.queue=FORMS[mode].slots.concat(['مدرب']);
 DN.i=0;DN.lineup=[];DN.coach=null;DN.used={};DN.cards=[];DN.oppCards=[];DN.use={};DN.card=null;
 DN.cardRounds=cardRounds(mode);DN.shields=[];DN.oppShields=[];DN.log=[];DN.oppReady=false;DN.plan={protects:[],steals:[]};
 dondRound();
}

function dondRound(){
 if(DN.i>=DN.queue.length)return dondResult();
 DN.phase='pick';DN.pick=-1;DN.passed=[];DN.final=false;
 var pos=DN.queue[DN.i];
 DN.boxes=pos==='مدرب'?coachPool().slice(0,4):draw(pos,4);
 if(!DN.boxes.length)DN.boxes=pos==='مدرب'?COACH.slice(0,4):draw(pos,4);
 DN.card=((DN.cardRounds||[]).indexOf(DN.i+1)>=0)?{i:Math.floor(Math.random()*4),type:(Math.random()<0.5?'protect':'steal')}:null;
 dondRender();
}

function boxHtml(i){
 var c=DN.boxes[i],passed=DN.passed.indexOf(i)>=0;
 if(passed){
  return '<div class="dnbox passed"><div class="dncell">'+miniOf(c)+'</div><span class="tag">سيبتها</span></div>';
 }
 if(DN.phase==='reveal'&&i!==DN.pick){
  return '<div class="dnbox dead"><div class="dncell">'+miniOf(c)+'</div></div>';
 }
 return '<button class="dnbox" data-b="'+i+'"><b>?</b><small>بوكس '+(i+1)+'</small></button>';
}

function dondRender(){
 var pos=DN.queue[DN.i],f=FORMS[DN.mode];
 var done=DN.lineup.length;
 var h='<h2 style="margin:6px 0 2px">بوكسات النجوم · '+f.label+'</h2>';
 h+='<div class="dnline">'+DN.queue.map(function(p,idx){
   return '<span class="dnchip'+(idx<DN.i?' on':'')+'"'+(idx===DN.i?' style="border-color:#7ee0a0;color:#7ee0a0"':'')+'>'+(idx<DN.i?'✓ ':'')+(p==='مدرب'?'مدرب':p)+'</span>';
 }).join('')+'</div>';
 h+='<div class="sec card"><div class="sh" style="margin:0 0 6px"><h3>المركز '+(DN.i+1)+' من '+DN.queue.length+' · '+(pos==='مدرب'?'بوكس المدرب':'بوكس '+pos)+'</h3></div>';

 if(DN.phase==='pick'){
  h+='<p class="small" style="margin:0 0 4px">'+(DN.passed.length?'افتح بوكس تاني، وده هيبقى اختيارك الأخير في المركز ده.':'افتح بوكس من الأربعة، وشوف مين جواه.')+'</p>'
   +'<div class="dnrow4">'+[0,1,2,3].map(boxHtml).join('')+'</div>';
 }else if(DN.phase==='decide'){
  var c=DN.boxes[DN.pick],isCard=!!(DN.card&&DN.card.i===DN.pick);
  if(isCard){
   h+='<div class="dnbig dnflip"><div class="dnmystery"><b>?</b><span>فيه كارت خاص</span><small>اللاعب مخفي مع الكارت · تاخده تاخد الاتنين، تسيبه متاخدش حاجة</small></div></div>';
  }else{
   h+='<div class="dnbig dnflip">'+cardOf(c,true)+'</div>';
   if(c&&c.b)h+='<p class="dnnote">'+esc(c.n)+' · '+esc(c.c)+' · بيديك <b>+'+c.b+'</b> على تقييم فريقك.</p>';
   else if(c)h+='<p class="dnnote">'+esc(c.n)+' · '+esc(c.p)+' · تقييم <b>'+c.ov+'</b></p>';
  }
  h+='<div class="dnpick"><button class="btn gold" id="dnkeep">'+(c&&c.b?'خد البونص':'خلّيه يلعب')+'</button>'
   +(DN.passed.length?'':'<button class="btn s" id="dnpass">سيبه وافتح تاني</button>')+'</div>';
 }else{
  var w=DN.boxes[DN.pick];
  h+='<div class="dnbig">'+cardOf(w,true)+'</div>';
  if(DN.card&&DN.card.i===DN.pick)h+='<p class="dnnote cardnote">'+(DN.card.type==='protect'?'كارت حماية':'كارت سرقة')+' · معاك دلوقتي</p>';
  if(w&&w.b)h+='<p class="dnnote">'+esc(w.n)+' · بيديك <b>+'+w.b+'</b> بونص</p>';
  else if(w)h+='<p class="dnnote">'+esc(w.n)+' · '+esc(w.p)+' · تقييم <b>'+w.ov+'</b></p>';
  var others=[0,1,2,3].filter(function(i){return i!==DN.pick&&DN.boxes[i]});
  if(others.length){
   h+='<p class="small dnrise" style="margin:10px 0 0">اللي كان في البوكسات التانية:</p><div class="dnmiss dnrise">'
    +others.map(function(i){var o=DN.boxes[i];
      return '<div class="m">'+miniOf(o)+(o.b?'':'<div class="cap">'+esc(o.n)+' · '+o.ov+'</div>')+'</div>';
     }).join('')+'</div>';
  }
  h+='<button class="btn gold" id="dnnext" style="width:100%;margin-top:10px">كمّل</button>';
 }
 h+='</div>';

 if(done){
  h+='<div class="sec"><div class="sh"><h3>فريقك لحد دلوقتي</h3></div><div class="dnline">'
   +DN.lineup.map(function(x){return '<span class="dnchip">'+esc(x.n)+' '+x.ov+'</span>'}).join('')
   +(DN.coach?'<span class="dnchip on">'+esc(DN.coach.n)+' +'+DN.coach.b+'</span>':'')
   +'</div></div>';
 }
 shell(h);
 app.querySelectorAll('[data-b]').forEach(function(b){b.onclick=function(){dondOpen(+b.dataset.b)}});
 var k=document.getElementById('dnkeep');if(k)k.onclick=dondKeep;
 var p2=document.getElementById('dnpass');if(p2)p2.onclick=dondPass;
 var n=document.getElementById('dnnext');if(n)n.onclick=dondNext;
}

function dondOpen(i){
 if(DN.phase!=='pick'||DN.pick>=0)return;
 if(DN.passed.indexOf(i)>=0)return;
 DN.pick=i;DN.phase='decide';
 dondRender();
}

function dondPass(){
 if(DN.phase!=='decide'||DN.pick<0||DN.passed.length)return;
 if(DN.card&&DN.card.i===DN.pick)DN.card=null;
 DN.passed.push(DN.pick);
 DN.pick=-1;DN.phase='pick';
 dondRender();
}

function dondKeep(){
 if(DN.phase!=='decide'||DN.pick<0)return;
 if(DN.card&&DN.card.i===DN.pick)DN.cards.push(DN.card.type);
 DN.phase='reveal';
 dondRender();
}

function dondNext(){
 if(DN.phase!=='reveal')return;
 var c=DN.boxes[DN.pick];
 if(c){
  if(c.b){DN.coach=c;DN.used['c_'+c.n]=1}
  else{DN.lineup.push(c);DN.used[c.id]=1}
 }
 if(DN.card)DN.oppCards.push(Math.random()<0.5?'protect':'steal');
 DN.i++;
 dondRound();
}

function dondToast(t){
 var d=document.createElement('div');
 d.style.cssText='position:fixed;left:50%;bottom:26px;transform:translateX(-50%);background:#0b1a3dee;border:1.5px solid #f7c948;color:#ffe58a;font:700 13px inherit;padding:9px 16px;border-radius:999px;z-index:9999';
 d.textContent=t;document.body.appendChild(d);setTimeout(function(){d.remove()},1600);
}

function opponentTeam(myRating,mode){
 var slots=((FORMS[mode||DN.mode]||FORMS[5]).slots)||FORMS[5].slots;
 var lo=Math.max(68,myRating-10),hi=Math.min(97,myRating+8),pools={};
 function take(pos){
  if(!pools[pos]){
   var a=shuffle(DECK.filter(function(c){return c.p===pos&&c.ov>=lo&&c.ov<=hi}));
   if(a.length<3)a=a.concat(shuffle(DECK.filter(function(c){return c.p===pos})));
   pools[pos]=a;
  }
  return pools[pos].shift();
 }
 var team=slots.map(take).filter(Boolean);
 var avg=team.length?Math.round(team.reduce(function(a,c){return a+c.ov},0)/team.length):myRating;
 return {team:team,rating:avg};
}
function pickWeighted(team){
 var W={'مهاجم':6,'جناح':4,'وسط':3,'مدافع':1.5,'حارس':0};
 var pool=(team||[]).filter(function(c){return c&&!c.b&&c.p!=='حارس'});
 if(!pool.length)pool=(team||[]).filter(function(c){return c&&!c.b});
 if(!pool.length)return null;
 var tot=0,arr=pool.map(function(c){var w=W[c.p]||1;tot+=w;return {c:c,w:w}});
 var r=Math.random()*tot;
 for(var i=0;i<arr.length;i++){r-=arr[i].w;if(r<=0)return arr[i].c}
 return pool[pool.length-1];
}
function keeperOf(team){
 var pool=(team||[]).filter(function(c){return c&&!c.b});
 var g=pool.filter(function(c){return c.p==='حارس'})[0];
 return g||pool[0]||null;
}
function simMatch(myTeam,myRating,oppTeam,oppRating){
 var mins=[8,21,34,49,63,77,88],mom=[],my=0,op=0;
 var myGK=keeperOf(myTeam),opGK=keeperOf(oppTeam);
 for(var i=0;i<mins.length;i++){
  var diff=myRating-oppRating;
  var mine=Math.random()<(0.5+diff*0.022);
  var pg=(mine?0.36+diff*0.008:0.36-diff*0.008);
  pg=Math.max(0.10,Math.min(0.62,pg));
  var goal=Math.random()<pg;
  var att=pickWeighted(mine?myTeam:oppTeam);
  var gk=mine?opGK:myGK;
  var attName=att?att.n:'';
  var gkName=gk?gk.n:'';
  var txt;
  if(goal){
   my+=mine?1:0;op+=mine?0:1;
   txt='<b>'+attName+'</b> يسجل في مرمى '+gkName;
  }else{
   var saved=Math.random()<0.5;
   txt=saved?('<b>'+attName+'</b> يسددها و<b>'+gkName+'</b> ينقذها'):('<b>'+attName+'</b> تسديدة بره');
  }
  mom.push({min:mins[i],mine:mine,goal:goal,txt:txt});
 }
 return {mom:mom,my:my,op:op};
}
function strongestOf(team){var b=null;(team||[]).forEach(function(c){if(c&&!c.b&&(!b||c.ov>b.ov))b=c});return b}
function strongestUnprotected(team,shield){var b=null;(team||[]).forEach(function(c){if(c&&!c.b&&c!==shield&&(!b||c.ov>b.ov))b=c});return b}
function weakestOf(team,pos){
 var b=null;(team||[]).forEach(function(c){if(c&&!c.b&&c.p===pos&&(!b||c.ov<b.ov))b=c});
 if(!b)(team||[]).forEach(function(c){if(c&&!c.b&&(!b||c.ov<b.ov))b=c});
 return b;
}
function cardName(t){return t==='protect'?'كارت حماية':'كارت سرقة'}
function plRow(c,side,idx,sel){
 if(!c)return '';
 var pos=c.p||'';
 var sh=(side==='me')?((DN.plan&&DN.plan.protects||[]).indexOf(c)>=0):((DN.plan&&DN.plan.steals||[]).indexOf(c)>=0);
 return '<button class="dnpl'+(pos==='حارس'?' gk':'')+(sel?' sel':'')+(sh?' sh':'')+'" data-side="'+side+'" data-t="'+idx+'"><span class="pp">'+esc(pos)+'</span><b>'+esc(c.n)+'</b><i>'+(sh?(side==='me'?'في خطتك · ':'مستهدف · '):'')+c.ov+'</i></button>';
}
function teamBlock(title,team,rating,side){
 return '<div class="sec card"><div class="dntm"><b class="dnt">'+title+'</b><span>تقييم '+rating+'</span></div>'
  +'<div class="dnlist">'+team.map(function(c,i){return plRow(c,side,i,DN.use&&DN.use.side===side&&DN.use.t===i)}).join('')+'</div></div>';
}
function dondMatch(){
 var r=DN.result;if(!r)return dondMenu();
 var opp=(DN.pending&&DN.pending.opp)||opponentTeam(r.rating);
 DN.pending={opp:opp};
 if(!DN.use)DN.use={};
 if(!DN.plan)DN.plan={protects:[],steals:[]};
 recalc();
 var h='<h2 style="margin:6px 0 2px">قبل الماتش</h2>'
  +'<div class="dnvs"><div class="t"><b>فريقك</b><i>تقييم '+r.rating+'</i></div><div class="sc">VS</div><div class="t"><b>فريق الكمبيوتر</b><i>تقييم '+opp.rating+'</i></div></div>';
 h+='<div class="sec card"><div class="dntm"><b class="dnt">خطتك</b><span>'+(DN.cards.length?'معاك '+DN.cards.length+' كارت':'مفيش كروت')+'</span></div>';
 if(DN.cards.length){
  h+='<div class="dnline">'+DN.cards.map(function(t){return '<button class="dnchip cardbtn'+(DN.use.type===t?' on':'')+'" data-card="'+t+'">'+cardName(t)+'</button>'}).join('')+'</div>';
  if(DN.use.type==='protect')h+='<p class="small" style="margin:6px 0 0">دوس على لاعب من فريقك تحميه.</p>';
  else if(DN.use.type==='steal')h+='<p class="small" style="margin:6px 0 0">دوس على لاعب من فريق الكمبيوتر تحاول تسرقه.</p>';
  else h+='<p class="small" style="margin:6px 0 0">اختار كارت وبعدين اللاعب. استخدم كل اللي معاك أو سيب الباقي.</p>';
 }else h+='<p class="small" style="margin:0">مفيش كروت معاك في الماتش ده.</p>';
 h+='<p class="small" style="margin:6px 0 0;color:#9fb0d8">خطة الكمبيوتر مخفية، وهتظهر مع خطتك في نفس اللحظة قبل الماتش.</p>';
 h+='</div>';
 h+=teamBlock('فريقك',DN.lineup,r.rating,'me')+teamBlock('فريق الكمبيوتر',opp.team,opp.rating,'opp');
 h+='<button class="btn gold" id="dnconfirm" style="width:100%;margin:6px 0 6px">خلصت خطتي</button>';
 shell(h);
 app.querySelectorAll('[data-card]').forEach(function(b){b.onclick=function(){
  var t=b.getAttribute('data-card');
  DN.use=(DN.use.type===t)?{}:{type:t};
  dondMatch();
 }});
 app.querySelectorAll('[data-side]').forEach(function(b){b.onclick=function(){
  if(!DN.use.type)return;
  var side=b.getAttribute('data-side'),ix=parseInt(b.getAttribute('data-t'),10),type=DN.use.type;
  if(type==='protect'){
   if(side!=='me')return dondToast('اختار لاعب من فريقك');
   var pl=DN.lineup[ix];if(!pl)return;
   if(DN.plan.protects.indexOf(pl)>=0)return dondToast('اللاعب ده محمي في خطتك');
   DN.plan.protects.push(pl);DN.cards.splice(DN.cards.indexOf('protect'),1);
  }else{
   if(side!=='opp')return dondToast('اختار لاعب من فريق الكمبيوتر');
   var tg=opp.team[ix];if(!tg)return;
   if(DN.plan.steals.indexOf(tg)>=0)return dondToast('اللاعب ده في خطتك خلاص');
   DN.plan.steals.push(tg);DN.cards.splice(DN.cards.indexOf('steal'),1);
  }
  DN.use={};dondMatch();
 }});
 document.getElementById('dnconfirm').onclick=dondConfirm;
}
function dondConfirm(){
 var r=DN.result,opp=DN.pending.opp,lines=[],plan=DN.plan||{protects:[],steals:[]};
 var oppShields=[],oppSteals=[];
 (DN.oppCards||[]).forEach(function(t){
  if(t!=='protect')return;
  var tgt=null;(opp.team||[]).forEach(function(c){if(c&&!c.b&&oppShields.indexOf(c)<0&&(!tgt||c.ov>tgt.ov))tgt=c});
  if(tgt)oppShields.push(tgt);
 });
 (DN.oppCards||[]).forEach(function(t){
  if(t!=='steal')return;
  var tgt=null;(DN.lineup||[]).forEach(function(c){if(c&&!c.b&&plan.protects.indexOf(c)<0&&oppSteals.indexOf(c)<0&&(!tgt||c.ov>tgt.ov))tgt=c});
  if(tgt)oppSteals.push(tgt);
 });
 plan.protects.forEach(function(c){lines.push('حاميت '+c.n+'.')});
 oppShields.forEach(function(c){lines.push('الكمبيوتر حمى '+c.n+'.')});
 plan.steals.forEach(function(tg){
  if(oppShields.indexOf(tg)>=0){lines.push('محاولة سرقة فشلت، '+tg.n+' كان محمي.')}
  else{var mine=weakestOf(DN.lineup,tg.p);
   if(mine){DN.lineup[DN.lineup.indexOf(mine)]=tg;opp.team[opp.team.indexOf(tg)]=mine;lines.push('سرقت '+tg.n+'، و'+mine.n+' راح للكمبيوتر.')}
   else lines.push('مفيش لاعب في نفس المركز تعمل به التبديل.')}
 });
 oppSteals.forEach(function(tg){
  if(plan.protects.indexOf(tg)>=0){lines.push('الكمبيوتر حاول يسرق '+tg.n+' بس كان محمي.')}
  else{var theirs=weakestOf(opp.team,tg.p);
   if(theirs){DN.lineup[DN.lineup.indexOf(tg)]=theirs;opp.team[opp.team.indexOf(tg)]=theirs;lines.push('الكمبيوتر سرق '+tg.n+'، وخد مكانه '+theirs.n+'.')}
   else lines.push('الكمبيوتر حاول يسرق '+tg.n+' بس مفيش بديل عنده.')}
 });
 if(!lines.length)lines.push('محدش استخدم كارت في الماتش ده.');
 DN.cards=[];DN.oppCards=[];DN.use={};
 recalc();
 dondReveal(lines);
}
function dondReveal(lines){
 var r=DN.result,opp=DN.pending.opp;
 var h='<h2 style="margin:6px 0 2px">قبل الماتش</h2>'
  +'<div class="dnvs"><div class="t"><b>فريقك</b><i>تقييم '+r.rating+'</i></div><div class="sc">VS</div><div class="t"><b>فريق الكمبيوتر</b><i>تقييم '+opp.rating+'</i></div></div>'
  +'<div class="sec card"><div class="dntm"><b class="dnt">الكروت اتكشفت</b><span>خطتك وخطة الكمبيوتر</span></div>'
  +'<div class="dncardlog">'+(lines||[]).map(function(t){return '<div class="dnlogline">'+esc(t)+'</div>'}).join('')+'</div></div>'
  +'<button class="btn gold" id="dnkick" style="width:100%;margin:6px 0 6px">يلا نبدأ الماتش</button>';
 shell(h);
 document.getElementById('dnkick').onclick=dondKickoff;
}
function dondKickoff(){
 var r=DN.result;if(!r)return dondMenu();
 var opp=(DN.pending&&DN.pending.opp)||opponentTeam(r.rating);
 var log=[];
 var sim=simMatch(DN.lineup,r.rating,opp.team,opp.rating);
 DN.match={opp:opp,sim:sim,shown:0};
 var h='<h2 style="margin:6px 0 2px">الماتش</h2>'
  +'<div class="dnvs"><div class="t"><b>فريقك</b><i>تقييم '+r.rating+'</i></div><div class="sc" id="dnscore">0 - 0</div><div class="t"><b>فريق الكمبيوتر</b><i>تقييم '+opp.rating+'</i></div></div>'
  +'<div class="sec card" style="min-height:150px"><div id="dnmoments"><div class="dnwait">صافرة البداية…</div></div></div>'
  +'<div id="dnmatchout"></div>';
 shell(h);
 DN.matchToken=(DN.matchToken||0)+1;
 var tok=DN.matchToken;
 var box=document.getElementById('dnmoments');
 box.innerHTML='';
 if(log&&log.length)box.insertAdjacentHTML('beforeend','<div class="dncardlog">'+log.map(function(t){return '<div class="dnlogline">'+esc(t)+'</div>'}).join('')+'</div>');
 var i=0;
 function step(){
  if(DN.matchToken!==tok)return;
  if(i>=sim.mom.length){finishMatch();return}
  var m=sim.mom[i];
  var cls=m.goal?(m.mine?'dnmom goal':'dnmom against'):'dnmom';
  box.insertAdjacentHTML('beforeend','<div class="'+cls+'"><span style="opacity:.75">د '+m.min+'</span> · '+m.txt+'</div>');
  var sc=document.getElementById('dnscore');
  if(sc)sc.textContent=sim.my+' - '+sim.op;
  i++;
  setTimeout(step,700);
 }
 function finishMatch(){
  if(DN.matchToken!==tok)return;
  var win=sim.my>sim.op,draw=sim.my===sim.op;
  var pts=(win?14:draw?8:4)+Math.max(0,Math.min(5,Math.round((r.rating-(FORMS[DN.mode].target))/2)));
  try{addScore(pts)}catch(e){}
  try{confetti(win)}catch(e){}
  var out=document.getElementById('dnmatchout');
  if(!out)return;
  out.innerHTML='<div class="dnrate"><b>'+sim.my+' - '+sim.op+'</b><span>'+(win?'فوز':draw?'تعادل':'خسارة')+'<br>النتيجة النهائية</span></div>'
   +'<p class="c" style="margin:0 0 4px">'+(win?'كسبت الماتش. فريقك كان أقوى في اللحظات الكبيرة.':draw?'تعادل مثير، الفرص كانت متقاربة.':'خسرت بس الفريق كان قريب. غيّر اختياراتك وجرب تاني.')+'</p>'
   +'<div class="sec card"><div class="small" style="margin:0">نقطتك: <b>'+pts+'</b> '+(win?'(فوز ١٤)':draw?'(تعادل ٨)':'(خسارة ٤)')+' + بونص التقييم</div></div>'
   +'<button class="btn gold" id="dnagain" style="width:100%">العب تاني</button>'
   +'<button class="btn s" id="dnmodes" style="width:100%">غيّر حجم الملعب</button>'
   +'<button class="btn s" id="dnhome" style="width:100%">القايمة الرئيسية</button>';
  document.getElementById('dnagain').onclick=function(){dondStart(DN.mode)};
  document.getElementById('dnmodes').onclick=dondMenu;
  document.getElementById('dnhome').onclick=home;
 }
 setTimeout(step,600);
}

function dondResult(){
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
  +'<p class="c" style="margin:0 0 4px">'+(ok?'عدّيت الهدف ('+f.target+'). فريق محترم!':'الهدف كان '+f.target+'. قرّب تاني وجرب.')+'</p>'
  +'<div class="sec"><div class="sh"><h3>التشكيل</h3></div><div class="dnline2">'
  +players.map(function(c){return '<span class="dnchip">'+esc(c.n)+' · '+esc(c.p)+' '+c.ov+'</span>'}).join('')
  +(DN.coach?'<span class="dnchip on full">'+esc(DN.coach.n)+' · مدرب +'+DN.coach.b+'</span>':'')
  +'</div><div class="small">مجموع اللاعبين '+sum+' · المتوسط '+avg+(bonus?' · بونص المدرب +'+bonus:'')+'</div></div>'
  +'<button class="btn gold" id="dnmatch" style="width:100%">العب الماتش</button>'
  +'<div class="small" style="text-align:center;margin:8px 0 0;color:#9fb0d8">فريق الكمبيوتر هيلعب ضدك بنفس التقييم تقريباً</div>'
  +'<button class="btn s" id="dnagain" style="width:100%">غيّر فريقك</button>'
  +'<button class="btn s" id="dnmodes" style="width:100%">غيّر حجم الملعب</button>'
  +'<button class="btn s" id="dnhome" style="width:100%">القايمة الرئيسية</button>';
 DN.result={rating:rating,avg:avg,bonus:bonus,sum:sum,pts:pts,ok:ok};
 shell(h);
 document.getElementById('dnmatch').onclick=dondMatch;
 document.getElementById('dnagain').onclick=function(){dondStart(DN.mode)};
 document.getElementById('dnmodes').onclick=dondMenu;
 document.getElementById('dnhome').onclick=home;
}

window.dondMenu=dondMenu;window.dondMatch=dondMatch;window.dondStart=dondStart;window.__DN=DN;
function newGameTile(){
 var g=document.getElementById('g6');
 if(!g||g.getAttribute('data-newg'))return;
 g.setAttribute('data-newg','1');
 g.style.position='relative';g.style.border='2px solid #f7c948';
 g.style.boxShadow='0 0 0 3px #f7c94833,0 10px 22px #f7c94822';g.style.paddingTop='14px';
 var sp=document.createElement('span');
 sp.textContent='لعبة جديدة';
 sp.style.cssText='position:absolute;top:5px;left:50%;transform:translateX(-50%);background:linear-gradient(180deg,#ffe58a,#f7c948);color:#0b1a3d;font:800 10px inherit;padding:2px 9px;border-radius:999px;white-space:nowrap;box-shadow:0 3px 8px #0007';
 g.appendChild(sp);
 var p=g.parentNode;
 if(p&&p.firstElementChild!==g)p.insertBefore(g,p.firstElementChild);
}
try{new MutationObserver(newGameTile).observe(document.documentElement,{childList:true,subtree:true})}catch(e){}
try{document.addEventListener('DOMContentLoaded',newGameTile)}catch(e){}
setTimeout(newGameTile,500);setTimeout(newGameTile,1500);
})();
