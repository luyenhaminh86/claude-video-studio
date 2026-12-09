/* ---- MERIDIAN + MEDITATION CANVASES ---- */
function mini(id,w){const c=document.getElementById(id);if(!c)return null;const r=c.getBoundingClientRect();if(!r.width)return null;const d=window.devicePixelRatio||1,pw=Math.round(r.width*d);
 if(c.width!==pw){c.width=pw;c.height=Math.round(r.height*d)}const x=c.getContext('2d');x.setTransform(c.width/w,0,0,c.width/w,0,0);x.imageSmoothingEnabled=false;return x}
const LA=[[46,50],[38,44],[28,76],[19,108]],LL=[[54,32],[50,62],[48,100],[46,142],[45,186]],mir=p=>p.map(([x,y])=>[120-x,y]);
/* 8 huyệt đều nhau trên một đường gấp khúc; at(t) cho vị trí khí chạy */
function path8(q){const seg=[];let tot=0;for(let i=1;i<q.length;i++){const l=Math.hypot(q[i][0]-q[i-1][0],q[i][1]-q[i-1][1]);seg.push(l);tot+=l}
 const at=t=>{let d=t*tot;for(let i=0;i<seg.length;i++){if(d<=seg[i]||i===seg.length-1){const k=Math.min(1,d/seg[i]);return[q[i][0]+(q[i+1][0]-q[i][0])*k,q[i][1]+(q[i+1][1]-q[i][1])*k]}d-=seg[i]}};
 const pts=Array.from({length:8},(_,i)=>at(.06+i*.94/7).map(Math.round));pts.at2=at;return pts}
const KY=[[[60,36],[60,100]],[[60,104],[66,70],[66,40],[60,8]],[[56,100],[54,70],[56,40]],[[42,92],[60,97],[78,92]],[[52,186],[54,140],[56,102]],[[68,186],[66,140],[64,102]],[[48,188],[46,140],[44,100],[46,60],[55,23]],[[72,188],[74,140],[76,100],[74,60],[65,23]]];
const MP=[...[[LA,-3],[LA,0],[LL,-4],[mir(LL),-4],[LA,3],[mir(LA),-3],[LL,0],[mir(LL),0],[mir(LA),0],[mir(LA),3],[LL,4],[mir(LL),4]].map(([p,o])=>path8(p.map(([x,y])=>[x+o,y]))),...KY.map(path8)];
function limb(x,a,b,w){for(let t=0;t<=1;t+=.02){const p=[a[0]+(b[0]-a[0])*t,a[1]+(b[1]-a[1])*t];x.fillRect(Math.round(p[0]-w/2),Math.round(p[1]-2),w,4)}}
function drawMer(){const x=mini('mer',120);if(!x)return;x.fillStyle='#1a1426';x.fillRect(0,0,120,200);
 x.fillStyle='#3a3050';x.fillRect(50,12,20,22);x.fillRect(48,16,24,14);x.fillRect(56,32,8,6);x.fillRect(42,38,36,62);x.fillRect(44,96,32,8);
 [[[40,42],[30,76]],[[30,76],[19,108]]].forEach(([a,b])=>{limb(x,a,b,8);limb(x,mir([a])[0],mir([b])[0],8)});
 limb(x,[50,100],[46,188],13);limb(x,[70,100],[74,188],13);
 x.fillStyle='#4a3e64';x.fillRect(54,20,3,2);x.fillRect(63,20,3,2);
 MP.forEach((pts,m)=>{for(let i=0;i<7;i++){const k=m*8+i,on=k+1<S.mer;x.fillStyle=on?MER[m].c:'#5a4a7044';limb(x,pts[i],pts[i+1],1)}});
 /* khí chạy dọc các kinh mạch đã thông hoàn toàn */
 MP.forEach((pts,m)=>{if(S.mer<(m+1)*8)return;for(let j=0;j<2;j++){const t=(T*.22+j*.5+m*.137)%1,[qx,qy]=pts.at2(t);x.globalAlpha=.4;x.fillStyle=MER[m].c;x.fillRect(Math.round(qx)-2,Math.round(qy)-2,4,4);x.globalAlpha=1;x.fillStyle='#fff';x.fillRect(Math.round(qx)-1,Math.round(qy)-1,2,2)}});
 MP.forEach((pts,m)=>pts.forEach(([px,py],i)=>{const k=m*8+i;
  if(k<S.mer){x.globalAlpha=.35;x.fillStyle=MER[m].c;x.fillRect(px-2,py-2,5,5);x.globalAlpha=1;x.fillRect(px-1,py-1,3,3);x.fillStyle='#fff';x.fillRect(px,py,1,1)}
  else if(k===S.mer){x.fillStyle=Math.sin(T*6)>0?'#fff':MER[m].c;x.fillRect(px-2,py-2,5,5)}
  else{x.fillStyle='#000';x.fillRect(px-1,py-1,3,3);x.fillStyle='#4a3e64';x.fillRect(px,py,1,1)}}))}
