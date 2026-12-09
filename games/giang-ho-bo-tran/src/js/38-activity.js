/* ---- HOẠT ĐỘNG: luận kiếm, phó bản ngày, boss thế giới, nhiệm vụ ngày, thành tựu, điểm danh ---- */
const dayKey=(t=Date.now())=>{const d=new Date(t);return`${d.getFullYear()}-${d.getMonth()+1}-${d.getDate()}`};
const weekKey=(t=Date.now())=>Math.floor((t/864e5+3)/7);
/* Lượt hồi theo giờ thực: tối đa max, hồi 1 lượt mỗi ms */
function charge(o,max,ms){const now=Date.now();if(o.n>=max){o.t=now;return o.n}const add=Math.floor((now-o.t)/ms);if(add>0){o.n=Math.min(max,o.n+add);o.t=o.n>=max?now:o.t+add*ms}return o.n}
const CHG={arena:[5,2*36e5],dun:[3,4*36e5],wb:[3,4*36e5]};
const chg=k=>{S.act[k+'C']=S.act[k+'C']||{n:CHG[k][0],t:Date.now()};return charge(S.act[k+'C'],...CHG[k])};
function useChg(k){if(chg(k)<1)return false;const o=S.act[k+'C'];if(o.n>=CHG[k][0])o.t=Date.now();o.n--;return true}
function actFresh(){return{day:'',dq:{c:{},got:[]},ci:{n:0,last:''},rank:101,def:[],dlog:[],rkDay:'',wb:{wk:0,dmg:0,got:[],lv:0},ach:{},title:'',stat:{wins:0}}}
/* Sang ngày mới: làm mới nhiệm vụ, đội AI tấn công đội phòng thủ */
function actTick(){const a=S.act,d=dayKey();if(a.day===d)return false;a.day=d;a.dq={c:{},got:[]};if(a.rank<=100&&a.def.some(Boolean))defenseSim();
 const wk=weekKey();if(a.wb.wk!==wk)a.wb={wk,dmg:0,got:[],lv:Math.max(0,S.cleared)};return true}

/* ===== LUẬN KIẾM ===== hạng 1 mạnh nhất, 100 yếu nhất; người chơi chưa xếp hạng = 101 */
const arenaSi=r=>Math.max(0,Math.min(NST-1,Math.round((100-r)*(NST-1)/99)));
const arenaTarget=r=>stageTarget(arenaSi(r))*(r<=10?1.15:1);
const ARENA_N=['Thanh Long hội','Bạch Hổ đường','Chu Tước các','Huyền Vũ trang','Kim Ưng bảo','Ngọc Diện môn','Thiết Huyết bang','Phi Vân sơn trang','Lạc Hà cốc','Tàng Long tự'];
const ARENA_C={};
function arenaRaw(r,p){const g=rng(1000+r),n=Math.min(5,2+Math.floor((100-r)/25)),out=[],used=new Set();const si=arenaSi(r),fr=[0,1,2],bk=[3,4,5];
 for(let i=0;i<n;i++){let h;do h=HEROES[Math.floor(g()*HEROES.length)];while(used.has(h.id));used.add(h.id);
  const ch=ARTS.filter(a=>a.k==='chieu'&&a.cls.includes(h.c)&&a.r<=(si>=24?2:si>=8?1:0)),noi=ARTS.filter(a=>a.k==='noi'&&a.r<=(si>=16?2:1));
  const sk=[ch[Math.floor(g()*ch.length)].id];if(si>=12){const b=ch[Math.floor(g()*ch.length)].id;if(b!==sk[0])sk.push(b)}
  const rg=h.c==='cham'||h.c==='y',arr=rg?(bk.length?bk:fr):(fr.length?fr:bk);
  out.push({n:h.n,c:h.c,sk,pas:noi[Math.floor(g()*noi.length)].id,h:h.h,rb:h.rb,a:h.a,w:h.w,g:h.g,mask:false,slot:arr.shift(),p})}
 if(out.every(f=>f.slot>=3))out[0].slot=0;return out}
