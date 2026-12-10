// Cảnh võ quán nhìn từ trên xuống (thế giới 180x270 điểm ảnh, phóng to lên màn hình)
const WW=180,WH=270;
const LAY={
 sanh:{x:56,y:30,w:68,h:48,door:[90,82]},
 kinh:{x:136,y:26,w:34,h:56,door:[153,86]},
 xa:{x:10,y:34,w:40,h:40,door:[30,78]},
 vo:{x:10,y:96,w:62,h:46,area:[16,104,50,32]},
 lo:{x:126,y:100,w:46,h:38,door:[140,142],area:[128,128,40,12]},
 duoc:{x:10,y:158,w:54,h:40,area:[14,164,46,30]},
 ruong:{x:112,y:154,w:62,h:50,area:[116,160,54,40]},
 tieu:{x:10,y:212,w:50,h:34,door:[35,250],area:[14,246,40,8]},
};
const GATE={x:72,y:244,w:36,h:22};
const SC={cv:null,ctx:null,st:null,dirty:true,chars:{},t:0,s:2,ox:0,oy:0,raf:0,fx:[]};
function rr(x,X,Y,w,h,c){x.fillStyle=c;x.fillRect(X,Y,w,h)}
function speck(x,X,Y,w,h,c,n,seed){const R=mulberry(seed);x.fillStyle=c;for(let i=0;i<n;i++)x.fillRect(X+Math.floor(R()*w),Y+Math.floor(R()*h),1,1)}
// Mái cong kiểu đình chùa
function roof(x,X,Y,w,h,c){for(let j=0;j<h;j++){const k=j/(h-1||1),ins=Math.round((1-k)*w*.16)+(j===0?2:0);rr(x,X+ins-(j===h-1?2:0),Y+j,w-ins*2+(j===h-1?4:0),1,j%2?shade(c,-.12):c)}
 rr(x,X+Math.round(w*.16)+1,Y-1,w-Math.round(w*.32)-2,1,shade(c,-.35));rr(x,X-3,Y+h-2,2,1,shade(c,.2));rr(x,X+w+1,Y+h-2,2,1,shade(c,.2));
 rr(x,X-2,Y+h,w+4,1,'rgba(0,0,0,.25)')}
function house(x,X,Y,w,h,o){const rh=o.rh||Math.round(h*.46),wy=Y+rh,wh=h-rh-3;
 rr(x,X+2,Y+h-1,w,2,'rgba(0,0,0,.22)');rr(x,X,Y+h-4,w,4,'#8f8a7e');rr(x,X,Y+h-4,w,1,'#aaa597');
 rr(x,X+3,wy,w-6,wh,o.wall||'#e2d3ae');rr(x,X+3,wy+wh-2,w-6,2,shade(o.wall||'#e2d3ae',-.15));
 for(let i=X+4;i<X+w-4;i+=Math.max(6,Math.floor((w-8)/5)))rr(x,i,wy,2,wh,'#9a3426');rr(x,X+w-6,wy,2,wh,'#9a3426');
 const dw=o.dw||Math.min(12,Math.floor(w/4)),dx=X+Math.floor((w-dw)/2);rr(x,dx,wy+2,dw,wh-2,'#4a2c1e');
 for(let i=1;i<dw;i+=3)rr(x,dx+i,wy+3,1,wh-4,'#6b4430');
 roof(x,X-2,Y,w+4,rh,o.roof||'#3c4b5e');
 if(o.tiers){for(let t=1;t<o.tiers;t++){const s=t*5,wy2=Y-t*12;rr(x,X+4+s,wy2+8,w-8-2*s,6,o.wall);roof(x,X+2+s,wy2,w-4-2*s,9,o.roof)}}
 if(o.sign){rr(x,dx-2,wy-1,dw+4,4,'#2b1b14');rr(x,dx-1,wy,dw+2,2,'#b88a2c')}}
function lot(x,X,Y,w,h){rr(x,X,Y+6,w,h-6,'#a18660');speck(x,X,Y+6,w,h-6,'#8a7050',w*h/12,X*7+Y);
 for(const [a,b] of [[X,Y+6],[X+w-2,Y+6],[X,Y+h-3],[X+w-2,Y+h-3]])rr(x,a,b-3,2,5,'#6b4a2c');
 rr(x,X+w/2-6|0,Y+h/2-2|0,12,7,'#7a5634');rr(x,X+w/2-5|0,Y+h/2-1|0,10,5,'#c9a46a');rr(x,X+w/2-1|0,Y+h/2|0,2,3,'#7a5634');rr(x,X+w/2-2|0,Y+h/2+1|0,4,1,'#7a5634');rr(x,X+w/2|0,Y+h/2+5|0,1,5,'#6b4a2c')}
