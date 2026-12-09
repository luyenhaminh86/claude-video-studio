/* ---- HOẠT ẢNH CHIÊU THỨC, CHỚP SÁNG, ÂM THANH, BIỂU TƯỢNG TRẠNG THÁI ----
   Mỗi chiêu có một kiểu hoạt ảnh (VFXM trong 00-data.js). Hiệu ứng sống trong VF, thời gian chạy theo tốc độ trận. */
let VF=[],FLASH=0,CAST=null,SLOW=0,GD=[];
const cen=u=>({x:u.x+u.ox,y:u.y-8*u.sc});
const px=(x,y,w,h,c)=>{ctx.fillStyle=c;ctx.fillRect(Math.round(x),Math.round(y),w,h)};
const lerp=(a,b,k)=>a+(b-a)*k;
function line(x0,y0,x1,y1,w,c){const n=Math.ceil(Math.hypot(x1-x0,y1-y0)/1.5);ctx.fillStyle=c;for(let i=0;i<=n;i++){const k=i/n;ctx.fillRect(Math.round(lerp(x0,x1,k)-w/2),Math.round(lerp(y0,y1,k)-w/2),w,w)}}
function ring(x,y,r,c,w=1,seg=28){ctx.fillStyle=c;for(let i=0;i<seg;i++){const a=i/seg*Math.PI*2;ctx.fillRect(Math.round(x+Math.cos(a)*r),Math.round(y+Math.sin(a)*r*.7),w,w)}}
/* Bảng vẽ: (v, k 0→1) — v.u người ra chiêu, v.tg mục tiêu, v.c1/v.c2 màu */
const VFXD={
 fist(v,k){v.tg.forEach(t=>{const p=cen(t);ring(p.x,p.y,4+k*16,v.c1,2);if(k<.5)px(p.x-3,p.y-3,6,6,v.c2)})},
 arc(v,k){v.tg.forEach(t=>{const p=cen(t),d=v.u.side==='a'?-1:1;for(let i=0;i<10;i++){const a=-1.2+i/9*2.4*Math.min(1,k*2);px(p.x+d*Math.cos(a)*10,p.y+Math.sin(a)*12,2,2,i>7?v.c2:v.c1)}})},
 stab(v,k){v.tg.forEach(t=>{const p=cen(t),d=v.u.side==='a'?-1:1,l=Math.min(1,k*3)*22;line(p.x+d*22,p.y,p.x+d*(22-l),p.y,2,v.c1);if(k>.3&&k<.7)[[0,-5],[0,5],[-5,0],[5,0]].forEach(([a,b])=>px(p.x+a,p.y+b,2,2,v.c2))})},
 needles(v,k){const o=cen(v.u);v.tg.forEach((t,j)=>{const p=cen(t);for(let i=0;i<5;i++){const kk=clamp(k*1.6-i*.12,0,1);if(kk<=0||kk>=1)continue;const x=lerp(o.x,p.x,kk),y=lerp(o.y,p.y,kk)-Math.sin(kk*Math.PI)*(8+i*3)+j;px(x,y,3,1,i%2?v.c1:v.c2)}})},
 finger(v,k){const o=cen(v.u);v.tg.forEach(t=>{if(!t)return;const p=cen(t);line(o.x,o.y,lerp(o.x,p.x,Math.min(1,k*2)),lerp(o.y,p.y,Math.min(1,k*2)),3,v.c1);if(k>.5)for(let i=0;i<6;i++){const a=i+T*6;px(p.x+Math.cos(a)*8*(k-.5)*2,p.y-k*10+Math.sin(a)*4,2,2,v.c2)}})},
 ice(v,k){v.tg.forEach(t=>{const p=cen(t);for(let i=0;i<7;i++){const a=i/7*Math.PI*2,r=4+Math.min(1,k*2)*10,h=2+Math.min(1,k*2)*4;const x=p.x+Math.cos(a)*r,y=p.y+Math.sin(a)*r*.8;px(x-1,y-h,2,h*2,v.c1);px(x,y-h,1,1,v.c2)}ctx.globalAlpha=.25*(1-k);px(p.x-14,p.y-12,28,24,v.c2);ctx.globalAlpha=1})},
 petals(v,k){v.tg.forEach(t=>{const p=cen(t);for(let i=0;i<10;i++){const a=i*.63+k*6,r=18*(1-k)+4;px(p.x+Math.cos(a)*r,p.y+Math.sin(a)*r*.6-k*6,2,2,i%3?v.c1:v.c2)}})},
 pebbles(v,k){const o=cen(v.u);v.tg.forEach((t,j)=>{const p=cen(t),kk=clamp(k*1.4-j*.08,0,1);if(kk>0&&kk<1)px(lerp(o.x,p.x,kk),lerp(o.y,p.y,kk)-Math.sin(kk*Math.PI)*6,3,3,v.c1);else if(kk>=1&&k<1)ring(p.x,p.y,3+(k*10)%6,v.c2,1,10)})},
 taiji(v,k){const o=cen(v.u),r=8+k*6,a=k*Math.PI*3;for(let i=0;i<32;i++){const b=i/32*Math.PI*2;px(o.x+Math.cos(b+a)*r,o.y+Math.sin(b+a)*r,2,2,i<16?v.c1:v.c2)}
  [[0,v.c1],[Math.PI,v.c2]].forEach(([d,c])=>px(o.x+Math.cos(a+d)*r/2-1,o.y+Math.sin(a+d)*r/2-1,3,3,c===v.c1?v.c2:v.c1));v.tg.forEach(t=>{const p=cen(t);ring(p.x,p.y,k*14,v.c1,1,16)})},
 staff(v,k){v.tg.forEach(t=>{const p=cen(t),d=v.u.side==='a'?-1:1,a=-1.4+k*2.8;line(p.x+d*4,p.y,p.x+d*4+Math.cos(a)*d*20,p.y+Math.sin(a)*16,2,v.c1);px(p.x+d*4+Math.cos(a)*d*20-1,p.y+Math.sin(a)*16-1,3,3,v.c2)})},
 claw(v,k){v.tg.forEach(t=>{const p=cen(t),l=Math.min(1,k*2.5);for(let i=-1;i<=1;i++)line(p.x-8+i*5,p.y-10,p.x-8+i*5+16*l,p.y-10+18*l,2,k<.6?v.c1:v.c2)})},
 seal(v,k){const o=cen(v.u);v.tg.forEach(t=>{const p=cen(t),kk=Math.min(1,k*1.8),x=lerp(o.x,p.x,kk),y=lerp(o.y,p.y,kk);px(x-2,y-1,5,3,v.c1);px(x-1,y-2,3,5,v.c1);if(kk>=1){ctx.globalAlpha=1-k;ring(p.x,p.y,6+k*8,v.c2,2,14);ctx.globalAlpha=1}})},
 plum(v,k){v.tg.forEach(t=>{const p=cen(t);for(let i=0;i<5;i++){const a=i/5*Math.PI*2+k*2,r=3+k*14;px(p.x+Math.cos(a)*r-1,p.y+Math.sin(a)*r-1,3,3,v.c1)}px(p.x-1,p.y-1,3,3,v.c2)})},
 twin(v,k){v.tg.forEach(t=>{const p=cen(t),l=Math.min(1,k*2.2);line(p.x-12,p.y-12,p.x-12+24*l,p.y-12+24*l,2,v.c1);const l2=clamp(k*2.2-.4,0,1);if(l2>0)line(p.x+12,p.y-12,p.x+12-24*l2,p.y-12+24*l2,2,v.c2)})},
 seven(v,k){const C7=['#ff5a4a','#ff9a3a','#ffd84a','#7ad06a','#4ac0ff','#6a6aff','#c06aff'];v.tg.forEach(t=>{const p=cen(t);C7.forEach((c,i)=>{const r=(k*28-i*3);if(r>0&&r<20)ring(p.x,p.y,r,c,1,20)})})},
 dragon(v,k){const o=cen(v.u),d=v.u.side==='a'?1:-1,ty=v.tg.length?v.tg.reduce((a,t)=>a+cen(t).y,0)/v.tg.length:o.y,hx=o.x+d*k*230;
  for(let i=14;i>=0;i--){const x=hx-d*i*9,y=lerp(o.y,ty,Math.min(1,k*2))+Math.sin(x*.08+T*10)*6,s=i===0?11:Math.max(4,9-i*.3);if((x-o.x)*d<0)continue;
   px(x-s/2,y-s/2,s,s,i%2?v.c1:v.c2);if(i===0){px(x+d*3,y-4,3,3,'#fff');px(x+d*6,y+2,5,2,'#c8402e');px(x-d*2,y-8,2,4,v.c2)}else if(i%3===0)px(x-1,y-s/2-2,2,2,v.c2)}
  for(let i=0;i<6;i++)px(hx-d*(10+Math.random()*80),ty+(Math.random()-.5)*20,1,1,v.c1)},
 slash9(v,k){v.tg.forEach(t=>{const p=cen(t);for(let i=0;i<9;i++){const kk=k*9-i;if(kk<0||kk>1.2)continue;const a=i*1.3,r=14;line(p.x-Math.cos(a)*r,p.y-Math.sin(a)*r,p.x+Math.cos(a)*r*Math.min(1,kk*2),p.y+Math.sin(a)*r*Math.min(1,kk*2),1,i%2?v.c1:v.c2)}})},
 beams6(v,k){const o=cen(v.u);v.tg.forEach((t,i)=>{const kk=k*6-i;if(kk<0||kk>1.5)return;const p=cen(t);line(o.x,o.y-4+i,p.x,p.y+(i%3-1)*3,kk<1?3:1,kk<1?v.c1:v.c2);if(kk<1)px(p.x-3,p.y-3+(i%3-1)*3,6,6,v.c2)})},
 sorrow(v,k){v.tg.forEach(t=>{const p=cen(t),s=Math.round(4+k*10);ctx.globalAlpha=1-k*.6;px(p.x-s/2,p.y-s/2,s,s,v.c1);px(p.x-s/2-2,p.y-s/2-3,2,s/2,v.c1);px(p.x-s/2+2,p.y-s/2-4,2,s/2,v.c1);px(p.x-s/2+5,p.y-s/2-3,2,s/2,v.c1);ring(p.x,p.y,s,v.c2,1,18);ctx.globalAlpha=1})},
 ghost(v,k){v.tg.forEach(t=>{const p=cen(t),o=cen(v.u);for(let i=0;i<4;i++){const kk=clamp(k*1.5-i*.1,0,1);ctx.globalAlpha=.5-i*.1;const sp=spr(v.u.look,v.u.mask).w,w=16*v.u.sc;ctx.drawImage(sp,Math.round(lerp(o.x,p.x,kk)-w/2),Math.round(lerp(o.y,p.y,kk)-w/2),w,w)}ctx.globalAlpha=1;if(k>.5)for(let i=0;i<3;i++)line(p.x-10,p.y-6+i*6,p.x+10,p.y-8+i*6,1,v.c1)})},
 heal(v,k){v.tg.forEach(t=>{if(!t)return;const p=cen(t);for(let i=0;i<6;i++)px(p.x-8+i*3,p.y+8-k*20-(i%2)*4,2,2,v.c1)})}};
