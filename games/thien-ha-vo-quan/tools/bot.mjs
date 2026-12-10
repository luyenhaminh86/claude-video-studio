// Bot chơi thử để cân bằng: mô phỏng người chơi tham lam, in ra thời điểm hạ từng trùm.
import {loadGame} from '../test/harness.mjs';
const G=loadGame();let T=1.7e12;G.setNow(()=>T);G.fresh();const S=G.getS();
const H=+(process.argv[2]||40)*3600,STEP=60;let fights=0,lastLog='';
const log=m=>{console.log(`${(T-1.7e12)/36e5|0}h${String(((T-1.7e12)/6e4|0)%60).padStart(2,'0')} ${m}`)};
function manage(){
 // xây/nâng: ưu tiên công trình rẻ nhất trong danh sách có ích
 const pri=['sanh','xa','ruong','tieu','vo','lo','duoc','kinh'];
 for(let k=0;k<3;k++){const c=pri.filter(b=>!G.canUp(b)).sort((a,b)=>G.upCost(a,S.b[a]+1).bac-G.upCost(b,S.b[b]+1).bac+(a==='sanh'?-1e9:0));if(c[0])G.startUp(c[0]);else break}
 if(S.ds.length<G.cap()){const i=S.cand.map((d,i)=>[d,i]).sort((a,b)=>b[0].r-a[0].r).find(([d])=>{const c=G.hireCost(d);return S.res.bac>=c.bac*1.5&&S.res.danh>=c.danh});if(i)G.hire(i[1])}
 for(const d of S.ds)if(!G.canBrk(d))G.breakthrough(d);
 const top=S.ds.filter(d=>!d.away).sort((a,b)=>G.power(b)-G.power(a));
 // trang bị
 const ft=G.forgeTier();if(ft>=0){for(const d of top.slice(0,G.teamMax())){for(const k of ['w','a']){const cur=G.item(k==='w'?d.w:d.ar);
  if((!cur||cur.t<ft)&&S.res.thiet>G.craftCost(ft).thiet*1.2&&S.res.bac>G.craftCost(ft).bac*2){const art=G.ART[d.eq.c];const it=G.craft(k,art&&art.ty!=='y'?art.ty:'kiem',ft);if(it)G.equip(d,it)}}}}
 // việc: lương trước, rồi bạc, sắt, thuốc, võ
 for(const d of S.ds)if(!d.away&&d.task!=='kinh')d.task=null;
 const need=S.ds.length;const order=[];let food=0;
 const free=S.ds.filter(d=>!d.away&&!d.task);
 const want=['ruong','tieu','lo','duoc','vo','ruong','tieu','vo','lo','duoc','vo','tieu','vo'];
 for(const k of want){if(!free.length)break;if(S.ds.filter(x=>x.task===k).length>=G.slots(k))continue;
  if(k==='ruong'&&G.rates().luong>=need*1.1&&S.res.luong>100)continue;free.shift().task=k}
 for(const d of free)G.assign(d,'vo');
 // học võ
 const tm=G.tierMax();if(tm>=0&&!S.ds.some(d=>d.stud)){for(const d of top.slice(0,4)){const a=S.lib.filter(a=>!d.arts.includes(a)&&G.ART[a].t<=tm).sort((x,y)=>G.ART[y].t-G.ART[x].t)[0];if(a){G.study(d,a);break}}}
 for(const d of S.ds){for(const a of d.arts){const A=G.ART[a];if(A.p){if(!d.eq.n||G.ART[d.eq.n].t<A.t)d.eq.n=a}else if(A.k!=='heal'&&A.k!=='healall'&&(!d.eq.c||G.ART[d.eq.c].t<A.t))d.eq.c=a}}
 // lịch luyện bằng người thừa
 for(const x of S.disp.slice())if(T>=x.end)G.claimDisp(x);
}
function fight(){const ns=G.nextStage();if(!ns)return;const [ri,s]=ns;
 const team=S.ds.filter(d=>!d.away&&!d.stud).sort((a,b)=>G.power(b)-G.power(a)).slice(0,G.teamMax());
 const r=G.sim(team,G.stageFoes(ri,s),T|0);fights++;
 if(r.win){const o=G.winStage(ri,s,team.map(d=>d.id));if(process.env.V)log(`ải ${ri+1}-${s+1} lv ${team.map(d=>d.lv).join('/')}`);if(s===G.STAGES-1)log(`HẠ TRÙM vùng ${ri+1} ${G.REG[ri].n}; đội ${team.map(d=>d.lv).join('/')} sảnh${S.b.sanh} pow ${G.teamPow(team)} vs ${G.teamPow(G.stageFoes(ri,s))}`)}
 else G.loseStage(team.map(d=>d.id))}
function lei(){if(S.lei.tk>0&&S.lei.rank>1){const team=S.ds.filter(d=>!d.away).sort((a,b)=>G.power(b)-G.power(a)).slice(0,G.teamMax());
 const r=G.sim(team,G.rivalTeam(G.leiTarget()),T|0);G.leiResult(r.win)}G.leiClaim()}
let t=0;while(t<H){T+=STEP*1e3;t+=STEP;G.tick(STEP);if(t%300===0){manage();lei();while(G.questReady())G.questClaim()}if(t%180===0){fight()}
 if(!G.nextStage()){log('PHÁ ĐẢO');break}}
console.log('Kết thúc:',JSON.stringify({lv:S.ds.map(d=>d.lv+'/'+d.re),b:S.b,res:Object.fromEntries(Object.entries(S.res).map(([k,v])=>[k,v|0])),q:S.q,lei:S.lei.rank,fights,lib:S.lib.length}));
if(process.env.DBG){const ns=G.nextStage();if(ns){const team=S.ds.filter(d=>!d.away&&!d.stud).sort((a,b)=>G.power(b)-G.power(a)).slice(0,G.teamMax());const f=G.stageFoes(...ns);
 console.log(ns,team.map(d=>[d.lv,G.power(d),JSON.stringify(G.stats(d)),d.eq.c,d.w,d.ar].join(' ')).join('\n'));console.log(f.map(d=>[d.lv,G.power(d),JSON.stringify(G.stats(d)),d.eq.c].join(' ')).join('\n'));
 let w=0;for(let i=0;i<20;i++)w+=G.sim(team,f,i).win;console.log('win',w,'/20');const r=G.sim(team,f,3);console.log(r.log.length,r.end)}}
