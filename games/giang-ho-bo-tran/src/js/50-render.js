/* ---- AUDIO ---- */
const W=320,H=180;
let AC=null;
function tone(f,d=.08,type='square',v=.035){if(!S.snd)return;try{AC=AC||new(window.AudioContext||window.webkitAudioContext)();const o=AC.createOscillator(),g=AC.createGain();o.type=type;o.frequency.value=f;g.gain.value=v;g.gain.exponentialRampToValueAtTime(.0001,AC.currentTime+d);o.connect(g).connect(AC.destination);o.start();o.stop(AC.currentTime+d)}catch(e){}}

/* ---- MAIN CANVAS ---- */
const cv=document.getElementById('cv'),ctx=cv.getContext('2d');
/* TXS: phóng to chữ trên canvas khi màn hình hẹp (điện thoại) để vẫn đọc được số sát thương, tên chiêu. */
let TXS=1;
function fit(){const r=cv.getBoundingClientRect();TXS=clamp(560/Math.max(1,r.width),1,1.55);const d=window.devicePixelRatio||1;cv.width=Math.max(320,Math.round(r.width*d));cv.height=Math.round(cv.width*9/16);const k=cv.width/W;ctx.setTransform(k,0,0,k,0,0);ctx.imageSmoothingEnabled=false}
const fitObs=new ResizeObserver(fit);fitObs.observe(cv);
const hex=h=>[1,3,5].map(i=>parseInt(h.slice(i,i+2),16));
const mix=(a,b,t)=>{const A=hex(a),B=hex(b);return'rgb('+A.map((v,i)=>Math.round(v+(B[i]-v)*t)).join(',')+')'};
let FL=[],PT=[],shake=0,B=null,T=0,CAMP=[];
function float(u,txt,col){const k=FL.filter(f=>f.u===u&&f.t<.3).length;FL.push({u,x:u.x+(Math.random()-.5)*8,y:u.y-16*u.sc-8-k*9,txt,col,t:0})}
function burst(u,col,n){for(let i=0;i<n;i++)PT.push({x:u.x,y:u.y-8*u.sc,vx:(Math.random()-.5)*60,vy:-Math.random()*50-10,t:0,col})}
function say(u,t){FL.push({u:null,x:u.x,y:u.y-16*u.sc-18,txt:t,col:CLS[u.cls].col,t:-.35,big:1})}
Object.assign(HOOK,{float,burst,say,tone,shake:v=>{shake=v}});
function bg(ci){const c=CH[ci];
 for(let i=0;i<8;i++){ctx.fillStyle=mix(c.sky[0],c.sky[1],i/7);ctx.fillRect(0,i*11,W,11)}
 ctx.fillStyle=c.sun||(ci===2||ci===6?'#e8e0c8':'#fff6d8');ctx.fillRect(250,14,14,14);ctx.fillRect(248,16,18,10);
 ctx.fillStyle=c.hill;for(let x=0;x<W;x+=2){const h=26+Math.sin(x*.03+ci)*10+Math.sin(x*.011)*8;ctx.fillRect(x,Math.round(84-h),2,Math.round(h))}
 ctx.fillStyle=c.hill2;for(let x=0;x<W;x+=2){const h=12+Math.sin(x*.05+2+ci)*6+Math.sin(x*.017)*5;ctx.fillRect(x,Math.round(84-h),2,Math.round(h))}
 deco(c.deco);ctx.fillStyle=c.gr;ctx.fillRect(0,84,W,H-84);ctx.fillStyle=c.g2;
 for(let y=88;y<H;y+=7)for(let x=(y*13)%17;x<W;x+=19)ctx.fillRect(x,y,4,1);
 ctx.fillStyle='#0002';ctx.fillRect(0,84,W,2)}
