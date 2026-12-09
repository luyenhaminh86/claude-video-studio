// Mô phỏng một người chơi tự động chơi từ đầu đến hết game để đo độ khó và tốc độ kiếm tài nguyên.
// Dùng: node tools/balance-sim.mjs [số lượt chạy=5] [--csv]
// Giả định về người chơi:
//  - Đánh ở tốc độ ×2, mỗi trận tốn thêm 10 giây thao tác.
//  - Cứ 30 phút chơi thì nghỉ 2 giờ: nhận bế quan 2 giờ và đả tọa 5 lượt (trúng trung bình 60%).
//  - Tiêu tài nguyên tham lam: lĩnh ngộ/tăng tầng võ công, đột phá, thăng cấp người thấp nhất, đả thông kinh mạch, chiêu mộ.
//  - Thua thì đánh lại ải cao nhất đã qua để kiếm vàng rồi thử lại.
//  - Mỗi lần nghỉ cũng làm việc ngày: luyện 2 mẻ đan, đánh 2 lượt phó bản (xoay vòng 4 loại), thử Ải tinh anh chưa đủ sao.
//  - Thức tỉnh hiệp khách 5 sao khi đủ mảnh và vàng.
import {loadGame} from '../test/harness.mjs';

const RUNS=+process.argv[2]||5,CSV=process.argv.includes('--csv');
const FRONT=new Set(['quyen','kiem']);