function drawStatic(){const c=SC.st||(SC.st=document.createElement('canvas'));c.width=WW;c.height=WH;const x=c.getContext('2d');
 // phía sau tường: núi, rừng thông
 const g=x.createLinearGradient(0,0,0,30);g.addColorStop(0,'#9fc0d6');g.addColorStop(1,'#d7e4d6');x.fillStyle=g;x.fillRect(0,0,WW,30);
 for(let i=0;i<WW;i++){const h=12+Math.sin(i*.07)*5+Math.sin(i*.19+1)*3;rr(x,i,26-h,1,h,'#7f9ca8')}
 for(let i=0;i<WW;i+=5){const h=6+((i*37)%7);rr(x,i,26-h,4,h,'#3f6a4c');rr(x,i+1,26-h-2,2,2,'#3f6a4c')}
 // nền cỏ
 rr(x,0,26,WW,WH-26,'#6f9a4e');speck(x,0,26,WW,WH-26,'#5f8a42',900,3);speck(x,0,26,WW,WH-26,'#86ad5e',500,4);
 // đường lát đá
 const PV='#cfc4a8';rr(x,82,80,16,170,PV);rr(x,14,146,156,10,PV);rr(x,56,78,68,6,PV);
 speck(x,82,80,16,170,'#b8ac90',180,5);speck(x,14,146,156,10,'#b8ac90',90,6);
 for(let y=84;y<250;y+=6)rr(x,82,y,16,1,'#bdb196');
 // ao sen
 rr(x,122,214,50,30,'#4f7f8f');rr(x,124,216,46,26,'#5f97a8');rr(x,122,214,50,2,'#8fa58c');
 for(const [a,b] of [[130,222],[150,228],[160,220],[138,234]]){rr(x,a,b,4,3,'#4f8a4a');rr(x,a+1,b-1,2,1,'#e98fb0')}
 // cây cối
 for(const [a,b] of [[66,92],[106,100],[70,206],[104,214],[56,140],[116,138],[176,150],[2,150]]){rr(x,a+1,b+6,2,4,'#6b4a2c');rr(x,a-3,b,10,7,'#3f7a46');rr(x,a-1,b-2,6,3,'#4f8f52');rr(x,a,b+1,2,2,'#5fa362')}
 // tường bao
 const WL='#b9b2a4',WT='#4a4f5c';
 rr(x,2,26,WW-4,5,WL);rr(x,2,24,WW-4,3,WT);rr(x,2,26,5,WH-28,WL);rr(x,WW-7,26,5,WH-28,WL);
 rr(x,2,WH-12,70,8,WL);rr(x,108,WH-12,70,8,WL);rr(x,2,WH-14,70,2,WT);rr(x,108,WH-14,70,2,WT);
 // Sơn Môn
 rr(x,GATE.x,GATE.y+8,4,14,'#9a3426');rr(x,GATE.x+GATE.w-4,GATE.y+8,4,14,'#9a3426');roof(x,GATE.x-4,GATE.y,GATE.w+8,9,'#3c4b5e');
 rr(x,GATE.x+11,GATE.y+9,14,4,'#2b1b14');rr(x,GATE.x+12,GATE.y+10,12,2,'#b88a2c');
 // công trình
 for(const k of BK){const L=LAY[k],lv=S.b[k];if(!lv){lot(x,L.x,L.y,L.w,L.h);continue}drawBld(x,k,L,lv)}
 SC.dirty=false}