const VTYPE={ng:'stab',nc:'sorrow',heal:'heal'};
/* Màu môn phái của người ra chiêu (địch: màu điểm nhấn trang phục) */
const castCol=u=>HD[u.id]&&u.side==='a'?PHAI[HD[u.id].ph][1]:(u.look&&u.look.a)||'#ffd84a';
const castPh=u=>HD[u.id]&&u.side==='a'?PHAI[HD[u.id].ph][0]:u.boss?'Trùm':'';
function vfx(u,tg,sk){const m=VFXM[sk.a]||[VTYPE[sk.ty]||'fist','#ffffff','#ffd84a'],r=AD[sk.a]?AD[sk.a].r:CD[sk.a]?2:0;
 FL=FL.filter(f=>!(f.big&&f.x===u.x));CAST={u,n:sk.n,t:0,dur:1.15,c:castCol(u),ph:castPh(u),r,combo:!!sk.combo};SLOW=r>=2||sk.combo?.45:.28;
 VF.push({k:m[0],c1:m[1],c2:m[2],u,tg:tg.filter(Boolean),t:0,dur:m[0]==='dragon'?1:.85});if(r>=2)FLASH=.18}
function drawVfx(){VF.forEach(v=>{const k=clamp(v.t/v.dur,0,1);try{(VFXD[v.k]||VFXD.fist)(v,k)}catch(e){}});
 if(FLASH>0){ctx.globalAlpha=Math.min(.5,FLASH*3);ctx.fillStyle='#fff';ctx.fillRect(0,0,W,H);ctx.globalAlpha=1}}
