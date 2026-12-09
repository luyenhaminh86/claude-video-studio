/* ---- STATS ---- */
function apt(id){const a=HD[id].apt,s=S.owned[id].st-1;return{cc:a[0]+s,ld:a[1]+s,lm:a[2]+s,nt:a[3]+s}}
const sect=(aid,hid)=>AD[aid].ph===HD[hid].ph;
function artMult(aid,hid){return(sect(aid,hid)?1.3:1)*(1+apt(hid).nt*.02)}
function pasFx(aid,hid,t){const a=AD[aid];t=t||(S.arts[aid]?S.arts[aid].t:0);if(!t)return{};const m=hid?artMult(aid,hid):1,f=a.fx(t),o={};for(const k in f)o[k]=k==='poiImm'?f[k]:f[k]*m;
 const ms=msOf(a);[5,10].forEach((L,i)=>{if(t>=L)for(const k in ms[i])o[k]=k==='poiImm'?1:(o[k]||0)+ms[i][k]});return o}
function merB(){const o={};for(let k=0;k<S.mer;k++){const m=MER[Math.floor(k/8)];o[m.k]=(o[m.k]||0)+m.v}const c=Math.floor(Math.min(S.mer,MER12)/8)*2;if(c)['slP','ngP','ncP','tpP','dbP'].forEach(k=>o[k]=(o[k]||0)+c);
 for(const ch of CHU)if(S.mer>=ch.at)for(const k in ch.fx)o[k]=(o[k]||0)+ch.fx[k];
 if(thnLeft()>0)['slP','ngP','ncP','tpP','dbP'].forEach(k=>o[k]=(o[k]||0)-15);return o}
/* Tẩu hỏa nhập ma: còn bao nhiêu mili-giây */
const thnLeft=()=>Math.max(0,(S.thn||0)-Date.now());
const addFx=(o,f)=>{for(const k in f)o[k]=(o[k]||0)+f[k];return o};
const GROW={sl:'cc',db:'cc',ng:'ld',tp:'lm',nc:'nt'},GR0={sl:.06,db:.05,ng:.06,tp:.05,nc:.06};
function skillOf(aid,t,m,st,cls){const a=AD[aid],sk=skill0(a,t,m,st,cls),ms=msOf(a);if(t>=5)applyMod(sk,ms[0]);if(t>=10)applyMod(sk,ms[1]);return sk}
function skill0(a,t,m,st,cls){const aid=a.id;return{a:aid,n:a.n,t,mp:a.mp,tg:a.tg,ty:a.ty,x:a.x,pw:Object.entries(a.f).reduce((s,[k,v])=>s+v*st[k],0)*(1+.12*(t-1))*m,pj:a.ty!=='ng'||cls==='cham'||a.tg==='all'||a.tg==='rand'}}
function full(id,tb){const h=HD[id],o=S.owned[id],ap=apt(id),R=REALMS[o.rl],rm=RAR[h.r].m,L=o.lv-1,b=CLS[h.c].b;
 const pas=tb?{...tb}:{},M=merB(),G=gearOf(id);['noi','khinh'].forEach(s=>{if(o.eq[s])addFx(pas,pasFx(o.eq[s],id))});addFx(pas,talFx(id,o.aw));{const t=SIG_T(o.lv);for(const a of sigOpen(id,o.lv))if(AD[a].k==='noi'){const f=AD[a].fx(t),sm=artMult(a,id);for(const k in f)pas[k]=(pas[k]||0)+(k==='poiImm'?f[k]:f[k]*sm)}}addFx(pas,pillStat(o));if(o.aw)for(const k of['sl','ng','nc','tp','db'])pas[k+'P']=(pas[k+'P']||0)+10;
 const nP=o=>Object.fromEntries(Object.entries(o).filter(([k])=>!k.endsWith('P'))),st={cls:h.c,fx:addFx(addFx(nP(pas),nP(M)),G.fx),parts:{},sets:G.sets};
 for(const k in b){const base=b[k]*rm,lv=base*(1+L*(GR0[k]+.012*ap[GROW[k]])),wP=pas[k+'P']||0,mP=M[k+'P']||0,gF=G.flat[k]||0,gP=G.P[k+'P']||0;st[k]=Math.round((lv*R.m+gF)*(1+(wP+mP+gP)/100));st.parts[k]=[base,lv,lv*R.m,wP,mP,gF,gP]}
 const rb=1+(o.rl>=3?.1:0)+(o.rl>=4?.1:0);
 st.sk=['c1','c2'].map(s=>o.eq[s]).filter(a=>a&&S.arts[a]&&S.arts[a].t).map(a=>skillOf(a,S.arts[a].t,artMult(a,id)*rb,st,h.c));
 for(const a of sigOpen(id,o.lv))if(AD[a].k==='chieu')st.sk.push(skillOf(a,SIG_T(o.lv),artMult(a,id)*rb,st,h.c));
 st.selfCombo=[];for(const c of COMBO)if(c.t==='self'&&o.eq.noi===c.a[0]&&S.arts[c.a[0]]&&S.arts[c.a[0]].t){const sk=st.sk.find(k=>k.a===c.a[1]);if(sk){applyMod(sk,c.mod);st.selfCombo.push(c.id)}}
 return st}