function drawBld(x,k,L,lv){const {x:X,y:Y,w,h}=L;const hi=lv>=7?2:lv>=4?1:0;
 if(k==='sanh')house(x,X,Y,w,h,{roof:['#3c4b5e','#2f5a4a','#7a2a22'][hi],sign:1,dw:14,tiers:1+(lv>=5)});
 else if(k==='kinh')house(x,X,Y+14,w,h-14,{roof:'#2f5a4a',wall:'#dccaa0',sign:1,tiers:2+(lv>=6),dw:8});
 else if(k==='xa'){house(x,X,Y,w,h,{roof:['#6b4a3a','#3c4b5e','#2f5a4a'][hi],dw:8});if(lv>=5)house(x,X+4,Y+44,w-8,0,{})}
 else if(k==='vo'){rr(x,X,Y,w,h,'#bfa77c');speck(x,X,Y,w,h,'#a89068',140,9);for(let i=X;i<X+w;i+=4){rr(x,i,Y,1,3,'#6b4a2c');rr(x,i,Y+h-3,1,3,'#6b4a2c')}
  rr(x,X,Y+1,w,1,'#8a6a40');rr(x,X,Y+h-2,w,1,'#8a6a40');
  for(let i=0;i<Math.min(4,1+Math.floor(lv/3));i++){const a=X+8+i*14;rr(x,a+1,Y+8,2,14,'#6b4a2c');rr(x,a-2,Y+11,8,2,'#7a5634');rr(x,a,Y+6,4,3,'#c9a46a')}
  rr(x,X+w-10,Y+6,8,14,'#5a3a24');for(let i=0;i<3;i++)rr(x,X+w-9+i*3,Y+4,1,16,i===1?BLADE2:'#8a5a2c')}
 else if(k==='lo'){house(x,X,Y,w-14,h,{roof:'#4a3a34',wall:'#c8b48c',dw:8});rr(x,X+w-16,Y+4,6,16,'#5b5552');rr(x,X+w-17,Y+2,8,3,'#433d3b');
  rr(x,X+w-12,Y+h-14,12,10,'#6b625c');rr(x,X+w-10,Y+h-12,8,4,'#2b1b14');rr(x,X+w-6,Y+h-5,5,3,'#3a3a40');rr(x,X+w-7,Y+h-6,7,1,'#55555e')}
 else if(k==='duoc'){const n=Math.min(6,2+Math.floor(lv/2));for(let i=0;i<n;i++){const a=X+2+(i%3)*17,b=Y+4+Math.floor(i/3)*18;rr(x,a,b,15,14,'#7a5a3a');
   for(let j=0;j<5;j++)for(let m=0;m<4;m++){rr(x,a+2+m*3,b+2+j*3,2,2,['#5fae62','#8bc75a','#c8573a','#d9c25a'][(i+j)%4]);}}
  house(x,X+w-14,Y+h-16,14,16,{roof:'#6b4a3a',dw:4})}
 else if(k==='ruong'){const n=Math.min(6,2+Math.floor(lv/2));for(let i=0;i<n;i++){const a=X+(i%2)*31,b=Y+(Math.floor(i/2))*17;rr(x,a,b,29,15,'#6e8f8a');rr(x,a+1,b+1,27,13,'#7fa79c');
   for(let j=0;j<4;j++)for(let m=0;m<9;m++)rr(x,a+2+m*3,b+2+j*3,1,2,'#9ccf5a')}
  rr(x,X,Y,1,h,'#8a6a40')}
 else if(k==='tieu'){house(x,X,Y,w,h,{roof:'#7a2a22',sign:1,dw:10});rr(x,X+w+2,Y+h-10,12,6,'#8a5a2c');rr(x,X+w+3,Y+h-4,3,3,'#3a2a20');rr(x,X+w+10,Y+h-4,3,3,'#3a2a20');
  rr(x,X+w+4,Y+h-20,1,10,'#5a3a24');rr(x,X+w+5,Y+h-20,6,4,'#c8432f');rr(x,X+w+6,Y+h-19,2,2,GOLD)}
 if(lv>=3&&(k==='sanh'||k==='tieu'||k==='kinh')){const L2=LAY[k];rr(x,L2.door[0]-12,L2.door[1]-5,2,4,'#7a1e16');rr(x,L2.door[0]+10,L2.door[1]-5,2,4,'#7a1e16')}}
function spotFor(k){const L=LAY[k];if(L.area){const [a,b,w,h]=L.area;return[a+Math.random()*w,b+Math.random()*h]}
 return[L.door[0]+rnd(-10,10),L.door[1]+rnd(0,6)]}
function idleSpot(){return[rnd(84,100)+(Math.random()<.5?-1:1)*rnd(4,30),rnd(150,236)]}
function sceneChars(dt){const seen=new Set();
 for(const d of S.ds){if(d.away)continue;seen.add(d.id);let c=SC.chars[d.id];
  if(!c){const [a,b]=[90+rnd(-6,6),250];c=SC.chars[d.id]={x:a,y:b,tx:a,ty:b,task:'#',w:0,fr:0,dir:1,t:0}}
  if(c.task!==d.task){c.task=d.task;[c.tx,c.ty]=d.task?spotFor(d.task):idleSpot();c.w=0}
  const dx=c.tx-c.x,dy=c.ty-c.y,dist=Math.hypot(dx,dy);c.t+=dt;
  if(dist>1){const v=Math.min(dist,dt*16);c.x+=dx/dist*v;c.y+=dy/dist*v;c.dir=dx>=0?1:-1;c.fr=Math.floor(c.t*6);c.mv=1}
  else{c.mv=0;c.w+=dt;c.fr=Math.floor(c.t*(d.task?3:1));if(c.w>rnd(4,9)){c.w=0;[c.tx,c.ty]=d.task?spotFor(d.task):idleSpot()}}}
 for(const id in SC.chars)if(!seen.has(+id))delete SC.chars[id]}