/* Xuất chiêu: tối màn, hào quang màu môn phái quanh người ra chiêu, băng rôn tên chiêu + chân dung */
function drawCastBack(){if(!CAST)return;const C=CAST,k=C.t/C.dur,u=C.u,o=cen(u),fade=k<.1?k/.1:k>.7?Math.max(0,(1-k)/.3):1;
 ctx.globalAlpha=.42*fade;ctx.fillStyle='#05030a';ctx.fillRect(0,0,W,H);
 ctx.globalAlpha=.22*fade;ctx.fillStyle=C.c;const pw=10*u.sc;ctx.fillRect(Math.round(o.x-pw/2),0,Math.round(pw),Math.round(u.y));ctx.globalAlpha=1;
 for(let i=0;i<3;i++){const r=(k*30+i*9)%26+4;ctx.globalAlpha=fade*(1-r/30);ring(o.x,u.y-2,r*u.sc/2,C.c,2,24)}ctx.globalAlpha=1}
function drawCastFront(){if(!CAST)return;const C=CAST,k=C.t/C.dur,u=C.u,o=cen(u),fade=k<.1?k/.1:k>.7?Math.max(0,(1-k)/.3):1;
 for(let i=0;i<10;i++){const a=i*.63+T*3,h=((T*40+i*11)%30);ctx.globalAlpha=fade*(1-h/30);px(o.x+Math.cos(a)*7*u.sc/2,o.y+8*u.sc/2-h,2,2,i%3?C.c:'#fff')}ctx.globalAlpha=1;
 const bh=Math.round(14+14*TXS),by=Math.round(16+10*TXS),left=u.side==='a',sl=Math.min(1,k/.12),bw=Math.round(W*.62),bx=left?Math.round(-bw+bw*sl):Math.round(W-bw*sl);
 ctx.globalAlpha=fade;ctx.fillStyle='#000c';ctx.fillRect(bx,by,bw,bh);ctx.fillStyle=C.c;ctx.fillRect(bx,by,bw,2);ctx.fillRect(bx,by+bh-2,bw,2);
 ctx.globalAlpha=fade*.35;ctx.fillRect(bx+(left?0:bw-bh-6),by,bh+6,bh);ctx.globalAlpha=fade;
 const ps=bh-4,sp=spr(u.look,u.mask,2).c,sx=left?bx+bw-ps-6:bx+6;ctx.save();ctx.translate(left?bx+3:bx+bw-3-ps,by+2);if(!left){ctx.translate(ps,0);ctx.scale(-1,1)}ctx.drawImage(sp,0,0,ps,ps);ctx.restore();
 const tx=left?bx+ps+10:bx+bw-ps-10,al=left?'left':'right';
 text(C.n,tx,by+Math.round(bh*.5),11,C.r>=3||C.combo?'#ffd84a':'#ffffff',al);
 text(u.name+(C.ph?' · '+C.ph:''),tx,by+bh-4,7,C.c,al);ctx.globalAlpha=1}