/* Tăng cường một chiêu theo tương hợp nội công – chiêu thức */
function applyMod(sk,m){if(m.mp)sk.mp=Math.max(10,sk.mp+m.mp);if(m.m)sk.pw*=m.m;if(m.x){const x={...sk.x};for(const k in m.x)x[k]=(x[k]||0)+m.x[k];sk.x=x}}
/* Hợp kích đôi đang có trong một đội (mảng id). Trả về [{c,a:id người ra chiêu,b:id người phối hợp}] */
function teamCombos(team){const out=[],ids=team.filter(Boolean),has=(id,a)=>['c1','c2'].some(s=>S.owned[id].eq[s]===a)&&S.arts[a]&&S.arts[a].t;
 for(const c of COMBO){if(c.t!=='pair')continue;const A=ids.find(id=>has(id,c.a[0])),Bq=ids.find(id=>id!==A&&has(id,c.a[1]));if(A&&Bq)out.push({c,a:A,b:Bq})}return out}
function foeFull(f,si){const b=CLS[f.c].b,bo=!!f.boss,st={cls:f.c,fx:{},parts:{}},bm={sl:3.2,ng:1.4,nc:1.4,tp:1.15,db:1.2};
 for(const k in b)st[k]=Math.round(b[k]*f.p*(bo?bm[k]:1)*(k==='tp'?1:1));
 const t=Math.min(10,1+Math.floor(si/4));if(f.pas){const pf=pasFx(f.pas,null,t);for(const k of['sl','ng','nc','tp','db'])if(pf[k+'P'])st[k]=Math.round(st[k]*(1+pf[k+'P']/100));addFx(st.fx,Object.fromEntries(Object.entries(pf).filter(([k])=>!k.endsWith('P'))))}
 st.sk=(f.sk||[]).map(a=>skillOf(a,t,1,st,f.c));return st}
const pow=s=>Math.round(s.sl*.25+(s.ng+s.nc)*2.2+s.tp*2+s.db*2)*(1+.08*s.sk.length)|0;
const teamPow=()=>S.team.reduce((a,id,i)=>a+(id?pow(full(id,tranB(i,S.team))):0),0);
/* tương quan thuộc tính giữa hai bên */
/* Tương quan giữa hai bên. ty: loại đòn 'ng' (ngoại công) hoặc 'nc' (nội công).
   Thân pháp né đòn ngoại công; đòn nội công là kình lực lan tỏa nên chỉ né được một nửa.
   Độ bền đỡ đòn ngoại công; nội công hóa giải đòn nội công (cả hai giảm nửa sát thương). */