const DZ={on:false,a:0,v:2.4,tg:1,w:.8,n:0,c:0,g:0,res:'',m:'deu',dir:1};
const dzDist=(a,t)=>Math.abs(((a-t)%(2*Math.PI)+3*Math.PI)%(2*Math.PI)-Math.PI);
const dzIn=an=>dzDist(an,DZ.tg)<=DZ.w/2||(DZ.m==='song'&&dzDist(an,DZ.tg+Math.PI)<=DZ.w/2);
function dzAvail(){const now=Date.now();if(!S.dz)S.dz={n:5,t:now};const add=Math.floor((now-S.dz.t)/12e5);if(add>0){S.dz.n=Math.min(5,S.dz.n+add);S.dz.t=S.dz.n>=5?now:S.dz.t+add*12e5}return S.dz.n}
const dzBase=()=>15+4*(S.cleared+1);
function dzStart(){if(dzAvail()<1||DZ.on)return;if(S.dz.n>=5)S.dz.t=Date.now();S.dz.n--;const m=dzStyles().includes(S.dzm)?S.dzm:'deu';Object.assign(DZ,{on:true,a:0,v:2.4,w:m==='song'?.64:.8,n:0,c:0,g:0,res:'',tg:1+Math.random()*4,m,dir:1});save();render()}
function dzTap(){if(!DZ.on)return;const tri=DZ.m==='tri';
 if(dzIn(DZ.a)){const gn=Math.round(dzBase()*(1+DZ.c*.25)*DZSTY[DZ.m].mul);DZ.g+=gn;DZ.c++;DZ.w=Math.max(.28,DZ.w*(tri?.85:.88));DZ.v*=tri?1.15:1.08;if(DZ.m==='nghich')DZ.dir*=-1;DZ.tg=DZ.a+DZ.dir*(1.5+Math.random()*3);DZ.res=`+${gn} chân khí`;tone(520+DZ.c*80,.09,'triangle')}
 else{DZ.c=0;DZ.res='Lệch nhịp!';if(DZ.m==='nghich')DZ.dir*=-1;tone(160,.15,'sawtooth')}
 if(++DZ.n>=8){DZ.on=false;S.qi+=DZ.g;save();toast(`Đả tọa xong: thu ${fmt(DZ.g)} chân khí`);render()}}
function drawDz(dt){const x=mini('dz',160);if(!x)return;if(DZ.on){DZ.a+=DZ.dir*DZ.v*dt;if(DZ.m==='troi')DZ.tg+=.7*dt}
 x.fillStyle='#1a1426';x.fillRect(0,0,160,160);const cx=80,cy=84,R=58;
 for(let i=0;i<96;i++){const an=i/96*Math.PI*2,inT=DZ.on&&dzIn(an);
  x.fillStyle=inT?'#e8b83a':'#3a3050';x.fillRect(Math.round(cx+Math.cos(an)*R)-2,Math.round(cy+Math.sin(an)*R)-2,inT?5:4,inT?5:4)}
 const id=S.team.find(Boolean);if(id)x.drawImage(spr(HD[id]).c,cx-24,cy-30,48,48);
 x.globalAlpha=.25+.1*Math.sin(T*3);x.fillStyle='#7ad0ff';x.fillRect(cx-28,cy+14,56,4);x.globalAlpha=1;
 if(DZ.on){const mx=cx+Math.cos(DZ.a)*R,my=cy+Math.sin(DZ.a)*R;x.fillStyle='#fff';x.fillRect(Math.round(mx)-3,Math.round(my)-3,7,7);x.fillStyle='#c8402e';x.fillRect(Math.round(mx)-1,Math.round(my)-1,3,3)}
 x.font='bold 9px system-ui,sans-serif';x.textAlign='center';x.fillStyle='#f3e6c8';
 x.fillText(DZ.on?`${DZSTY[DZ.m].n} · Nhịp ${DZ.n+1}/8 · ×${DZ.c}`:'Chạm "Đả tọa" để bắt đầu',80,12);if(DZ.res){x.fillStyle=DZ.res[0]==='+'?'#7dff9a':'#ff7a6a';x.fillText(DZ.res,80,154)}}
document.addEventListener('pointerdown',e=>{if(e.target.id==='dz'&&DZ.on){e.preventDefault();dzTap()}});

