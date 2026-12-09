/* ---- LOOP ---- */
let last=performance.now();
function loop(now){const dt=Math.min(.05,(now-last)/1000);last=now;T+=dt;
 if(B&&!B.over){step(B,dt*S.spd);if(B.over)battleEnd()}
 const ed=dt*(B?S.spd:1);
 (B?B.units:CAMP).forEach(u=>{if(u.fl>0)u.fl-=ed;if(u.dead)u.dt+=ed});
 FL.forEach(f=>f.t+=ed);FL=FL.filter(f=>f.t<1);
 PT.forEach(p=>{p.t+=ed;p.x+=p.vx*ed;p.y+=p.vy*ed;p.vy+=160*ed});PT=PT.filter(p=>p.t<.6);
 shake=Math.max(0,shake-dt*4);
 draw();updBar();if(!B&&tab==='train'){drawMer();drawDz(dt)}requestAnimationFrame(loop)}
/* Nút Back của Android (chỉ có khi chạy trong vỏ Capacitor). Nhấn hai lần mới rút lui khỏi trận hoặc thoát game. */
const CapApp=window.Capacitor&&window.Capacitor.Plugins&&window.Capacitor.Plugins.App;let backArm=0;
const twice=(msg,fn)=>{if(Date.now()-backArm<2000){backArm=0;fn()}else{backArm=Date.now();toast(msg)}};
function onBack(){if(DZ.on)return toast('Đang đả tọa, hãy hoàn tất 8 nhịp');
 if(B&&!B.over)return twice('Nhấn Back lần nữa để rút lui',()=>{B.over={win:false,quit:true};battleEnd()});
 if(B){B=null;render();return}
 if(tab!=='map')return setTab('map');
 twice('Nhấn Back lần nữa để thoát game',()=>CapApp.exitApp())}
if(CapApp)CapApp.addListener('backButton',onBack);
fit();render();requestAnimationFrame(loop);