const R_={dodge:(d,a,ty='ng')=>(clamp(8+20*(d.tp/a.tp-1),2,45)+(d.fx.dodge||0))*(ty==='nc'?.5:1),crit:(a,d)=>clamp(5+12*(a.tp/d.tp-1),2,40)+(a.fx.crit||0),block:(d,a)=>Math.min(40,30*d.db/(d.db+a.ng)+(d.fx.block||0)),iblock:(d,a)=>Math.min(40,30*d.nc/(d.nc+a.nc)+(d.fx.iblock||0)),res:(d,a)=>clamp(50*d.db/(d.db+a.nc)+(d.fx.res||0),0,75),
 dmg:(pw,ty,d)=>ty==='ng'?pw*pw/(pw+d.db*1.2):pw*pw/(pw+d.nc*.6+d.db*.4)};
const lvCost=lv=>Math.floor(8+.9*Math.pow(lv,1.75));
const artCost=(a,t)=>({pg:t?2*t:5,g:t?80*t*t*(a.r+1):0});
const starCost=st=>5*st;
/* Sao tối thiểu để đột phá lên cảnh giới k (1..4). */
const STAR_NEED=[0,1,1,2,3];
/* hiệp khách đã thức tỉnh: áo đổi sang màu điểm nhấn, viền vàng */
const lookOf=id=>{const h=HD[id],o=S.owned[id];return o&&o.aw?{...h,n:h.n+'*',a:'#ffd84a',aw:1}:h};
/* Thức tỉnh: đủ 5 sao, 30 mảnh hồn, 20.000 vàng */
const awReq=o=>[o.st>=5,o.sh>=AW_COST.sh,S.gold>=AW_COST.g];
function awaken(id){const o=S.owned[id];if(o.aw||!awReq(o).every(Boolean))return false;o.sh-=AW_COST.sh;S.gold-=AW_COST.g;o.aw=1;return true}
/* Truyền công: người cho về cấp 1, 80% số vàng đã dùng để thăng cấp người đó chuyển thành cấp cho người nhận (đến giới hạn cảnh giới), phần dư hoàn lại vàng. */
function tcValue(id){const o=S.owned[id];let g=0;for(let l=1;l<o.lv;l++)g+=lvCost(l);return Math.floor(g*.8)}
function transfer(from,to){const a=S.owned[from],o=S.owned[to];if(!a||!o||from===to||a.lv<2||S.team.includes(from))return null;
 let pool=tcValue(from);const lv0=o.lv,cap=REALMS[o.rl].cap;while(o.lv<cap&&pool>=lvCost(o.lv)){pool-=lvCost(o.lv);o.lv++}
 a.lv=1;S.gold+=pool;return{lv:o.lv-lv0,refund:pool}}
/* Điều kiện đột phá cảnh giới kế tiếp: [đủ cấp, đủ sao, đủ chân khí, đủ vàng]; null nếu đã tối đa. */
const realmReq=o=>{const NR=REALMS[o.rl+1];return NR?[o.lv>=REALMS[o.rl].cap,o.st>=STAR_NEED[o.rl+1],S.qi>=NR.qi,S.gold>=NR.g]:null};
const merCost=k=>Math.floor(30+12*Math.pow(k,1.5));
const merChance=()=>Math.min(100,(S.mer>=MER12?40:60)+15*S.mfail+(S.pillB||0));
/* Xung quan (huyệt cuối mỗi kinh). Trả về 'ok' | 'fail' | 'thn' (thất bại và tẩu hỏa nhập ma). Nguy cơ tẩu hỏa: từ lần thất bại thứ 2 liên tiếp, 25% (kỳ kinh 40%), giảm nhờ đan dược. */
function breakMer(){if(Math.random()*100<merChance()){S.mer++;S.mfail=0;S.pillB=0;return'ok'}
 S.mfail++;S.pillB=0;const risk=S.mfail>=2?Math.max(0,(S.mer>=MER12?40:25)-(S.pillG||0)):0;S.pillG=0;
 if(Math.random()*100<risk){S.thn=Date.now()+18e5;return'thn'}return'fail'}