/* Né: lướt người tránh đòn, để lại tàn ảnh. Đỡ ngoại công: khiên vàng tóe lửa; hóa giải nội công: vòng Thái Cực xanh. */
function evade(v,u){v.ev=.45;v.evd=(Math.random()<.5?-1:1);note(900,.12,'sine',.02,0,1800);noise(.14,.04,3000,7000,0,2)}
function guard(v,k){GD.push({u:v,k,t:0});if(k==='ng'){note(1500,.1,'square',.025);note(2200,.15,'triangle',.02,.01);noise(.05,.05,5000,0,0,4)}else{note(330,.35,'sine',.06,0,660);note(495,.3,'sine',.03,.05)}}
function drawGuard(){GD.forEach(g=>{const u=g.u,o=cen(u),k=g.t/.5,a=1-k,d=u.side==='a'?1:-1,s=u.sc/2;ctx.globalAlpha=Math.max(0,a);
 if(g.k==='ng'){for(let i=-5;i<=5;i++){const y=o.y+i*2.4*s,x=o.x+d*(9+Math.round(Math.abs(i)*.0))*s+d*(Math.abs(i)>3?-2:0);px(x,y,2,3,i%2?'#ffd84a':'#fff6c0')}
  for(let i=0;i<6;i++){const an=i*1.1+k*4;px(o.x+d*11*s+Math.cos(an)*k*14,o.y+Math.sin(an)*k*12,2,2,'#ffe080')}}
 else{const r=(8+k*8)*s;for(let i=0;i<24;i++){const an=i/24*Math.PI*2+k*5;px(o.x+Math.cos(an)*r,o.y+Math.sin(an)*r,2,2,i<12?'#9ad8ff':'#ffffff')}
  px(o.x-1+Math.cos(k*5)*r/2,o.y-1+Math.sin(k*5)*r/2,3,3,'#ffffff');px(o.x-1-Math.cos(k*5)*r/2,o.y-1-Math.sin(k*5)*r/2,3,3,'#4a9ad0');
  ctx.globalAlpha=Math.max(0,a*.18);ctx.fillStyle='#9ad8ff';ctx.beginPath();ctx.arc(o.x,o.y,r,0,Math.PI*2);ctx.fill()}
 ctx.globalAlpha=1})}
