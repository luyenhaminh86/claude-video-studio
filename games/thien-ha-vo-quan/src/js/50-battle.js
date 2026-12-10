// Màn hình trận đấu: phát lại nhật ký trận theo thời gian, có tốc độ x1/x2/x4 và bỏ qua
const BW=160,BH=144;
const FXC={kiem:'#bfe3ff',dao:'#ff9a5a',con:'#e2b06a',quyen:'#ffe07a',am:'#d8e2ec',y:'#8ef0b0'};
const B={on:false};
function battleBg(bg,H=BH){const c=document.createElement('canvas');c.width=BW;c.height=H;const x=c.getContext('2d');
 const g=x.createLinearGradient(0,0,0,70);g.addColorStop(0,bg.sky[0]);g.addColorStop(1,bg.sky[1]);x.fillStyle=g;x.fillRect(0,0,BW,70);
 for(let i=0;i<BW;i++){const h=26+Math.sin(i*.05)*10+Math.sin(i*.13+2)*4;rr(x,i,66-h,1,h,bg.far)}
 for(let i=0;i<BW;i++){const h=12+Math.sin(i*.08+1)*6+Math.sin(i*.21)*3;rr(x,i,70-h,1,h,bg.near)}
 rr(x,0,62,BW,H-62,bg.gr);speck(x,0,64,BW,H-64,bg.gr2,(H-64)*6,11);speck(x,0,64,BW,H-64,shade(bg.gr,.12),(H-64)*2.5,12);
 rr(x,0,62,BW,2,shade(bg.gr,-.15));return c}
function playBattle(o){const res=sim(o.A,o.B,o.seed||Math.floor(Math.random()*1e9),o.oa,o.ob);
 const el=document.getElementById('battle');el.className='';
 el.innerHTML=`<div class="bt-top"><div><b>${esc(o.title)}</b><small>${esc(o.sub||'')}</small></div><div class="seg" id="bspd">${[1,2,4].map(v=>`<button data-sp="${v}" class="${S.opt.spd===v?'on':''}">x${v}</button>`).join('')}</div></div>
 <div class="bt-stage"><canvas id="bcv"></canvas></div><div class="bt-teams" id="bteams"></div>
 <div class="bt-bot"><button class="btn ghost" id="bskip">Bỏ qua ⏭</button></div><div id="bres"></div>`;
 const COLX={T:60,C:40,H:20},cnt={},tot={};res.init.forEach(u=>{const k=u.side+u.role;tot[k]=(tot[k]||0)+1});
 const U=res.init.map((u,i)=>{const k=u.side+u.role,j=cnt[k]=(cnt[k]||0)+1,n=tot[k],y=Math.round(104+(j-(n+1)/2)*(n>2?26:34)),x0=COLX[u.role]+(j%2?0:-5);return{...u,i0:i,x:u.side?BW-x0:x0,y,hp:u.max,en:u.en,dead:false,dx:0,dy:0,fl:0,pose:'idle',sh:0,alpha:1}});
 Object.assign(B,{on:true,dy:0,res,U,q:res.log.slice(),cur:null,ct:0,fx:[],txt:[],banner:null,done:false,fin:false,o,t:0,shake:0});
 el.querySelector('#bspd').onclick=e=>{const b=e.target.closest('[data-sp]');if(!b)return;S.opt.spd=+b.dataset.sp;el.querySelectorAll('#bspd button').forEach(x=>x.classList.toggle('on',x===b))};
 el.querySelector('#bskip').onclick=()=>{B.q=[];B.cur=null;finishBattle()};
 teamBars();const cv=el.querySelector('#bcv');B.cv=cv;bResize();B.lt=0;sfx('start');requestAnimationFrame(bFrame)}