function sceneFrame(ts){const cv=SC.cv;if(!cv||!cv.isConnected){SC.raf=0;return}SC.raf=requestAnimationFrame(sceneFrame);
 const dt=Math.min(.1,(ts-(SC.lt||ts))/1000);SC.lt=ts;SC.t+=dt;if(SC.dirty)drawStatic();sceneChars(dt);
 const W=SC.w||(SC.w=document.createElement('canvas'));W.width=WW;W.height=WH;const x=W.getContext('2d');x.drawImage(SC.st,0,0);
 // lửa lò rèn, khói
 if(S.b.lo){const L=LAY.lo,f=Math.floor(SC.t*8)%3;rr(x,L.x+L.w-9,L.y+L.h-11,6,2,['#f08a2a','#f6c84a','#e0542a'][f]);
  for(let i=0;i<3;i++){const p=(SC.t*.6+i/3)%1;x.fillStyle=`rgba(200,200,200,${.5*(1-p)})`;x.fillRect(L.x+L.w-14+Math.sin(p*6+i)*2,L.y+2-p*18,3,3)}}
 // gợn nước
 for(let i=0;i<4;i++){const p=(SC.t*.3+i*.25)%1;rr(x,128+i*11,218+((i*7)%20)+p*2,5,1,`rgba(220,240,250,${.6*(1-p)})`)}
 // xây dựng
 for(const q of S.bq){const L=LAY[q.k];x.fillStyle='rgba(120,80,40,.35)';x.fillRect(L.x,L.y,L.w,L.h);
  for(let i=L.x+2;i<L.x+L.w;i+=8)rr(x,i,L.y+4,1,L.h-6,'#8a5a2c');for(let j=L.y+8;j<L.y+L.h;j+=9)rr(x,L.x+1,j,L.w-2,1,'#8a5a2c')}
 // khách ở cổng
 if(S.ev){drawMini(x,90,256,S.ev.lk,Math.floor(SC.t*2),1,0)}
 // đệ tử (xếp theo chiều sâu)
 const list=Object.entries(SC.chars).sort((a,b)=>a[1].y-b[1].y);
 for(const [id,c] of list){const d=disc(+id);if(d)drawMini(x,Math.round(c.x),Math.round(c.y)-10,d.lk,c.fr,c.dir,!c.mv&&!!d.task)}
 // ngày đêm
 const hr=new Date().getHours()+new Date().getMinutes()/60;const night=hr<5||hr>=19?1:hr<6.5?(6.5-hr)/1.5:hr>17.5?(hr-17.5)/1.5:0;
 if(night>0){x.fillStyle=`rgba(18,22,58,${.45*night})`;x.fillRect(0,0,WW,WH);x.globalCompositeOperation='lighter';
  for(const k of ['sanh','kinh','xa','tieu','lo']){if(!S.b[k])continue;const L=LAY[k],[a,b]=L.door||[L.x+L.w/2,L.y+L.h];const g=x.createRadialGradient(a,b,1,a,b,16);
   g.addColorStop(0,`rgba(255,190,90,${.5*night})`);g.addColorStop(1,'rgba(255,190,90,0)');x.fillStyle=g;x.fillRect(a-16,b-16,32,32)}x.globalCompositeOperation='source-over'}
 // phóng lên màn hình
 const c=SC.ctx,dpr=SC.dpr;c.imageSmoothingEnabled=false;c.fillStyle='#5f8a42';c.fillRect(0,0,cv.width,cv.height);
 c.drawImage(W,SC.ox*dpr,SC.oy*dpr,WW*SC.s*dpr,WH*SC.s*dpr);
 // nhãn công trình
 c.textAlign='center';c.textBaseline='middle';const fs=Math.round(11*dpr);c.font=`600 ${fs}px system-ui,sans-serif`;
 for(const k of BK){const L=LAY[k],lv=S.b[k],q=S.bq.find(q=>q.k===k);const X=(SC.ox+(L.x+L.w/2)*SC.s)*dpr,Y=(SC.oy+(L.y+(k==='kinh'?2:0))*SC.s)*dpr-fs*.4;
  const t=BLD[k].n+(lv?'  '+lv:''),tw=c.measureText(t).width+fs*1.1;
  c.fillStyle=lv?'rgba(20,18,24,.78)':'rgba(60,44,28,.8)';roundRect(c,X-tw/2,Y-fs*.75,tw,fs*1.5,fs*.75);c.fill();
  c.fillStyle=lv?'#f3ead6':'#e9d29a';c.fillText(lv?BLD[k].n:'+ '+BLD[k].n,X-(lv?c.measureText('  '+lv).width/2:0),Y+1);
  if(lv){c.fillStyle='#f0bf52';c.fillText(''+lv,X+tw/2-fs*.55-c.measureText(''+lv).width/2+1,Y+1)}
  if(q){const p=clamp((now()-q.st)/(q.end-q.st),0,1),bw=tw;c.fillStyle='rgba(0,0,0,.6)';c.fillRect(X-bw/2,Y+fs*.95,bw,fs*.35);c.fillStyle='#62c29e';c.fillRect(X-bw/2,Y+fs*.95,bw*p,fs*.35)}
  if(lv&&WORK.includes(k)){const n=S.ds.filter(d=>d.task===k&&!d.away).length,m=slots(k);if(!q){c.font=`600 ${Math.round(fs*.85)}px system-ui,sans-serif`;
   c.fillStyle=n<m?'#f6c84a':'rgba(240,235,220,.85)';c.fillText(`👤 ${n}/${m}`,X,Y+fs*1.4);c.font=`600 ${fs}px system-ui,sans-serif`}}}
 if(S.ev){const X=(SC.ox+90*SC.s)*dpr,Y=(SC.oy+238*SC.s)*dpr+Math.sin(SC.t*4)*3*dpr;c.fillStyle='#f0bf52';c.beginPath();c.arc(X,Y,fs*.9,0,7);c.fill();
  c.fillStyle='#2b1b14';c.font=`800 ${fs*1.2}px system-ui`;c.fillText('!',X,Y+1)}
 for(const f of SC.fx){f.t+=dt;c.globalAlpha=clamp(1.6-f.t,0,1);c.font=`700 ${fs}px system-ui`;c.fillStyle=f.c||'#f6e7b0';c.fillText(f.s,(SC.ox+f.x*SC.s)*dpr,(SC.oy+f.y*SC.s)*dpr-f.t*24*dpr);c.globalAlpha=1}
 SC.fx=SC.fx.filter(f=>f.t<1.6)}