function playthrough(){
 const g=loadGame(),S=g.getS();let play=0,battles=0,sinceBreak=0,wall=0;const rows=[];
 const team=()=>S.team.filter(Boolean);
 const autoEquip=()=>{const used=new Set();for(const id of Object.keys(S.owned))for(const k in S.owned[id].eq)if(S.owned[id].eq[k]){if(!team().includes(id))S.owned[id].eq[k]=null;else used.add(S.owned[id].eq[k])}
  for(const id of team()){const h=g.HD[id],o=S.owned[id];
   for(const [slot,kind,rl] of [['c1','chieu',0],['noi','noi',0],['c2','chieu',1],['khinh','khinh',2]]){if(o.rl<rl)continue;
    const cand=g.ARTS.filter(a=>a.k===kind&&S.arts[a.id]?.t>0&&(kind!=='chieu'||a.cls.includes(h.c))&&(!used.has(a.id)||o.eq[slot]===a.id));
    const score=a=>(a.r*2+S.arts[a.id].t*.3)*(a.ph===h.ph?1.3:1)*(kind==='chieu'&&a.ty==='heal'&&h.c!=='y'?.3:1);
    cand.sort((a,b)=>score(b)-score(a));const best=cand[0];
    if(best&&best.id!==o.eq[slot]){if(o.eq[slot])used.delete(o.eq[slot]);o.eq[slot]=best.id;used.add(best.id)}}}};
 const fixTeam=()=>{const ids=Object.keys(S.owned).sort((a,b)=>g.pow(g.full(b))-g.pow(g.full(a))).slice(0,5);
  const fr=ids.filter(id=>FRONT.has(g.HD[id].c)),bk=ids.filter(id=>!FRONT.has(g.HD[id].c));const t=[null,null,null,null,null,null];
  const order=[...fr.slice(0,3),...bk,...fr.slice(3)];let f=0,k=3;for(const id of order){if(FRONT.has(g.HD[id].c)&&f<3)t[f++]=id;else if(k<6)t[k++]=id;else t[f++]=id}S.team=t};
 const spend=()=>{
  // chiêu mộ
  while(S.gems>=100){S.gems-=100;const r=Math.random(),rr=r<.05?2:r<.3?1:0;const list=Object.values(g.HD).filter(x=>x.r===rr),h=list[Math.floor(Math.random()*list.length)];
   if(S.owned[h.id])S.owned[h.id].sh+=10;else S.owned[h.id]=g.newHero()}
  for(const o of Object.values(S.owned))while(o.st<5&&o.sh>=g.starCost(o.st)){o.sh-=g.starCost(o.st);o.st++}
  fixTeam();for(const id of team())g.awaken(id);
  // võ công: lĩnh ngộ mọi môn đủ trang, tăng tầng môn đang dùng
  for(const a of g.ARTS){const s=S.arts[a.id];if(s&&!s.t&&s.pg>=5){s.pg-=5;s.t=1}}
  autoEquip();
  const usedArts=[...new Set(team().flatMap(id=>Object.values(S.owned[id].eq).filter(Boolean)))];
  let changed=true;while(changed){changed=false;for(const a of usedArts){const s=S.arts[a],c=g.artCost(g.AD[a],s.t);if(s.t<10&&s.pg>=c.pg&&S.gold>=c.g){s.pg-=c.pg;S.gold-=c.g;s.t++;changed=true}}}
  // đột phá cảnh giới
  for(const id of team()){const o=S.owned[id],NR=g.REALMS[o.rl+1];if(NR&&g.realmReq(o).every(Boolean)){S.qi-=NR.qi;S.gold-=NR.g;o.rl++}}
  autoEquip();
  // kinh mạch
  while(S.mer<g.MERN&&!(S.mer>=96&&S.cleared<11)&&S.qi>=g.merCost(S.mer)){S.qi-=g.merCost(S.mer);if(S.mer%8===7)g.breakMer();else S.mer++}
  // trang bị: mặc đồ tốt nhất, phân giải đồ Phàm/Lục thừa
  g.autoGear();for(const it of S.inv.slice())if(it.q<=1&&!Object.values(S.owned).some(o=>Object.values(o.gear||{}).includes(it.u)))g.dismantle(it.u);
  // thăng cấp người thấp nhất
  for(;;){const ids=team().filter(id=>S.owned[id].lv<g.REALMS[S.owned[id].rl].cap).sort((a,b)=>S.owned[a].lv-S.owned[b].lv);if(!ids.length)break;const o=S.owned[ids[0]],c=g.lvCost(o.lv);if(S.gold<c)break;S.gold-=c;o.lv++}
  // trận pháp: chọn trận mạnh nhất bày được, vàng dư nâng cấp trận đang dùng
  {const k=g.tranBest(S.team);g.tranSet(k);if(k)for(let i=0;i<4;i++){const c=g.tranCost(k);if(!c||S.gold<c*4)break;g.tranUp(k)}}
  // vàng thừa (đã kịch cấp) đem cường hóa đồ đang mặc
  const reserve=Math.max(0,...team().map(id=>{const o=S.owned[id],NR=g.REALMS[o.rl+1];return NR?NR.g*1.2:0}));
  for(let k=0;k<40&&S.gold>reserve;k++){const ws=team().flatMap(id=>Object.values(S.owned[id].gear||{})).filter(Boolean).map(u=>S.inv.find(x=>x.u===u)).filter(Boolean).sort((a,b)=>a.en-b.en);if(!ws.length||!g.enhance(ws[0].u))break}};
 // Tàng Kinh Các: mỗi lần nghỉ ghé mua tàn quyển bằng vàng (giống công thức shopRoll trong 70-ui.js)
 const shop=()=>{for(let i=0;i<4;i++){const a=g.pickArt(i===3?.5:.06),q=1+Math.floor(Math.random()*3);if(a.r===2)continue;const p=Math.round(q*(80+120*a.r)*(1+Math.max(0,S.cleared)*.08));if(S.gold>=p*2){S.gold-=p;g.addPg(a.id,q)}}};
 const extra=b=>{battles++;const t=b.time/2+10;play+=t;wall+=t};
 /* Việc ngày trong mỗi lần nghỉ: đan dược, phó bản, ải tinh anh */
 let dk=0;const daily=()=>{
  for(let i=0;i<2;i++){const p=['daihoan','tieuhoan'].find(p=>g.canBrew(p));if(!p)break;g.brew(p);S.lo.end=0;const r=g.collect();
   if(r&&r.ok){const id=team().find(id=>((S.owned[id].pl||{})[p]||0)<(p==='daihoan'?3:5));if(id)g.takePill(p,id)}}
  for(let i=0;i<2;i++){let lv=Math.max(1,Math.min(10,Math.floor((S.cleared+1)/4)+1));const si=Math.min(g.NST-1,(lv-1)*4+2);
   const b=g.runBattle(g.newBattle(si,S.team,true,{kind:'dungeon',foes:g.stageFoes(si).map(f=>({...f,p:f.p*.9})).map(f=>({f,st:g.foeFull(f,si)}))}));extra(b);if(!b.over.win)continue;
   const k=dk++%4;if(k===0)S.gold+=g.stageGold(si)*6;else if(k===1)S.qi+=g.stageQi(si)*6;else if(k===2){for(let j=0;j<2+Math.floor(lv/2);j++)g.addPg(g.pickArt(.05+lv*.02).id,1)}else{S.mat+=3+lv*2;g.herbDrop(si);g.herbDrop(si)}}
  for(let si=0,n=0;si<=S.cleared&&n<3;si++){if(!g.hardOpen(si)||g.starN(S.hard[si]||0)===3)continue;n++;const b=g.runBattle(g.newBattle(si,S.team,true,g.hardSpec(si)));extra(b);g.grantHard(si,b)}};
 const breakTime=()=>{const ir=g.idleRate();S.gold+=2*ir.g;S.qi+=2*ir.q;shop();daily();S.qi+=Math.round(5*8*.6*(15+4*(S.cleared+1))*1.4)};
 const fight=si=>{const b=g.runBattle(g.newBattle(si,S.team,true));battles++;const t=b.time/2+10;play+=t;sinceBreak+=t;wall+=t;if(sinceBreak>=1800){sinceBreak=0;wall+=7200;breakTime()}return b.over.win};
 const winRate=(si,n=20)=>{let w=0;for(let i=0;i<n;i++){const b=g.runBattle(g.newBattle(si,S.team,true));if(b.over.win)w++}return w/n};
 while(S.cleared<g.NST-1&&battles<6000){const si=S.cleared+1;spend();
  const first=winRate(si),tp=g.teamPow(),ep=g.stageFoes(si).reduce((a,f)=>a+g.pow(g.foeFull(f,si)),0);let tries=0,farm=0;const t0=play;
  // người chơi thật: thấy đánh không lại thì đi cày ải cũ cho đến khi tự tin rồi mới đánh
  while(S.cleared>=0&&winRate(si,10)<.5&&battles<6000){for(let i=0;i<3&&S.cleared>=0;i++){if(fight(S.cleared)){g.grantWin(S.cleared);farm++}}spend()}
  while(battles<6000){tries++;if(fight(si)){g.grantWin(si);break}
   for(let i=0;i<3&&S.cleared>=0;i++){if(fight(S.cleared)){g.grantWin(S.cleared);farm++}}spend()}
  const lv=team().map(id=>S.owned[id].lv);rows.push({si,first,wall:wall/60,gold:S.gold,qi:S.qi,gems:S.gems,stars:team().map(id=>S.owned[id].st).join(''),tries,farm,mins:(play-t0)/60,total:play/60,lv:lv.reduce((a,b)=>a+b,0)/lv.length,rl:Math.max(...team().map(id=>S.owned[id].rl)),mer:S.mer,tp,ep})}
 return rows}