function arenaFoes(r){if(!ARENA_C[r]){const si=arenaSi(r);let p=1;for(let i=0;i<3;i++){const t=arenaRaw(r,p).reduce((a,f)=>a+pow(foeFull(f,si)),0);p*=arenaTarget(r)/t}ARENA_C[r]=arenaRaw(r,p)}return ARENA_C[r].map(f=>({...f}))}
const arenaName=r=>ARENA_N[r%ARENA_N.length];
/* Có thể thách đấu: 5 hạng ngay trên mình; chưa xếp hạng thì thách hạng 96–100 */
const arenaTargets=()=>{const r=S.act.rank;const lo=r>100?96:Math.max(1,r-5);const out=[];for(let k=lo;k<Math.min(r,101);k++)out.push(k);return out};
function arenaSpec(r){const si=arenaSi(r);return{kind:'arena',title:`Luận kiếm · hạng ${r}`,ci:Math.floor(si/6),rank:r,foes:arenaFoes(r).map(f=>({f,st:foeFull(f,si)}))}}
function arenaResult(r,win){const a=S.act;qInc('arena');if(win&&r<a.rank){a.rank=r;achCheck()}return a.rank}
/* Thưởng hạng mỗi ngày (nhận một lần mỗi ngày theo hạng hiện tại) */
const rankGems=r=>r>100?0:r===1?150:r<=3?120:r<=10?90:r<=30?60:r<=60?40:25;
function rankClaim(){const a=S.act;if(a.rank>100||a.rkDay===dayKey())return 0;a.rkDay=dayKey();const g=rankGems(a.rank);S.gems+=g;S.gold+=stageGold(arenaSi(a.rank))*2;return g}
const rankTitle=r=>r===1?'Thiên hạ đệ nhất':r<=3?`Thiên hạ đệ ${['','nhất','nhị','tam'][r]}`:r<=10?'Thập đại cao thủ':r<=30?'Cao thủ thành danh':r<=100?'Có danh trên Luận kiếm bảng':'Chưa xếp hạng';
/* Đội phòng thủ: mỗi ngày mới, tối đa 3 đội hạng thấp hơn (trong vòng 10 hạng) đến khiêu chiến */
function defenseSim(){const a=S.act,log=[];for(let i=0;i<3&&a.rank<=100;i++){const r=Math.min(100,a.rank+1+Math.floor(Math.random()*10));if(r<=a.rank)continue;
  const b=newBattle(arenaSi(r),a.def,true,{kind:'arenaDef',foes:arenaFoes(r).map(f=>({f,st:foeFull(f,arenaSi(r))}))});if(!b)break;runBattle(b);
  const lost=!b.over.win;log.push({r,lost,t:Date.now()});if(lost)a.rank=r}
 a.dlog=[...log,...a.dlog].slice(0,10);return log}

/* ===== PHÓ BẢN NGÀY ===== */
const DUN=[{n:'Kim Khố',k:'gold',d:'Kho vàng của tham quan — nhiều vàng.'},{n:'Linh Tuyền',k:'qi',d:'Suối linh khí — nhiều chân khí.'},{n:'Tàng Thư Lâu',k:'pg',d:'Lầu sách bỏ hoang — tàn quyển võ công.'},{n:'Binh Khí Phổ',k:'mat',d:'Kho binh khí bỏ hoang — trang bị phẩm Lam trở lên và dược liệu.'}];
const dunToday=()=>DUN[new Date().getDay()%4];
const dunMax=()=>Math.max(1,Math.min(10,Math.floor((S.cleared+1)/4)+1));
const dunSi=lv=>Math.min(NST-1,(lv-1)*4+2);
function dunSpec(lv){const si=dunSi(lv),D=dunToday();return{kind:'dungeon',title:`Phó bản ${D.n} · tầng ${lv}`,ci:Math.floor(si/6),lv,foes:stageFoes(si).map(f=>({...f,p:f.p*.9})).map(f=>({f,st:foeFull(f,si)}))}}
function dunReward(lv){const D=dunToday(),si=dunSi(lv),o={};
 if(D.k==='gold'){o.g=stageGold(si)*6;S.gold+=o.g}
 if(D.k==='qi'){o.q=stageQi(si)*6;S.qi+=o.q}
 if(D.k==='pg'){o.pg={};for(let i=0;i<2+Math.floor(lv/2);i++){const a=pickArt(.05+lv*.02);addPg(a.id,1);o.pg[a.id]=(o.pg[a.id]||0)+1}}
 if(D.k==='mat'){o.gear=[rollItem(si,Math.random()<.15+lv*.02?3:2)];o.gear.forEach(addItem);o.herb=herbDrop(si);const h=herbDrop(si);for(const k in h)o.herb[k]=(o.herb[k]||0)+h[k]}
 qInc('dun');return o}