function deco(d){
 if(d==='bamboo'){for(let i=0;i<11;i++){const x=i*31+6+(i%3)*4;if(x>140&&x<180)continue;ctx.fillStyle='#3f7a3a';ctx.fillRect(x,0,3,84);ctx.fillStyle='#7fb86a';for(let y=8+i*3%9;y<84;y+=13)ctx.fillRect(x-1,y,5,1);ctx.fillStyle='#4f9a48';ctx.fillRect(x+3,14+i*5%20,6,2);ctx.fillRect(x-6,30+i*7%25,6,2)}}
 if(d==='fence'){for(let x=0;x<W;x+=6){ctx.fillStyle=x%12?'#6e4a2a':'#5a3a20';ctx.fillRect(x,62,5,22);ctx.fillRect(x+1,60,3,2);ctx.fillRect(x+2,58,1,2)}ctx.fillStyle='#3a2414';ctx.fillRect(0,68,W,2);ctx.fillRect(0,78,W,2);ctx.fillStyle='#c8402e';ctx.fillRect(40,40,8,6);ctx.fillRect(38,40,2,22)}
 if(d==='rocks'){ctx.fillStyle='#120e20';for(let i=0;i<7;i++){const x=i*48+10,h=30+(i*17)%28;for(let s=0;s<h;s+=4){const w=Math.max(2,14-s/3);ctx.fillRect(x-w/2,84-s-4,w,4)}}ctx.fillStyle='#b04aff';for(let i=0;i<4;i++)if(Math.sin(T*2+i)>.2){ctx.fillRect(30+i*80,70,1,1);ctx.fillRect(33+i*80,70,1,1)}}
 if(d==='reeds'){ctx.fillStyle='#4a90a8';ctx.fillRect(0,66,W,18);ctx.fillStyle='#8ac8d8';for(let i=0;i<24;i++){const x=(i*41+T*8)%W;ctx.fillRect(Math.round(x),68+(i*7)%14,6,1)}
  ctx.fillStyle='#3a2a1a';ctx.fillRect(60,62,34,4);ctx.fillRect(64,66,26,2);ctx.fillStyle='#d8c8a0';ctx.fillRect(74,46,1,16);ctx.fillRect(75,48,10,10);
  for(let i=0;i<14;i++){const x=i*23+4;if(x>140&&x<180)continue;ctx.fillStyle='#6a8a3a';ctx.fillRect(x,60+(i%3)*3,1,24);ctx.fillRect(x+3,63,1,21);ctx.fillStyle='#a07a40';ctx.fillRect(x,58+(i%3)*3,1,3)}
  ctx.fillStyle='#e8a0b0';for(let i=0;i<5;i++)ctx.fillRect(20+i*64,30+(i%2)*6,2,2)}
 if(d==='dunes'){ctx.fillStyle='#d8a060';for(let x=0;x<W;x+=2){const h=10+Math.sin(x*.04)*6;ctx.fillRect(x,Math.round(84-h),2,Math.round(h))}
  ctx.fillStyle='#a88050';[[30,28],[46,20],[230,34],[248,24],[300,30]].forEach(([x,h])=>{ctx.fillRect(x,84-h,6,h);ctx.fillRect(x-1,84-h,8,2)});ctx.fillRect(30,52,22,3);
  ctx.fillStyle='#fff6';for(let i=0;i<6;i++){const y=60+i*4,o=Math.sin(T*3+i)*3;ctx.fillRect(100+o,y,60,1)}}
 if(d==='palace'){ctx.fillStyle='#8a1a1a';ctx.fillRect(0,58,W,26);ctx.fillStyle='#e0b030';ctx.fillRect(0,54,W,4);ctx.fillStyle='#b08020';for(let x=0;x<W;x+=4)ctx.fillRect(x,57,2,1);
  ctx.fillStyle='#6a1010';ctx.fillRect(120,44,80,40);ctx.fillStyle='#e0b030';ctx.fillRect(112,38,96,6);ctx.fillRect(126,30,68,6);ctx.fillRect(108,36,4,2);ctx.fillRect(208,36,4,2);
  ctx.fillStyle='#2a0a0a';ctx.fillRect(148,62,24,22);ctx.fillStyle='#ffd84a';for(let i=0;i<4;i++){const a=.5+.5*Math.sin(T*3+i);ctx.globalAlpha=a;ctx.fillRect(30+i*80,62,4,6);ctx.globalAlpha=1}}
 if(d==='flames'){ctx.fillStyle='#120408';ctx.fillRect(130,30,60,54);ctx.fillRect(122,26,76,5);ctx.fillRect(140,18,40,8);ctx.fillRect(156,10,8,8);
  for(let i=0;i<6;i++){const x=i*58+12;if(x>110&&x<200)continue;ctx.fillStyle='#3a1010';ctx.fillRect(x,70,6,14);for(let k=0;k<6;k++){const f=Math.sin(T*9+i*3+k)*.5+.5;ctx.fillStyle=k<2?'#ffe060':k<4?'#ff8a2a':'#d02a1a';ctx.fillRect(x+1+Math.round(Math.sin(T*7+k+i)),68-k*2-Math.round(f*2),4-(k>>1),2)}}
  ctx.fillStyle='#ff4a4a';for(let i=0;i<12;i++){const x=(i*29+T*6)%W,y=84-((i*17+T*20)%70);ctx.globalAlpha=.6;ctx.fillRect(Math.round(x),Math.round(y),1,1)}ctx.globalAlpha=1}
 if(d==='pine'){for(let i=0;i<9;i++){const x=i*38+12;if(x>140&&x<180)continue;for(let s=0;s<5;s++){const w=4+s*3;ctx.fillStyle='#2f5a4a';ctx.fillRect(x-w/2,52+s*6,w,6);ctx.fillStyle='#f4f8ff';ctx.fillRect(x-w/2,52+s*6,w,2)}ctx.fillStyle='#5a3a2a';ctx.fillRect(x-1,82,3,2)}}}