if(process.argv.includes("--debug")){for(const r of playthrough())console.log(r.si,Math.round(r.gold),Math.round(r.qi),r.gems,r.stars,r.lv.toFixed(1),r.rl,r.mer);process.exit()}
const all=Array.from({length:RUNS},playthrough),n=all[0].length;
const avg=(si,k)=>all.reduce((a,r)=>a+(r[si]?r[si][k]:0),0)/all.length;
const name=si=>`${Math.floor(si/6)+1}-${si%6+1}`;
if(CSV){console.log('ai,tile_thang_lan_dau,so_lan_thu,tran_cay,phut_cho_ai,tong_phut,cap_tb,canh_gioi,kinh_mach,luc_chien_doi,luc_chien_dich');
 for(let si=0;si<n;si++)console.log([name(si),...['first','tries','farm','mins','total','lv','rl','mer','tp','ep'].map(k=>avg(si,k).toFixed(2))].join(','))}
else{console.log(`Mô phỏng ${RUNS} lượt chơi từ đầu (tốc độ ×2, nghỉ 2 giờ sau mỗi 30 phút chơi)\n`);
 console.log('Ải    Thắng lần đầu  Lần thử  Trận cày  Phút/ải  Tổng phút  Cấp TB  Cảnh giới  Kinh mạch  Lực chiến đội/địch');
 for(let si=0;si<n;si++)console.log(`${name(si).padEnd(5)} ${(avg(si,'first')*100).toFixed(0).padStart(8)}%   ${avg(si,'tries').toFixed(1).padStart(7)}  ${avg(si,'farm').toFixed(1).padStart(8)}  ${avg(si,'mins').toFixed(1).padStart(7)}  ${avg(si,'total').toFixed(0).padStart(9)}  ${avg(si,'lv').toFixed(1).padStart(6)}  ${avg(si,'rl').toFixed(1).padStart(9)}  ${avg(si,'mer').toFixed(0).padStart(9)}  ${avg(si,'tp').toFixed(0).padStart(8)}/${avg(si,'ep').toFixed(0)}`);
 const ch=Array.from({length:Math.ceil(n/6)},(_,c)=>c).map(c=>avg(Math.min(n-1,c*6+5),'total')-(c?avg(c*6-1,'total'):0));
 console.log(`\nThời gian chơi mỗi chương (phút): ${ch.map(x=>x.toFixed(0)).join(' / ')}`)}