const idleRate=()=>({g:120+60*(S.cleared+1),q:Math.round(40*Math.pow(1.12,S.cleared+1))});
/* Thu hoạch bế quan: vàng + chân khí cho kho chung; hiệp khách được chọn bế quan (tối đa 2) nhận thêm công lực bằng 60% số vàng, đổi thành cấp */
function claimIdle(){const a=idleAmt(),h=Math.min(8,(Date.now()-S.idle)/36e5),lv={};S.gold+=a.g;S.qi+=a.q;S.idle=Date.now();
 for(const id of S.bq||[]){const o=S.owned[id];if(!o)continue;o.bqx=(o.bqx||0)+Math.floor(h*idleRate().g*.6);const l0=o.lv,cap=REALMS[o.rl].cap;
  while(o.lv<cap&&o.bqx>=lvCost(o.lv)){o.bqx-=lvCost(o.lv);o.lv++}if(o.lv>=cap)o.bqx=Math.min(o.bqx,lvCost(o.lv)*2);if(o.lv>l0)lv[id]=o.lv-l0}
 return{...a,lv}}
/* Tâm cảnh: tối đa 5 lượt đả tọa, hồi 1 lượt mỗi 20 phút */
function dzAvail(){const now=Date.now();if(!S.dz)S.dz={n:5,t:now};const add=Math.floor((now-S.dz.t)/12e5);if(add>0){S.dz.n=Math.min(5,S.dz.n+add);S.dz.t=S.dz.n>=5?now:S.dz.t+add*12e5}return S.dz.n}
const dzStyles=()=>Object.keys(DZSTY).filter(k=>!DZSTY[k].ph||ARTS.some(a=>a.k==='noi'&&DZSTY[k].ph.includes(a.ph)&&S.arts[a.id]&&S.arts[a.id].t));
function toggleBq(id){S.bq=S.bq||[];const i=S.bq.indexOf(id);if(i>=0){S.bq.splice(i,1);return true}if(S.bq.length>=2||!S.owned[id])return false;S.bq.push(id);return true}
const idleAmt=()=>{const h=Math.min(8,(Date.now()-S.idle)/36e5),r=idleRate();return{g:Math.floor(h*r.g),q:Math.floor(h*r.q)}};
function rng(seed){let s=seed*7919+13;return()=>(s=(s*9301+49297)%233280)/233280}
function rawFoes(si,p){const r=rng(si+3),boss=si%6===5,front=[0,1,2],back=[3,4,5],out=[];
 if(boss){out.push({...CH[Math.floor(si/6)].boss,slot:1,boss:true,p});front.splice(1,1)}
 const n=boss?Math.min(4,1+Math.floor(si/6)):Math.min(5,2+Math.floor(si/3));
 const FP=FOES.filter(f=>(f.ch||0)<=Math.floor(si/6));for(let i=0;i<n;i++){const f=FP[Math.floor(r()*FP.length)],rg=f.c==='cham'||f.c==='y';const arr=rg?(back.length?back:front):(front.length?front:back);out.push({...f,slot:arr.shift(),p})}
 if(!boss&&out.every(f=>f.slot>=3)){const mel=FP.filter(f=>f.c!=='cham'&&f.c!=='y');out[0]={...mel[Math.floor(r()*mel.length)],slot:0,p}}
 return out}