function snow(){ctx.fillStyle='#fff';for(let i=0;i<40;i++){const x=(i*53+T*12)%W,y=(i*37+T*(18+i%5*4))%H;ctx.fillRect(Math.round(x),Math.round(y),1,1)}}
function drawU(u){const sc=u.sc,w=16*sc;let a=1;if(u.dead){a=Math.max(0,1-Math.max(0,u.dt-.35)*1.6);if(a<=0)return}
 const bob=0,x=Math.round(u.x+u.ox),y=Math.round(u.y+bob);
 ctx.globalAlpha=a*.3;ctx.fillStyle='#000';ctx.fillRect(x-6*sc,u.y-1,12*sc,2);ctx.globalAlpha=a;
 if(u.sh>0){ctx.globalAlpha=a*(.25+.1*Math.sin(T*6));ctx.fillStyle='#9ad8ff';ctx.fillRect(x-7*sc,y-w-1,14*sc,w+2);ctx.globalAlpha=a}
 const atk=B&&B.act&&B.act.u===u&&B.act.t<B.act.dur*.75,fr=u.dead||u.hk>0?3:atk?2:(Math.floor(T*2.2+u.slot*.7)%2),sp=spr(u.look,u.mask,fr);
 ctx.save();ctx.translate(x,y-w);if(u.side==='e')ctx.scale(-1,1);
 if(u.dead){const k=Math.min(1,u.dt*4);ctx.translate(0,w);ctx.rotate(-k*Math.PI/2);ctx.translate(0,-w)}
 ctx.drawImage(u.fl>0?sp.w:sp.c,-w/2,0,w,w);ctx.restore();
 if(u.frz){ctx.globalAlpha=.45;ctx.fillStyle='#a8e0ff';ctx.fillRect(x-5*sc,y-w+2,10*sc,w-2);ctx.globalAlpha=a}
 if(u.stun){ctx.fillStyle='#ffd84a';for(let i=0;i<3;i++){const an=T*5+i*2.1;ctx.fillRect(Math.round(x+Math.cos(an)*7)-1,Math.round(y-w+2+Math.sin(an)*2),2,2)}}
 if(u.poison&&Math.random()<.05)PT.push({x:x+(Math.random()-.5)*10,y:y-w/2,vx:0,vy:-20,t:0,col:'#9be05a'});
 if(B&&!u.dead){const bw=u.boss?36:22,bx=x-bw/2,by=y-w-7;ctx.fillStyle='#000';ctx.fillRect(bx-1,by-1,bw+2,6);ctx.fillStyle='#4a1a1a';ctx.fillRect(bx,by,bw,2);
  ctx.fillStyle=u.side==='a'?'#5fd068':'#e04a3a';ctx.fillRect(bx,by,Math.ceil(bw*u.hp/u.mhp),2);
  if(u.sh>0){ctx.fillStyle='#cfefff';ctx.fillRect(bx,by,Math.min(bw,Math.ceil(bw*u.sh/u.mhp)),1)}
  ctx.fillStyle='#4aa8ff';ctx.fillRect(bx,by+3,Math.floor(bw*u.mp/100),1);statusIcons(u,x,by-8)}
 ctx.globalAlpha=1}
