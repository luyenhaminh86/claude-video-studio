/* Chạy thử game trên nhiều cỡ màn hình / thiết bị giả lập và đo hiệu năng khi CPU bị bóp chậm.
   Dùng: node tools/device-check.cjs [--shots thư-mục]
   Mỗi thiết bị: mở game, đi qua mọi tab, đánh 1 trận, kiểm tra lỗi JS, tràn ngang, phải cuộn dọc, nút quá nhỏ.
   Hiệu năng: đo thời gian khung hình trong trận ở CPU ×1, ×4, ×6 (≈ điện thoại tầm thấp). */
const {chromium,devices}=require('playwright');const path=require('path');
const URL='file://'+path.resolve(__dirname,'../index.html')+'?dev';
const shots=(()=>{const i=process.argv.indexOf('--shots');return i>0?process.argv[i+1]:null})();
const DEV=[['Máy tính 1366×768',{viewport:{width:1366,height:768}}],['Pixel 5',devices['Pixel 5']],['iPhone SE',devices['iPhone SE']],
 ['iPhone 13',devices['iPhone 13']],['Galaxy S9+',devices['Galaxy S9+']],['Android nhỏ 360×640',{viewport:{width:360,height:640},isMobile:true,hasTouch:true,deviceScaleFactor:2}],
 ['iPad ngang',devices['iPad (gen 7) landscape']],['Điện thoại xoay ngang',devices['Pixel 5 landscape']]];
const TABS=['map','team','heroes','arts','train','gacha','act'];
async function open(br,opt){const ctx=await br.newContext(opt),p=await ctx.newPage(),errs=[];
 p.on('pageerror',e=>errs.push(e.message));p.on('console',m=>{if(m.type()==='error')errs.push(m.text())});
 await p.goto(URL);await p.waitForTimeout(400);await p.evaluate(()=>{GHDEV.S.tut=99;GHDEV.S.cleared=Math.max(GHDEV.S.cleared,3);GHDEV.render()});return{ctx,p,errs}}
async function checkDevice(br,name,opt){const {ctx,p,errs}=await open(br,opt),bad=[];
 for(const t of TABS){await p.evaluate(t=>GHDEV.setTab(t),t);await p.waitForTimeout(120);
  const r=await p.evaluate(()=>{const w=document.documentElement.clientWidth,over=document.documentElement.scrollWidth>w+1,vscroll=document.documentElement.scrollHeight>innerHeight+1,
   small=[...document.querySelectorAll('#panel button,header button,#tabs button')].filter(b=>{const q=b.getBoundingClientRect();return q.width>0&&(q.height<32||q.width<32)}).length;return{over,small,vscroll}});
  if(r.over)bad.push(`tab ${t}: tràn ngang`);if(r.vscroll&&!/landscape|ngang/i.test(name))bad.push(`tab ${t}: phải cuộn dọc`);if(r.small)bad.push(`tab ${t}: ${r.small} nút nhỏ hơn 32px`);
  if(shots)await p.screenshot({path:path.join(shots,`${name.replace(/\W+/g,'_')}-${t}.png`)})}
 await p.evaluate(()=>{GHDEV.S.spd=4;GHDEV.startBattle(0)});await p.waitForTimeout(6000);
 const st=await p.evaluate(()=>{const b=GHDEV.B;return b?{t:b.time,over:!!b.over}:null});
 if(!st||st.t<5)bad.push('trận đấu không chạy');if(shots)await p.screenshot({path:path.join(shots,`${name.replace(/\W+/g,'_')}-battle.png`)});
 await ctx.close();return{name,bad,errs}}
async function perf(br,rate){const {ctx,p,errs}=await open(br,devices['Pixel 5']);const cdp=await ctx.newCDPSession(p);await cdp.send('Emulation.setCPUThrottlingRate',{rate});
 await p.evaluate(()=>{GHDEV.S.spd=1;GHDEV.startBattle(5)});await p.waitForTimeout(800);
 const fr=await p.evaluate(()=>new Promise(res=>{const a=[];let l=performance.now();const f=n=>{a.push(n-l);l=n;if(a.length<240)requestAnimationFrame(f);else res(a)};requestAnimationFrame(f)}));
 const tr=await p.evaluate(()=>{GHDEV.setTab('train');const t0=performance.now();for(let i=0;i<20;i++)GHDEV.render();return(performance.now()-t0)/20});
 fr.sort((a,b)=>a-b);const avg=fr.reduce((a,b)=>a+b,0)/fr.length,p95=fr[Math.floor(fr.length*.95)],jank=fr.filter(x=>x>34).length;
 await ctx.close();return{rate,avg,fps:1000/avg,p95,jank,ui:tr,errs}}
(async()=>{const br=await chromium.launch();let fail=0;
 console.log('== Thiết bị ==');for(const [n,o] of DEV){const r=await checkDevice(br,n,o);const ok=!r.bad.length&&!r.errs.length;if(!ok)fail++;
  console.log(`${ok?'OK  ':'LỖI'} ${n}${r.bad.length?' — '+r.bad.join('; '):''}${r.errs.length?' — JS: '+r.errs.slice(0,3).join(' | '):''}`)}
 console.log('\n== Hiệu năng (Pixel 5, trận trùm, 240 khung) ==');
 for(const rate of [1,4,6]){const r=await perf(br,rate);if(r.errs.length)fail++;
  console.log(`CPU chậm ×${rate}: TB ${r.avg.toFixed(1)}ms (${r.fps.toFixed(0)} fps), p95 ${r.p95.toFixed(1)}ms, khung >34ms: ${r.jank}/240, vẽ lại giao diện: ${r.ui.toFixed(1)}ms`)}
 await br.close();process.exit(fail?1:0)})();
