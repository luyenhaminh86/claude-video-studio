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
fit();render();requestAnimationFrame(loop);