function bResize(){const cv=B.cv;if(!cv)return;const r=cv.parentElement.getBoundingClientRect(),dpr=Math.min(3,window.devicePixelRatio||1);
 cv.width=Math.round(r.width*dpr);cv.height=Math.round(r.height*dpr);cv.style.width=r.width+'px';cv.style.height=r.height+'px';
 const k=Math.min(cv.width/BW,cv.height/100);B.k=k;B.ox=Math.round((cv.width-BW*k)/2);const H=Math.max(110,Math.ceil(cv.height/k));B.H=H;B.oy=0;
 B.bg=battleBg(B.o.bg||REG[0].bg,H);const dy=Math.round(62+(H-62)*.46)-104,d=dy-(B.dy||0);B.dy=dy;for(const u of B.U||[])u.y+=d}
function teamBars(){const el=document.getElementById('bteams');if(!el)return;const side=s=>B.U.filter(u=>u.side===s).map(u=>`<div class="tb ${u.dead?'dead':''}" data-u="${u.i0}">
  <span class="nm" style="color:${RAR[u.r].c}">${esc(u.n)}</span><span class="bar hp"><i style="width:${u.hp/u.max*100}%"></i></span><span class="bar en"><i style="width:${u.en}%"></i></span></div>`).join('');
 el.innerHTML=`<div class="tcol">${side(0)}</div><div class="tcol r">${side(1)}</div>`}
function updBars(){for(const u of B.U){const e=document.querySelector(`#bteams [data-u="${u.i0}"]`);if(!e)continue;e.classList.toggle('dead',u.dead);
 e.querySelector('.hp i').style.width=(u.hp/u.max*100)+'%';e.querySelector('.en i').style.width=u.en+'%'}}
function bTxt(u,s,c,big){B.txt.push({x:u.x+rnd(-4,4),y:u.y-30,s,c,t:0,big})}
function startEv(ev){B.cur=ev;B.ct=0;B.hitDone=false;const u=B.U[ev.u];
 for(const p of ev.pre||[]){const t=B.U[p.t];t.hp=Math.max(0,t.hp-p.d);bTxt(t,'-'+p.d,'#c58cff')}
 if(ev.reg){u.hp=Math.min(u.max,u.hp+ev.reg)}
 if(ev.k==='sk'){const A=ART[ev.sk];B.banner={s:A.n,c:TIERC[A.t],t:0,side:u.side};sfx('skill')}
 if(ev.k==='stun')bTxt(u,'Choáng','#f6c84a');
 if(ev.k==='die'){u.dead=true;sfx('die')}
 ev.dur=(ev.k==='sk'?1.15:ev.k==='atk'?.62:.4);updBars()}
function applyHits(ev){const u=B.U[ev.u];
 for(const h of ev.hits){const t=B.U[h.t];if(h.dg){bTxt(t,'Né','#cfe3ff');t.dx=t.side?6:-6;continue}
  t.hp=h.hp;t.fl=.25;t.sh=.25;bTxt(t,(h.cr?'✦':'')+h.d,h.cr?'#ffd84a':'#fff',h.cr);
  if(h.st==='stun')bTxt(t,'Choáng','#f6c84a');if(h.st==='brk')bTxt(t,'Phá thủ','#ff8a6a');if(h.st==='dot')bTxt(t,'Trúng độc','#c58cff');
  if(h.k){t.dead=true}B.fx.push({k:'slash',x:t.x,y:t.y-12,t:0,c:FXC[u.wty]||'#fff',big:ev.k==='sk',dir:u.side?-1:1})}
 for(const h of ev.heal||[]){const t=B.U[h.t];t.hp=h.hp;bTxt(t,'+'+h.h,'#8ef0b0');for(let i=0;i<6;i++)B.fx.push({k:'spark',x:t.x+rnd(-8,8),y:t.y-rnd(0,20),t:-i*.05,c:'#8ef0b0'})}
 if(ev.hits.some(h=>!h.dg))sfx(ev.k==='sk'?'big':'hit');if(ev.hits.some(h=>h.k))sfx('die');
 if(ev.k==='sk'&&ART[ev.sk].k==='all')B.shake=.3;u.en=ev.en;updBars()}