/* Lực chiến mục tiêu của ải: mỗi ải nhân thêm hệ số tăng trưởng của chương, ải trùm mạnh hơn ải thường. Chỉnh độ khó ở đây. */
const STAGE_E0=900,STAGE_G=[1.19,1.18,1.14,1.10,1.075,1.06,1.04,1.045],BOSS_E=[1.08,1.08,1.08,1.08,1.08,1.08,1.02,1.03];
/* Độ khó (Cài đặt): nhân hệ số lên sức mạnh địch của mọi ải, lôi đài, thế giới boss */
const DIFF=[['Dễ',.6],['Thường',.78],['Khó',1]];
const diffM=()=>DIFF[typeof S!=='undefined'&&S&&DIFF[S.diff]?S.diff:1][1];
const stageTarget=si=>diffM()*stageBase(si);
const stageBase=si=>{if(si===0)return 400;/* ải nhập môn: đội mới lập, chưa bồi dưỡng vẫn thắng */let e=STAGE_E0;for(let i=0;i<si;i++)e*=STAGE_G[Math.floor(i/6)];return e*(si%6===5?BOSS_E[Math.floor(si/6)]:1)};
/* Đội hình địch ngẫu nhiên theo ải, rồi co giãn để tổng lực chiến khớp đường cong mục tiêu. */
const FOE_CACHE={};
function stageFoes(si){const ck=si+'|'+diffM();if(!FOE_CACHE[ck]){let p=1;for(let i=0;i<3;i++){const t=rawFoes(si,p).reduce((a,f)=>a+pow(foeFull(f,si)),0);p*=Math.pow(stageTarget(si)/t,1/1.3)}FOE_CACHE[ck]=rawFoes(si,p)}
 return FOE_CACHE[ck].map(f=>({...f}))}
function avgFoe(si){const fs=stageFoes(si).map(f=>foeFull(f,si)),o={fx:{}};['sl','ng','nc','tp','db'].forEach(k=>o[k]=fs.reduce((a,f)=>a+f[k],0)/fs.length);return o}
const stageGold=si=>Math.round(60+40*si)*(si%6===5?3:1);
const stageQi=si=>Math.round(12*Math.pow(1.13,si))*(si%6===5?2:1);
const stName=si=>`Ải ${Math.floor(si/6)+1}-${si%6+1}`;
const addPg=(aid,n)=>{S.arts[aid]=S.arts[aid]||{t:0,pg:0};S.arts[aid].pg+=n};
/* Phần thưởng khi thắng ải si; ghi thẳng vào S. */
/* ---- ẢI TINH ANH ----
   Mở sau khi hạ trùm chương. Địch mạnh hơn: lực chiến ×1.8. Sao: 1 thắng · 2 không ai gục · 4 thắng dưới 30 giây (lưu dạng bit). */
const HARD_P=1.5,HARD_T=30;
const hardOpen=si=>S.cleared>=Math.floor(si/6)*6+5;
const hardFoes=si=>stageFoes(si).map(f=>({...f,p:f.p*HARD_P}));
function hardSpec(si){return{kind:'hard',title:`Tinh anh ${stName(si)} · ${CH[Math.floor(si/6)].n}`,foes:hardFoes(si).map(f=>({f,st:foeFull(f,si)}))}}
const starN=m=>(m&1)+(m>>1&1)+(m>>2&1);
function grantHard(si,b){const win=b.over&&b.over.win;if(!win)return null;const al=b.units.filter(u=>u.side==='a');
 const m=1|(al.every(u=>!u.dead)?2:0)|(b.time<=HARD_T?4:0),old=S.hard[si]||0,nw=m&~old;S.hard[si]=old|m;
 const gem=15*starN(nw),g=stageGold(si)*2,q=stageQi(si)*2;S.gold+=g;S.qi+=q;S.gems+=gem;
 const herb=herbDrop(si),gear=[];if(Math.random()<.5){const it=rollItem(si+3);addItem(it);gear.push(it)}
 return{m,nw,g,q,gem,herb,gear}}
function grantWin(si){const g=stageGold(si),q=stageQi(si),first=si>S.cleared,gem=first?(si%6===5?100:20):(si%6===5?6:2),drops={};
 const n=1+(Math.random()<.35?1:0);for(let i=0;i<n;i++){const a=pickArt(si>=12?.08:.03);drops[a.id]=(drops[a.id]||0)+1}
 if(first&&si%6===5){let a;do a=pickArt(.25);while(a.r<1);drops[a.id]=(drops[a.id]||0)+5}
 for(const a in drops)addPg(a,drops[a]);S.gold+=g;S.qi+=q;S.gems+=gem;const gear=gearDrop(si,first),herb=herbDrop(si);if(first)S.cleared=si;return{g,q,gem,first,drops,gear,herb}}