/* ===== BOSS THẾ GIỚI ===== mỗi tuần một lượt, sát thương cộng dồn, thưởng theo mốc phần trăm sinh lực */
const WB={n:'Kim Luân Pháp Vương',hat:'lama',hc:'#f0c020',ws:'wheel',c:'quyen',sk:['hanglong','capmo'],pas:'dichcan',h:'#2a0a0a',rb:'#5a0a0a',a:'#ffd84a',w:'#ffd84a',g:'m',boss:true,slot:1};
const WB_HP=60,WB_MS=[1,3,8,15,30,50,75,100];
function wbSpec(){const si=Math.min(NST-1,S.act.wb.lv+1),f={...WB,p:stageTarget(si)/pow(foeFull({...WB,p:1},si))*.55},st=foeFull(f,si);st.sl=Math.round(st.sl*WB_HP);
 return{kind:'wboss',title:`Boss thế giới · ${WB.n}`,ci:7,limit:45,foes:[{f,st}]}}
const wbHp=()=>wbSpec().foes[0].st.sl;
function wbRecord(dmg){S.act.wb.dmg+=Math.round(dmg);qInc('wb');return S.act.wb.dmg}
const wbPct=()=>Math.min(100,S.act.wb.dmg/wbHp()*100);
function wbClaim(i){const w=S.act.wb;if(w.got.includes(i)||wbPct()<WB_MS[i])return null;w.got.push(i);const gem=10+i*10,g=stageGold(w.lv+1)*(2+i);S.gems+=gem;S.gold+=g;
 let it=null;if(i>=3){it=rollItem(w.lv+4,Math.min(4,1+Math.floor(i/2)));addItem(it)}return{gem,g,it}}

/* ===== NHIỆM VỤ NGÀY ===== */
const DQ=[{k:'win',n:'Thắng 3 trận bất kỳ',need:3},{k:'dz',n:'Đả tọa 2 lần',need:2},{k:'art',n:'Tăng tầng 1 võ công',need:1},{k:'mer',n:'Đả thông 3 huyệt',need:3},{k:'arena',n:'Luận kiếm 2 lần',need:2}];
function qInc(k,n=1){if(!S.act)return;S.act.dq.c[k]=(S.act.dq.c[k]||0)+n;if(k==='win')S.act.stat.wins++}
const dqDone=i=>(S.act.dq.c[DQ[i].k]||0)>=DQ[i].need;
function dqClaim(i){const q=S.act.dq;if(i===5){if(q.got.includes(5)||!DQ.every((_,j)=>q.got.includes(j)))return null;q.got.push(5);S.gems+=50;return{gem:50}}
 if(q.got.includes(i)||!dqDone(i))return null;q.got.push(i);S.gems+=15;const g=stageGold(Math.max(0,S.cleared))*2;S.gold+=g;return{gem:15,g}}