function camp(){const x=184,y=150;ctx.fillStyle='#5a3a20';ctx.fillRect(x-8,y,16,3);ctx.fillRect(x-6,y-2,12,2);
 const f=Math.floor(T*8)%3;ctx.fillStyle='#ffb04a';[[28,6],[20,12],[12,18]].forEach(([w,h])=>{ctx.globalAlpha=.07+.02*f;ctx.fillRect(x-w,y-h+4,w*2,h*2-6)});ctx.globalAlpha=1;
 ctx.fillStyle='#e8452c';ctx.fillRect(x-4,y-8+f%2,8,8-f%2);ctx.fillStyle='#ffb04a';ctx.fillRect(x-2,y-11+f,4,10-f);ctx.fillStyle='#fff3a0';ctx.fillRect(x-1,y-5,2,4);
 ctx.fillStyle='#c8402e';for(let s=0;s<30;s+=3){const w=2+s*1.4;ctx.fillRect(Math.round(272-w/2),88+s,Math.round(w),3)}ctx.fillStyle='#2a1a14';ctx.fillRect(268,108,8,10);
 ctx.fillStyle='#6e4a2a';ctx.fillRect(214,112,2,12);ctx.fillStyle='#e8d6a8';ctx.fillRect(206,106,18,7);ctx.fillStyle='#3a2414';ctx.fillRect(208,108,14,1);ctx.fillRect(208,110,10,1)}
function campUnits(){CAMP=S.team.map((id,slot)=>id?unit('a',slot,full(id),lookOf(id),false,HD[id].n,HD[id].c,false,id):null).filter(Boolean)}
function text(s,x,y,size,col,al='center'){size=Math.round(size*TXS);ctx.font=`bold ${size}px system-ui,sans-serif`;ctx.textAlign=al;ctx.lineWidth=Math.max(2,size/4);ctx.lineJoin='round';ctx.strokeStyle='#000';ctx.strokeText(s,x,y);ctx.fillStyle=col;ctx.fillText(s,x,y)}
function draw(){ctx.save();if(shake>0)ctx.translate(Math.round((Math.random()-.5)*shake*4),0);
 const ci=B?B.ci:Math.min(CH.length-1,Math.floor(Math.max(0,S.cleared+1)/6));bg(ci);if(!B)camp();
 (B?B.units:CAMP).slice().sort((a,b)=>a.y-b.y).forEach(drawU);
 if(B&&B.act&&B.act.pj&&B.act.t<B.act.dur*.5){const A=B.act,k=A.t/(A.dur*.5);ctx.fillStyle=A.heal?'#7dff9a':A.ty==='nc'?'#b8e8ff':(HD[A.u.id]?HD[A.u.id].w:'#ddd');
  A.tg.forEach(v=>{const px=A.u.x+(v.x-A.u.x)*k,py=A.u.y-8*A.u.sc+(v.y-A.u.y)*k-Math.sin(k*Math.PI)*12;ctx.fillRect(Math.round(px),Math.round(py),A.heal?2:4,2)})}
 PT.forEach(p=>{ctx.fillStyle=p.col;ctx.fillRect(Math.round(p.x),Math.round(p.y),2,2)});
 if(B)drawVfx();
 FL.forEach(f=>{ctx.globalAlpha=Math.max(0,Math.min(1,2-f.t*2));text(f.txt,f.x,Math.round(f.y-f.t*18),f.big?10:8,f.col);ctx.globalAlpha=1});
 if(ci===3)snow();ctx.restore();
 if(B){const hy=Math.round(4+8*TXS);text(B.title,6,hy,8,'#fff6d8','left');text(`${Math.max(0,Math.ceil(B.limit-B.time))}s`,W-6,hy,8,'#fff6d8','right');
  if(B.over){ctx.fillStyle='#000a';ctx.fillRect(0,56,W,40);text(B.over.win?'CHIẾN THẮNG':'THẤT BẠI',W/2,84,22/TXS*Math.min(TXS,1.2),B.over.win?'#ffd84a':'#ff7a6a')}}
 else{const hy=Math.round(4+8*TXS);text('Doanh trại',6,hy,8,'#fff6d8','left');text(`Lực chiến ${fmt(teamPow())}`,W-6,hy,8,'#ffd84a','right')}}