function tickVfx(ed,rd){GD.forEach(g=>g.t+=ed);GD=GD.filter(g=>g.t<.5);if(CAST){CAST.t+=rd===undefined?ed:rd;if(CAST.t>=CAST.dur)CAST=null}VF.forEach(v=>v.t+=ed);VF=VF.filter(v=>v.t<v.dur);FLASH=Math.max(0,FLASH-ed)}
/* Biểu tượng trạng thái 5×5 trên đầu nhân vật */
const ICON={poison:['#9be05a','.x...','.xx..','xxxx.','xxxx.','.xx..'],frz:['#a8e0ff','x.x.x','.xxx.','xxxxx','.xxx.','x.x.x'],shield:['#9ad8ff','xxxxx','x...x','x...x','.x.x.','..x..'],
 ctr:['#ffd84a','x...x','.x.x.','..x..','.x.x.','x...x'],stun:['#ffd84a','..x..','.xxx.','xxxxx','.xxx.','..x..'],rage:['#ff4a3a','..x..','.xx..','.xxx.','xxxxx','.xxx.'],combo:['#ff9ad0','x...x','xx.xx','x.x.x','x...x','x...x']};
function statusIcons(u,x,y){const on=[u.poison&&'poison',u.frz&&'frz',u.stun&&'stun',u.sh>0&&'shield',u.ctrN>0&&'ctr',u.rage&&'rage'].filter(Boolean);
 on.forEach((k,i)=>{const [c,...rows]=ICON[k],ox=Math.round(x-on.length*3.5+i*7);ctx.fillStyle='#000';ctx.fillRect(ox-1,y-1,7,7);rows.forEach((r,j)=>r.split('').forEach((ch,q)=>{if(ch==='x'){ctx.fillStyle=c;ctx.fillRect(ox+q,y+j,1,1)}}))})}
Object.assign(HOOK,{vfx,sfx,evade,guard,start(){VF=[];FLASH=0;CAST=null;SLOW=0;GD=[]}});