/* ===== ĐIỂM DANH 7 NGÀY ===== */
const CI=[{g:500},{gem:30},{herb:{lc:2,ns:2,tl:1}},{gem:50},{pill:'tieuhoan'},{g:1500},{gem:150,sh:10}];
const ciText=r=>[r.g&&`${fmt(r.g)} vàng`,r.gem&&`${r.gem} ngọc`,r.herb&&'dược liệu',r.pill&&PILL[r.pill].n,r.sh&&`${r.sh} mảnh hồn`].filter(Boolean).join(', ');
function checkIn(){const c=S.act.ci,d=dayKey();if(c.last===d)return null;const r=CI[c.n%7];c.n=c.n%7+1;c.last=d;
 if(r.g)S.gold+=r.g;if(r.gem)S.gems+=r.gem;if(r.herb)for(const k in r.herb)S.herb[k]=(S.herb[k]||0)+r.herb[k];if(r.pill)S.pill[r.pill]=(S.pill[r.pill]||0)+1;
 if(r.sh){const ids=Object.keys(S.owned);S.owned[ids[Math.floor(Math.random()*ids.length)]].sh+=r.sh}return{day:c.n,r}}

/* ===== THÀNH TỰU & DANH HIỆU ===== */
const ACH=[
 {id:'c1',n:'Bước chân giang hồ',d:'Hạ trùm chương 1',t:'Tân binh',ok:()=>S.cleared>=5,gem:30},
 {id:'c4',n:'Lừng danh bốn phương',d:'Hạ trùm chương 4',t:'Hiệp khách',ok:()=>S.cleared>=23,gem:80},
 {id:'c8',n:'Phá Hắc Mộc Nhai',d:'Hạ Đông Phương Bất Bại',t:'Cứu thế anh hùng',ok:()=>S.cleared>=47,gem:200},
 {id:'h10',n:'Bạn bè khắp chốn',d:'Có 10 hiệp khách',t:'Mạnh Thường Quân',ok:()=>Object.keys(S.owned).length>=10,gem:50},
 {id:'h24',n:'Quần hùng hội tụ',d:'Có đủ 24 hiệp khách',t:'Minh chủ',ok:()=>Object.keys(S.owned).length>=24,gem:200},
 {id:'aw',n:'Thức tỉnh',d:'Thức tỉnh một hiệp khách',t:'Người khai mở',ok:()=>Object.values(S.owned).some(o=>o.aw),gem:60},
 {id:'a10',n:'Viên mãn',d:'Một môn võ công đạt tầng 10',t:'Tông sư',ok:()=>Object.values(S.arts).some(a=>a.t>=10),gem:80},
 {id:'m96',n:'Thập nhị kinh mạch',d:'Đả thông đủ 96 huyệt',t:'Kinh mạch thông suốt',ok:()=>S.mer>=96,gem:80},
 {id:'m160',n:'Đại chu thiên',d:'Đả thông toàn bộ bát mạch',t:'Phản phác quy chân',ok:()=>S.mer>=160,gem:200},
 {id:'r10',n:'Thập đại cao thủ',d:'Vào top 10 Luận kiếm',t:'Thập đại cao thủ',ok:()=>S.act.rank<=10,gem:100},
 {id:'r1',n:'Thiên hạ đệ nhất',d:'Hạng 1 Luận kiếm',t:'Thiên hạ đệ nhất',ok:()=>S.act.rank===1,gem:300},
 {id:'s30',n:'Tinh anh',d:'Đạt 30 sao ải tinh anh',t:'Tinh anh',ok:()=>Object.values(S.hard).reduce((a,m)=>a+starN(m),0)>=30,gem:100},
 {id:'w100',n:'Bách chiến',d:'Thắng 100 trận',t:'Bách chiến bách thắng',ok:()=>S.act.stat.wins>=100,gem:60},
 {id:'rp60',n:'Đại hiệp',d:'Danh vọng chính phái 60',t:'Đại hiệp',ok:()=>S.rep>=60,gem:60},
 {id:'rm60',n:'Ma đầu',d:'Danh vọng tà phái −60',t:'Ma đầu',ok:()=>S.rep<=-60,gem:60},
 {id:'wb',n:'Đồ long',d:'Đánh boss thế giới đến 100%',t:'Đồ long dũng sĩ',ok:()=>wbPct()>=100,gem:120}];
/* Trả về danh sách thành tựu mới đạt (tự nhận ngọc) */
function achCheck(){const a=S.act,nw=[];for(const x of ACH)if(!a.ach[x.id]&&x.ok()){a.ach[x.id]=1;S.gems+=x.gem;nw.push(x)}return nw}