function roundRect(c,x,y,w,h,r){c.beginPath();c.moveTo(x+r,y);c.arcTo(x+w,y,x+w,y+h,r);c.arcTo(x+w,y+h,x,y+h,r);c.arcTo(x,y+h,x,y,r);c.arcTo(x,y,x+w,y,r);c.closePath()}
function sceneMount(el){const cv=document.createElement('canvas');cv.className='scene';el.appendChild(cv);SC.cv=cv;SC.ctx=cv.getContext('2d');sceneResize();SC.dirty=true;
 cv.addEventListener('click',e=>{const r=cv.getBoundingClientRect(),wx=(e.clientX-r.left-SC.ox)/SC.s,wy=(e.clientY-r.top-SC.oy)/SC.s;
  if(S.ev&&Math.abs(wx-90)<14&&wy>226&&wy<270)return openVisitor();
  for(const k of BK){const L=LAY[k];if(wx>=L.x-2&&wx<=L.x+L.w+2&&wy>=L.y-6&&wy<=L.y+L.h+2)return openBld(k)}});
 if(!SC.raf)SC.raf=requestAnimationFrame(sceneFrame)}
function sceneResize(){const cv=SC.cv;if(!cv)return;const r=cv.parentElement.getBoundingClientRect(),dpr=Math.min(3,window.devicePixelRatio||1);
 cv.width=Math.round(r.width*dpr);cv.height=Math.round(r.height*dpr);cv.style.width=r.width+'px';cv.style.height=r.height+'px';
 const s=Math.min(r.width/WW,r.height/WH);SC.s=s>=2?Math.floor(s*4)/4:s;SC.dpr=dpr;SC.ox=Math.round((r.width-WW*SC.s)/2);SC.oy=Math.round((r.height-WH*SC.s)/2)}
const sceneFx=(k,s,c)=>{const L=LAY[k];SC.fx.push({x:L.x+L.w/2,y:L.y+L.h/2,s,c,t:0})};
