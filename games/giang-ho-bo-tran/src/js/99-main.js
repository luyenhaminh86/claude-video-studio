/* ---- LOOP ---- */
let last=performance.now();
function loop(now){const dt=Math.min(.05,(now-last)/1000);last=now;T+=dt;
 const sm=B&&SLOW>0?.3:1;SLOW=Math.max(0,SLOW-dt);
 if(B&&!B.over){step(B,dt*S.spd*sm);if(B.over)battleEnd()}
 const ed=dt*(B?S.spd*sm:1);
 (B?B.units:CAMP).forEach(u=>{if(u.fl>0)u.fl-=ed;if(u.ev>0)u.ev-=ed;if(u.hk>0)u.hk-=ed;if(u.dead)u.dt+=ed});
 FL.forEach(f=>f.t+=ed);FL=FL.filter(f=>f.t<1);
 PT.forEach(p=>{p.t+=ed;p.x+=p.vx*ed;p.y+=p.vy*ed;p.vy+=160*ed});PT=PT.filter(p=>p.t<.6);
 shake=Math.max(0,shake-dt*4);if(B)tickVfx(ed,dt*Math.sqrt(S.spd));
 bgm(B&&!B.over?(B.units.some(u=>u.boss&&u.side==='e')||B.kind==='wboss'?'boss':'battle'):'camp');
 {const ib=bbar.style.display==='block';if(document.body.classList.contains('inb')!==ib){document.body.classList.toggle('inb',ib);pgSoon()}}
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
/* Thông báo trên điện thoại (bản APK): tâm cảnh đầy 5/5 và bế quan đủ 8 giờ. Hẹn lại mỗi khi rời app. */
const LN=window.Capacitor&&window.Capacitor.Plugins&&window.Capacitor.Plugins.LocalNotifications;
async function schedNotes(){if(!LN)return;try{const p=await LN.checkPermissions();if(p.display!=='granted'&&(await LN.requestPermissions()).display!=='granted')return;
 await LN.cancel({notifications:[{id:1},{id:2}]});const now=Date.now(),n=dzAvail(),list=[];
 if(n<5){const at=S.dz.t+(5-n)*12e5;if(at>now+6e4)list.push({id:1,title:'Tâm cảnh đã đầy',body:'Đủ 5 lượt đả tọa — vào vận khí thu chân khí nào!',schedule:{at:new Date(at),allowWhileIdle:true}})}
 const full=S.idle+8*36e5;if(full>now+6e4)list.push({id:2,title:'Bế quan đủ 8 giờ',body:'Đội đã tích lũy tối đa vàng và chân khí, hãy vào thu hoạch.',schedule:{at:new Date(full),allowWhileIdle:true}});
 if(list.length)await LN.schedule({notifications:list})}catch(e){}}
if(CapApp)CapApp.addListener('pause',schedNotes);if(LN)schedNotes();
document.addEventListener('input',e=>{const k=e.target.dataset&&e.target.dataset.vol;if(!k)return;S[k]=+e.target.value/100;volSet();if(k==='vs')tone(660,.08);save()});
fit();render();requestAnimationFrame(loop);
/* Chế độ nhà phát triển: chỉ bật khi địa chỉ có ?dev — dùng cho kiểm thử tự động và chụp màn hình. */
if(/[?&]dev\b/.test(location.search))window.GHDEV={spr,CH,FOES,WB,PHAI,get S(){return S},set S(v){S=v},get B(){return B},startBattle,render,save,full,HD,AD,VFXM,rollItem,addItem,autoGear,grantWin,setTab,get au(){return{mode:BM.mode,step:BM.step,st:AC&&AC.state,mg:MG&&MG.gain.value,sg:SG&&SG.gain.value}},
 snap(aid,k){if(!B)return null;const u=B.units.find(x=>x.side==='a'),tg=B.units.filter(x=>x.side==='e');const sk={a:aid,ty:AD[aid].ty};VF=[];FLASH=0;vfx(u,AD[aid].tg==='ally'?[u]:tg,sk);FLASH=0;VF[0].t=VF[0].dur*k;draw();return cv.toDataURL()}};
