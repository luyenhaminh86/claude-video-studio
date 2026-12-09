/* ---- LOOP ---- */
let last=performance.now();
function loop(now){const dt=Math.min(.05,(now-last)/1000);last=now;T+=dt;
 if(B&&!B.over){step(B,dt*S.spd);if(B.over)battleEnd()}
 const ed=dt*(B?S.spd:1);
 (B?B.units:CAMP).forEach(u=>{if(u.fl>0)u.fl-=ed;if(u.hk>0)u.hk-=ed;if(u.dead)u.dt+=ed});
 FL.forEach(f=>f.t+=ed);FL=FL.filter(f=>f.t<1);
 PT.forEach(p=>{p.t+=ed;p.x+=p.vx*ed;p.y+=p.vy*ed;p.vy+=160*ed});PT=PT.filter(p=>p.t<.6);
 shake=Math.max(0,shake-dt*4);if(B)tickVfx(ed);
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
/* Chế độ nhà phát triển: chỉ bật khi địa chỉ có ?dev — dùng cho kiểm thử tự động và chụp màn hình. */
if(/[?&]dev\b/.test(location.search))window.GHDEV={get S(){return S},set S(v){S=v},get B(){return B},startBattle,render,save,full,HD,AD,VFXM,rollItem,addItem,autoGear,grantWin,setTab,
 snap(aid,k){if(!B)return null;const u=B.units.find(x=>x.side==='a'),tg=B.units.filter(x=>x.side==='e');const sk={a:aid,ty:AD[aid].ty};VF=[];FLASH=0;vfx(u,AD[aid].tg==='ally'?[u]:tg,sk);FLASH=0;VF[0].t=VF[0].dur*k;draw();return cv.toDataURL()}};