function bFrame(ts){if(!B.on)return;requestAnimationFrame(bFrame);const dt=Math.min(.05,(ts-(B.lt||ts))/1000)*(S.opt.spd||1);B.lt=ts;B.t+=dt;
 if(!B.done){if(!B.cur){if(B.q.length)startEv(B.q.shift());else{B.done=true;setTimeout(finishBattle,500/(S.opt.spd||1))}}
  else{const ev=B.cur;B.ct+=dt;const u=B.U[ev.u],p=B.ct/ev.dur;
   if(ev.k==='atk'||ev.k==='sk'){const A=ev.k==='sk'?ART[ev.sk]:null,ranged=u.wty==='am'||(A&&(A.k==='heal'||A.k==='healall'));
    const tgt=ev.hits[0]?B.U[ev.hits[0].t]:null,mid=A&&A.k==='all';
    const tx=ranged||!tgt?u.x+(u.side?-10:10):mid?BW/2+(u.side?12:-12):tgt.x+(u.side?18:-18),ty=ranged||!tgt||mid?u.y:tgt.y;
    const k=p<.35?p/.35:p<.6?1:1-(p-.6)/.4,e=k*k*(3-2*k);u.dx=(tx-u.x)*e;u.dy=(ty-u.y)*e;u.pose=p>.25&&p<.7?'atk':'idle';
    if(ranged&&tgt&&p>.2&&p<.45&&!ev.proj){ev.proj=1;B.fx.push({k:'proj',x:u.x,y:u.y-12,x2:tgt.x,y2:tgt.y-12,t:0,c:FXC[u.wty]})}
    if(!B.hitDone&&p>=.42){B.hitDone=true;applyHits(ev)}}
   if(B.ct>=ev.dur){u.dx=0;u.dy=0;u.pose='idle';if(!B.hitDone)applyHits(ev);B.cur=null}}}
 bDraw(dt)}
