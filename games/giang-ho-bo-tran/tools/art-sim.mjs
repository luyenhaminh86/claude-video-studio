/* Rà độ mạnh từng chiêu (thử ở mọi lớp được dùng, lấy lớp tốt nhất): một hiệp khách cấp 30 mang đúng một chiêu ở tầng 5, cùng 3 đồng đội đánh thường,
   đấu ải 2-3 nhiều lần. In win rate, sát thương/hồi máu của người mang chiêu (so với khi không có chiêu).
   Chạy: node tools/art-sim.mjs [số trận=60] [tầng=5] [ải=5 (0 = ải 1-1)] */
import {loadGame} from '../test/harness.mjs';
const N=+process.argv[2]||60,T=+process.argv[3]||5,SI=+process.argv[4]||5;
const HERO={kiem:'luckiem',quyen:'tieuho',cham:'tieulinh',y:'dinhthao'};
function run(aid,cls){let win=0,out=0;for(let i=0;i<N;i++){const g=loadGame(),S=g.getS();
 for(const id of Object.values(HERO)){S.owned[id]=S.owned[id]||JSON.parse(JSON.stringify(S.owned.tieuho));S.owned[id].lv=30;S.owned[id].eq={c1:null,c2:null,noi:null,khinh:null}}
 const me=HERO[cls];if(aid){S.arts[aid]={t:T,pg:0};S.owned[me].eq.c1=aid}
 S.team=[HERO.kiem,HERO.quyen,null,HERO.cham,HERO.y,null];const b=g.newBattle(SI,S.team,true);g.runBattle(b);if(b.over.win)win++;
 const u=b.units.find(u=>u.id===me);out+=u.rec.dmg+u.rec.heal*1.5}return{win:win/N,out:out/N}}
const g=loadGame(),rows=[];const base={};for(const c in HERO)base[c]=run(null,c);
for(const a of g.ARTS.filter(a=>a.k==='chieu')){let best=null;for(const cls of a.cls){const r=run(a.id,cls),x={a:a.n,r:a.r,cls,win:r.win,gain:r.out/base[cls].out};if(!best||x.win>best.win||(x.win===best.win&&x.gain>best.gain))best=x}rows.push(best)}
rows.sort((x,y)=>x.r-y.r||y.win-x.win||y.gain-x.gain);
console.log(`Ải ${SI+1}, tầng ${T}, ${N} trận. Gốc (đánh thường): `+Object.entries(base).map(([c,v])=>`${c} thắng ${Math.round(v.win*100)}%`).join(', '));
console.log('bậc  lớp    thắng  xuất lực  chiêu');
for(const x of rows)console.log(`${['Lam','Tím','Vàng'][x.r].padEnd(4)} ${x.cls.padEnd(6)} ${String(Math.round(x.win*100)).padStart(4)}%  ×${x.gain.toFixed(2).padStart(5)}   ${x.a}`);