function bDraw(dt){const cv=B.cv;if(!cv||!cv.isConnected){B.on=false;return}const c=cv.getContext('2d');c.setTransform(1,0,0,1,0,0);c.imageSmoothingEnabled=false;
 const k=B.k;let sx=0;if(B.shake>0){B.shake-=dt;sx=rnd(-2,2)}
 c.setTransform(k,0,0,k,B.ox+sx*k,B.oy);c.drawImage(B.bg,0,0);
 const list=B.U.slice().sort((a,b)=>a.y-b.y);
 for(const u of list){u.fl=Math.max(0,u.fl-dt);u.sh=Math.max(0,u.sh-dt);if(Math.abs(u.dx)>0&&B.cur&&B.U[B.cur.u]!==u)u.dx*=.85;
  if(u.dead){u.alpha=Math.max(.0,u.alpha-dt*1.5)}if(u.alpha<=0)continue;
  const sc=u.boss?1.25:1,spr=sprite(u.lk,u.fl>0?'hit':u.pose,Math.floor(B.t*2)+u.i0,u.wty,1,u.side===1);
  const X=u.x+u.dx+(u.sh>0?rnd(-1,1):0),Y=u.y+u.dy;c.globalAlpha=u.alpha;
  c.fillStyle='rgba(0,0,0,.25)';c.beginPath();c.ellipse(X,Y+1,8*sc,2.5,0,0,7);c.fill();
  const bob=u.pose==='idle'&&!u.dead?Math.round(Math.sin(B.t*3+u.i0)*.6):0;
  c.drawImage(spr,Math.round(X-12*sc),Math.round(Y-25*sc+bob),24*sc,26*sc);
  if(u.fl>0){c.globalCompositeOperation='lighter';c.globalAlpha=u.fl*2;c.drawImage(spr,Math.round(X-12*sc),Math.round(Y-25*sc),24*sc,26*sc);c.globalCompositeOperation='source-over'}
  if(B.cur&&B.cur.k==='sk'&&B.U[B.cur.u]===u){c.globalAlpha=.35+.25*Math.sin(B.t*20);c.strokeStyle=TIERC[ART[B.cur.sk].t];c.lineWidth=1;c.beginPath();c.ellipse(X,Y,11,3.5,0,0,7);c.stroke()}
  c.globalAlpha=u.alpha;const w=18,hy=Y-29*sc;c.fillStyle='rgba(0,0,0,.6)';c.fillRect(X-w/2,hy,w,2);c.fillStyle=u.side?'#e0584a':'#62c29e';c.fillRect(X-w/2,hy,w*u.hp/u.max,2);
  c.fillStyle='#6fb8ff';c.fillRect(X-w/2,hy+2,w*u.en/100,1);c.globalAlpha=1}
 for(const f of B.fx){f.t+=dt;if(f.t<0)continue;
  if(f.k==='slash'){const a=1-f.t/.3;if(a<=0)continue;c.globalAlpha=a;c.strokeStyle=f.c;c.lineWidth=f.big?2:1.2;c.beginPath();const r=f.big?12:8;c.arc(f.x-f.dir*2,f.y,r,-1.2+f.t*4,.6+f.t*4);c.stroke();
   if(f.big){c.beginPath();c.arc(f.x,f.y,r*(1+f.t*3),0,7);c.stroke()}c.globalAlpha=1}
  else if(f.k==='spark'){const a=1-f.t/.6;if(a<=0)continue;c.globalAlpha=a;c.fillStyle=f.c;c.fillRect(f.x,f.y-f.t*20,1.5,1.5);c.globalAlpha=1}
  else if(f.k==='proj'){const p=f.t/.18;if(p>1)continue;c.fillStyle=f.c;c.fillRect(f.x+(f.x2-f.x)*p-1,f.y+(f.y2-f.y)*p-1,3,2)}}
 B.fx=B.fx.filter(f=>f.t<.7);
 c.textAlign='center';c.textBaseline='middle';
 for(const t of B.txt){t.t+=dt;const a=clamp(1.2-t.t,0,1);c.globalAlpha=a;c.font=`800 ${t.big?10:8}px system-ui,sans-serif`;c.lineWidth=2;c.strokeStyle='rgba(0,0,0,.75)';
  const y=t.y-t.t*14;c.strokeText(t.s,t.x,y);c.fillStyle=t.c;c.fillText(t.s,t.x,y);c.globalAlpha=1}
 B.txt=B.txt.filter(t=>t.t<1.2);
 if(B.banner){const b=B.banner;b.t+=dt;const a=clamp(Math.min(b.t*6,(1.3-b.t)*4),0,1);if(a>0){c.globalAlpha=a;const y=14,x=BW/2;
  c.fillStyle='rgba(10,8,14,.72)';c.fillRect(x-58,y-8,116,16);c.fillStyle=b.c;c.fillRect(x-58,y-8,2,16);c.font='800 9px system-ui,sans-serif';c.fillStyle=b.c;c.fillText(b.s,x,y+.5);c.globalAlpha=1}else if(b.t>1)B.banner=null}}
function finishBattle(){if(!B.on||B.fin)return;B.fin=true;const r=B.res;
 r.end.forEach((e,i)=>{const u=B.U[i];u.hp=e.hp;u.dead=e.dead;if(u.dead)u.alpha=0});updBars();sfx(r.win?'win':'lose');
 const html=B.o.onEnd?B.o.onEnd(r):'';const el=document.getElementById('bres');
 el.innerHTML=`<div class="bres ${r.win?'win':'lose'}"><h2>${r.win?'Đại thắng':'Thất bại'}</h2><div class="rw">${html||''}</div>
 <div class="row">${B.o.next&&r.win?`<button class="btn ghost" id="bnext">${esc(B.o.nextLabel||'Đánh tiếp')}</button>`:''}<button class="btn" id="bok">Trở về</button></div></div>`;
 document.getElementById('bskip').style.visibility='hidden';
 el.querySelector('#bok').onclick=closeBattle;const nx=el.querySelector('#bnext');if(nx)nx.onclick=()=>{closeBattle();B.o.next()}}
function closeBattle(){B.on=false;B.fin=false;const el=document.getElementById('battle');el.className='hide';el.innerHTML='';render()}
