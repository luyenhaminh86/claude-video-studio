// Luật chơi: kinh tế, công trình, đệ tử, rèn, học võ, lịch luyện, lôi đài, khách
const expNeed=lv=>Math.round(25*lv**1.65);
const cap=()=>2+2*S.b.xa;
const teamMax=()=>5;
const slots=k=>S.b[k]?Math.min(5,1+Math.ceil(S.b[k]/2)):0;
function eff(d){const k=(1+.05*RAR[d.r].g*(d.lv-1))*(1+.1*d.re);const o={};for(const [a] of ATTR)o[a]=d.a[a]*k;return o}

// ---------- Chỉ số chiến đấu ----------
function stats(d){const E=eff(d);
 let hp=50+E.can*9+d.lv*10,atk=6+E.luc*1.5+d.lv*1.5,def=E.can*.5+d.lv*.8,spd=90+E.than*1.5;
 let cr=Math.min(50,5+E.than*.3),dg=Math.min(30,E.than*.25);let skp=1+E.ngo*.015;
 const w=d.fw||item(d.w),ar=d.fa||item(d.ar);if(w)atk+=w.atk;if(ar){hp+=ar.hp;def+=ar.def}
 const n=ART[d.eq.n],P=n?n.p:{};hp*=1+(P.hp||0);atk*=1+(P.atk||0);def*=1+(P.def||0);spd*=1+(P.spd||0);cr+=P.cr||0;dg+=P.dg||0;
 const c=ART[d.eq.c];if(c&&w&&w.ty===c.ty)skp*=1.15;
 const m=d.mul||1;return{hp:Math.round(hp*m),atk:Math.round(atk*(m>1?1+(m-1)*.35:1)),def:Math.round(def),spd:Math.round(spd),cr,dg,skp,reg:P.reg||0,en0:P.en||0}}
function power(d){const s=stats(d),c=ART[d.eq.c];
 return Math.round((s.hp*.3+s.atk*2.6+s.def*2.2)*(1+(s.spd-100)/300)*(1+s.cr/200)*(c?1+.1*(c.t+1)*s.skp:1))}
const teamPow=ds=>ds.reduce((a,d)=>a+power(d),0);

// ---------- Sản xuất ----------
function workRate(k,d){const B=BLD[k];if(!B.base||!S.b[k])return 0;const E=eff(d);
 return B.base*(1+.3*(S.b[k]-1))*(.5+E[B.st]/20)*(d.job===k?1.3:1)}
function rates(){const r={bac:0,luong:0,duoc:0,thiet:0,danh:0,exp:0};
 for(const d of S.ds){if(!d.task||d.away)continue;const B=BLD[d.task];if(B.res)r[B.res]+=workRate(d.task,d)}
 r.eat=S.ds.length;return r}
const hungry=()=>S.res.luong<=0;
function gainExp(d,x){if(d.lv>=LV_CAP(d.re)){d.exp=Math.min(d.exp+x,expNeed(d.lv));return 0}
 d.exp+=x;let up=0;while(d.lv<LV_CAP(d.re)&&d.exp>=expNeed(d.lv)){d.exp-=expNeed(d.lv);d.lv++;up++}
 if(d.lv>=LV_CAP(d.re))d.exp=Math.min(d.exp,expNeed(d.lv));return up}
let NOTE=()=>{};// UI gắn vào để báo sự kiện
function tick(dt){if(dt<=0)return;const m=dt/60,f=hungry()?.5:1,r=rates();
 for(const k of ['bac','duoc','thiet'])S.res[k]+=r[k]*m*f;
 S.res.luong=Math.max(0,S.res.luong+r.luong*m*f-r.eat*m);
 for(const d of S.ds){if(d.away||!d.task)continue;
  if(d.task==='vo'){const up=gainExp(d,workRate('vo',d)*m*f);if(up)NOTE('lv',d)}
  if(d.task==='kinh'&&d.stud&&S.b.kinh){d.stud.p+=workRate('kinh',d)*m*f;const a=ART[d.stud.a];
   if(d.stud.p>=STUDY_PTS(a.t)){if(!d.arts.includes(d.stud.a))d.arts.push(d.stud.a);if(a.p)d.eq.n=d.stud.a;else d.eq.c=d.stud.a;S.st.learn++;NOTE('learn',d,a);d.stud=null}}}
 const t=now();
 for(const q of S.bq.slice())if(t>=q.end){S.b[q.k]++;S.bq.splice(S.bq.indexOf(q),1);NOTE('built',q.k)}
 for(const x of S.disp)if(!x.done&&t>=x.end){x.done=1;NOTE('disp',x)}
 if(!S.ev&&t>=S.evT)spawnVisitor();if(S.ev&&t>S.ev.until){S.ev=null;S.evT=t+rint(150,300)*1e3}
 if(t>=S.candT)refreshCand(true);
 if(S.lei.day!==dayKey(t)){S.lei.day=dayKey(t);S.lei.tk=5}
 }

// ---------- Công trình ----------
function upCost(k,L){const B=BLD[k];return{bac:Math.round(B.c*1.62**(L-1)),thiet:L>=3?Math.round(8*1.65**(L-3)):0}}
const upTime=(k,L)=>Math.round(10*L**2.2*(k==='sanh'?1.5:1));
const bqMax=()=>S.b.sanh>=4?2:1;
function canUp(k){const L=S.b[k]+1,B=BLD[k];
 if(S.bq.some(q=>q.k===k))return 'Đang xây';if(L>10)return 'Đã tối đa';
 if(k!=='sanh'&&L>S.b.sanh)return 'Cần Chính Sảnh cấp '+L;if(B.req&&S.b.sanh<B.req)return 'Cần Chính Sảnh cấp '+B.req;
 if(S.bq.length>=bqMax())return 'Thợ đang bận';const c=upCost(k,L);
 for(const r in c)if(S.res[r]<c[r])return 'Thiếu '+RESN[r].toLowerCase();return ''}
function startUp(k){if(canUp(k))return false;const L=S.b[k]+1,c=upCost(k,L);for(const r in c)S.res[r]-=c[r];
 const t=now(),d=upTime(k,L)*1e3;S.bq.push({k,st:t,end:t+d});return true}
// Đẩy nhanh bằng danh vọng: 1 danh vọng = 30 giây
const rushCost=q=>Math.max(1,Math.ceil((q.end-now())/30e3));
function rush(q){const c=rushCost(q);if(S.res.danh<c)return false;S.res.danh-=c;q.end=now();return true}

// ---------- Phân việc ----------
function assign(d,k){if(d.away)return 'Đang đi lịch luyện';if(k&&!S.b[k])return 'Chưa xây';
 if(k&&k!==d.task&&S.ds.filter(x=>x.task===k).length>=slots(k))return 'Hết chỗ';d.task=k||null;if(k!=='kinh')d.stud=null;return ''}

// ---------- Chiêu mộ ----------
function candW(){const s=S.b.sanh;return[70-4*s,24+2*s,5+1.5*s,1+.5*s]}
function refreshCand(free){S.cand=[];const avg=S.ds.length?S.ds.reduce((a,d)=>a+d.lv,0)/S.ds.length:1;
 for(let i=0;i<3;i++){const d=newDisc(rollR(candW()),Math.max(1,Math.floor(avg*.6)));S.cand.push(d)}
 S.candT=now()+15*60e3}
const candRefreshCost=()=>40*S.b.sanh;
const hireCost=d=>({bac:Math.round([60,220,700,2000][d.r]*(1+.12*S.ds.length)),danh:[0,10,40,120][d.r]});
function hire(i){const d=S.cand[i];if(!d)return 'Không còn';if(S.ds.length>=cap())return 'Đệ Tử Xá đã đầy';const c=hireCost(d);
 for(const r in c)if(S.res[r]<c[r])return 'Thiếu '+RESN[r].toLowerCase();for(const r in c)S.res[r]-=c[r];
 S.cand.splice(i,1);addDisc(d);S.st.recruit++;return ''}
function expel(d){if(d.away)return false;S.ds.splice(S.ds.indexOf(d),1);return true}
const questReady=()=>S.q<QUEST.length&&!!QUEST[S.q][1](S);
function questClaim(){if(!questReady())return null;const rw=QUEST[S.q][2];for(const r in rw)S.res[r]+=rw[r];S.q++;return rw}

// ---------- Đột phá ----------
const brkCost=d=>({duoc:Math.round(25*(d.re+1)**2.2),bac:Math.round(200*(d.re+1)**2)});
function canBrk(d){if(d.re>=REALM.length-1)return 'Đã tột đỉnh';if(d.lv<LV_CAP(d.re))return 'Cần đạt cấp '+LV_CAP(d.re);
 if(S.b.sanh<d.re+2)return 'Cần Chính Sảnh cấp '+(d.re+2);const c=brkCost(d);for(const r in c)if(S.res[r]<c[r])return 'Thiếu '+RESN[r].toLowerCase();return ''}
function breakthrough(d){if(canBrk(d))return false;const c=brkCost(d);for(const r in c)S.res[r]-=c[r];d.re++;return true}

// ---------- Học võ ----------
const tierMax=()=>S.b.kinh?Math.min(3,Math.floor((S.b.kinh-1)/2)):-1;
function canStudy(d,a){const A=ART[a];if(d.arts.includes(a))return 'Đã biết';if(A.t>tierMax())return 'Cần Tàng Kinh Các cấp '+(1+2*A.t);return ''}
function study(d,a){const e=canStudy(d,a);if(e)return e;const x=assign(d,'kinh');if(x)return x;d.stud={a,p:0};return ''}
function equipArt(d,a){if(!d.arts.includes(a))return;if(ART[a].p)d.eq.n=d.eq.n===a?null:a;else d.eq.c=a}

// ---------- Lò rèn ----------
const forgeTier=()=>S.b.lo?Math.min(4,Math.floor((S.b.lo-1)/2)):-1;
const craftCost=t=>({thiet:Math.round(15*(t+1)**2.2),bac:Math.round(60*(t+1)**2.2)});
function rollQ(){return rollR(QUAL.map(q=>q.p))}
function makeItem(kind,ty,t,q){const m=QUAL[q].m,s=(t+1)**1.6;
 return kind==='w'?{id:S.iid++,k:'w',ty,t,q,n:MAT[t]+' '+WTYN[ty],atk:Math.round(5*s*m)}:
  {id:S.iid++,k:'a',t,q,n:ARMN[t],hp:Math.round(30*s*m),def:Math.round(2*(t+1)**1.5*m)}}
function craft(kind,ty,t){if(t>forgeTier())return null;const c=craftCost(t);for(const r in c)if(S.res[r]<c[r])return null;
 for(const r in c)S.res[r]-=c[r];const it=makeItem(kind,ty,t,rollQ());S.items.push(it);S.st.craft++;return it}
const ipow=i=>i.k==='w'?i.atk*2.6:i.hp*.3+i.def*2.2;
function equip(d,it){const sl=it.k==='w'?'w':'ar';const o=S.ds.find(x=>x[sl]===it.id);if(o)o[sl]=null;d[sl]=it.id}
function smelt(it){if(S.ds.some(d=>d.w===it.id||d.ar===it.id))return 0;const v=Math.round(craftCost(it.t).thiet*.4*QUAL[it.q].m);
 S.items.splice(S.items.indexOf(it),1);S.res.thiet+=v;return v}

// ---------- Kẻ địch ----------
function mkFoe(n,lv,r,art,lk,mul,rng){const a=spread(RAR[r].pts,rng);const t=Math.min(4,Math.floor(lv/12)),gk=Math.min(1,lv/12);
 const pas=ART[art]&&ART[art].p;return{n,lv,r,re:Math.min(6,Math.floor((lv-1)/10)),a,eq:{c:pas?'truongquyen':art,n:pas?art:lv>20?(lv>40?'cuuchuyen':'kimchung'):null},lk,mul:mul||1,
  fw:{ty:ART[art]?ART[art].ty:'quyen',atk:Math.round(5*(t+1)**1.6*1.2*gk)},fa:{hp:Math.round(30*(t+1)**1.6*1.2*gk),def:Math.round(2*(t+1)**1.5*1.2*gk)}}}
function foeLook(rng,i,boss){const g=rng()<.3?'f':'m',P=a=>a[Math.floor(rng()*a.length)];
 return{g,sk:P(SKIN),hc:P(HAIRC),hs:P(g==='f'?HS_F:HS_M),rc:P(ROBE),rc2:P(ROBE),foe:1,boss:boss?1:0}}
function stageFoes(ri,s){const R=REG[ri],rng=mulberry(ri*977+s*131+7),lv=Math.round(R.lv+s*1.1),boss=s===STAGES-1;
 const n=boss?3:s<2?2:s<4?3:4,out=[];const r=ri>=3?1:0;
 for(let i=0;i<n;i++){const isB=boss&&i===1;const nm=isB?R.boss:R.foes[Math.min(R.foes.length-1,Math.floor(rng()*R.foes.length))];
  const art=R.art[Math.floor(rng()*R.art.length)];
  out.push(mkFoe(nm,isB?lv+2:lv,isB?Math.min(3,1+Math.floor(ri/3)):r,art,foeLook(rng,i,isB),isB?2:1,rng))}
 return out}
function stageRw(ri,s){const lv=REG[ri].lv+s*1.1;return{bac:Math.round(30*lv**1.25),exp:Math.round(30*lv**1.35),thiet:s>=2?Math.round(2+lv*.6):0,duoc:s>=3?Math.round(1+lv*.4):0,danh:s===STAGES-1?10+ri*15:1+ri}}
const nextStage=()=>{for(let ri=0;ri<REG.length;ri++)for(let s=0;s<STAGES;s++)if(!S.clr[ri+'-'+s])return[ri,s];return null};
const stageOpen=(ri,s)=>S.clr[ri+'-'+s]||(s===0?(ri===0||S.clr[(ri-1)+'-'+(STAGES-1)]):S.clr[ri+'-'+(s-1)]);
function winStage(ri,s,ids){const first=!S.clr[ri+'-'+s],rw=stageRw(ri,s),o={bac:rw.bac*(first?2:1),thiet:rw.thiet,duoc:rw.duoc,danh:first?rw.danh:Math.ceil(rw.danh/3),exp:rw.exp};
 for(const k of ['bac','thiet','duoc','danh'])S.res[k]+=o[k];o.lv=[];
 for(const id of ids){const d=disc(id);if(d&&gainExp(d,o.exp))o.lv.push(d.n)}
 const R=REG[ri],slot=s===STAGES-1?0:s===2?1:s===4?2:-1;let man=null;
 if(first&&slot>=0)man=R.drop[slot];if(first&&s===STAGES-1&&R.drop[3])man=man||R.drop[3];
 if(!man&&Math.random()<.12){const c=R.drop.filter(a=>!S.lib.includes(a));if(c.length)man=pick(c)}
 if(man&&!S.lib.includes(man)){S.lib.push(man);o.man=man}else if(first&&s===STAGES-1&&R.drop[3]&&!S.lib.includes(R.drop[3])){S.lib.push(R.drop[3]);o.man=R.drop[3]}
 S.clr[ri+'-'+s]=1;S.st.win++;return o}
function loseStage(ids){const o={exp:0};for(const id of ids){const d=disc(id);if(d)gainExp(d,Math.round(expNeed(d.lv)*.15))}return o}

// ---------- Lịch luyện ----------
const DISP=[[30*60,'30 phút'],[3600,'1 giờ'],[4*3600,'4 giờ'],[8*3600,'8 giờ']];
const regPow=ri=>teamPow(stageFoes(ri,STAGES-2));
function dispPreview(ri,ids,di){const ds=ids.map(disc).filter(Boolean);const ratio=clamp(teamPow(ds)/regPow(ri),.25,1.2);
 const rw=stageRw(ri,3),k=DISP[di][0]/600*ratio;
 return{ratio,bac:Math.round(rw.bac*k*.6),thiet:Math.round((rw.thiet+2)*k*.5),duoc:Math.round((rw.duoc+2)*k*.5),luong:Math.round(20*k),exp:Math.round(rw.exp*k*.5),man:Math.min(.9,DISP[di][0]/3600*.12)}}
function startDisp(ri,ids,di){if(!ids.length)return 'Chưa chọn ai';if(!S.clr[ri+'-'+(STAGES-1)])return 'Phải hạ trùm vùng này trước';
 const t=now(),x={id:t,ri,ids:ids.slice(),di,st:t,end:t+DISP[di][0]*1e3,pv:dispPreview(ri,ids,di)};
 for(const id of ids){const d=disc(id);d.away=x.id;d.task=null;d.stud=null}S.disp.push(x);S.st.disp++;return ''}
function claimDisp(x){if(now()<x.end)return null;const p=x.pv,o={bac:p.bac,thiet:p.thiet,duoc:p.duoc,luong:p.luong,exp:p.exp,lv:[]};
 for(const k of ['bac','thiet','duoc','luong'])S.res[k]+=o[k];
 for(const id of x.ids){const d=disc(id);if(!d)continue;d.away=0;if(gainExp(d,o.exp))o.lv.push(d.n)}
 if(Math.random()<p.man){const c=REG[x.ri].drop.filter(a=>!S.lib.includes(a));if(c.length){o.man=pick(c);S.lib.push(o.man)}}
 S.disp.splice(S.disp.indexOf(x),1);return o}

// ---------- Lôi Đài ----------
function rivalTeam(rank){const rng=mulberry(S.seed+rank*7919),lv=Math.round(5+(12-rank)*4.3),n=3+(rank<=8)+(rank<=4),out=[];
 const arts=ARTK.filter(k=>!ART[k].p&&ART[k].t<=Math.min(3,Math.floor(lv/14)));
 for(let i=0;i<n;i++){const r=Math.min(3,Math.floor(rng()*(1+(12-rank)/4)));const nm=genNameR(rng);
  out.push(mkFoe(nm,lv,r,arts[Math.floor(rng()*arts.length)],foeLook(rng,i,0),1,rng))}return out}
function genNameR(rng){const P=a=>a[Math.floor(rng()*a.length)];return P(HO)+' '+P(TEN_M)}
const leiTarget=()=>S.lei.rank>1?S.lei.rank-1:0;
function leiResult(win){const r=leiTarget();S.lei.tk--;if(!win)return{danh:1};S.st.lw++;
 const o={danh:5+(13-r)*3,bac:Math.round(80*(14-r)**1.4)};S.res.danh+=o.danh;S.res.bac+=o.bac;S.lei.rank=r;return o}
const leiDaily=()=>({danh:(14-S.lei.rank)*8,bac:Math.round(100*(14-S.lei.rank)**1.3)});
function leiClaim(){if(S.lei.claim===dayKey())return null;const o=leiDaily();S.res.danh+=o.danh;S.res.bac+=o.bac;S.lei.claim=dayKey();return o}

// ---------- Khách ở Sơn Môn ----------
function spawnVisitor(){const t=now();let k=pick(Object.keys(VISIT));if(k==='hiepkhach'&&S.ds.length>=cap())k='thuongnhan';
 const ev={k,until:t+10*60e3,lk:genLook(Math.random()<.4?'f':'m')};
 if(k==='hiepkhach'){ev.d=newDisc(rollR([55,30,12,3]),Math.max(1,Math.floor(avgLv()*.7)));ev.lk=ev.d.lk}
 if(k==='thuongnhan'){const tm=Math.max(0,tierMax());const c=ARTK.filter(a=>!S.lib.includes(a)&&ART[a].t<=tm+1);
  ev.goods=[];if(c.length){const a=pick(c);ev.goods.push({man:a,bac:Math.round(300*(ART[a].t+1)**2.4)})}
  const s=S.b.sanh;ev.goods.push({thiet:20*s,bac:90*s},{duoc:15*s,bac:110*s},{luong:100*s,bac:60*s})}
 if(k==='khieuchien'){const lv=Math.max(1,Math.round(avgTop()*1.05));ev.foe=mkFoe(genName(ev.lk.g),lv,rollR([40,40,15,5]),pick(ARTK.filter(a=>!ART[a].p&&ART[a].t<=Math.min(3,Math.floor(lv/14)))),{...ev.lk,foe:1},1.15,Math.random)}
 if(k==='nandan')ev.cost=60*S.b.sanh;
 if(k==='caonhan')ev.cost=Math.round(20*S.b.sanh**1.3);
 S.ev=ev}
const avgLv=()=>S.ds.length?S.ds.reduce((a,d)=>a+d.lv,0)/S.ds.length:1;
const avgTop=()=>{const l=S.ds.map(d=>d.lv).sort((a,b)=>b-a).slice(0,3);return l.reduce((a,b)=>a+b,0)/Math.max(1,l.length)};
function endVisit(){S.ev=null;S.evT=now()+rint(150,330)*1e3}

// ---------- Trận pháp & đội hình ----------
const TRAN_MAX=5;
const tranUpCost=(k,lv)=>({bac:Math.round(300*(TRAN[k].req)*1.9**(lv-1)),danh:Math.round(10*TRAN[k].req*1.6**(lv-1))});
function tranOpen(k){return S.b.sanh>=TRAN[k].req}
function tranBon(k,n){const T=TRAN[k],lv=(S.tran.lv[k]||1),m=(1+.25*(lv-1))*(T.full&&n>=5?T.full:1),o={};for(const x in T.b)o[x]=T.b[x]*m;return o}
function tranUp(k){const lv=S.tran.lv[k]||1;if(!tranOpen(k)||lv>=TRAN_MAX)return false;if(!pay(tranUpCost(k,lv)))return false;S.tran.lv[k]=lv+1;return true}
function tranSet(k){if(!tranOpen(k))return false;S.tran.cur=k;if(!S.tran.lv[k])S.tran.lv[k]=1;return true}
// Đội hình lưu sẵn: 5 ô theo vai trận pháp. Ô trống hoặc người đi xa thì tự điền người mạnh nhất còn lại.
function lineup(fill=true){const pos=S.tran.pos.slice(0,5);while(pos.length<5)pos.push(0);const mx=teamMax();
 const ok=id=>{const d=disc(id);return d&&!d.away};let out=pos.map(id=>ok(id)?id:0);
 const used=new Set(out.filter(Boolean));let cnt=used.size;
 if(cnt>mx){for(let i=4;i>=0&&cnt>mx;i--)if(out[i]){used.delete(out[i]);out[i]=0;cnt--}}
 if(fill&&cnt<mx){const ro=TRAN[S.tran.cur].ro,rest=S.ds.filter(d=>!d.away&&!used.has(d.id)).sort((a,b)=>power(b)-power(a));
  const order=[0,1,2,3,4].sort((a,b)=>'TCH'.indexOf(ro[a])-'TCH'.indexOf(ro[b]));
  for(const i of order){if(cnt>=mx||!rest.length)break;if(!out[i]){const d=ro[i]==='T'?rest.sort((a,b)=>stats(b).hp-stats(a).hp).shift():rest.shift();out[i]=d.id;cnt++}}}
 return out}
function setSlot(i,id){const p=lineup(false);const j=p.indexOf(id);if(j>=0)p[j]=p[i];p[i]=id;if(id&&p.filter(Boolean).length>teamMax())return 'Tối đa '+teamMax()+' người';S.tran.pos=p;return ''}
function teamSpec(){const p=lineup();const ro=TRAN[S.tran.cur].ro,ids=[],roles=[],slot=[];
 p.forEach((id,i)=>{if(id){ids.push(id);roles.push(ro[i]);slot.push(i)}});return{ids,ds:ids.map(disc),roles,slot,bon:tranBon(S.tran.cur,ids.length)}}
const pay=c=>{for(const r in c)if(S.res[r]<c[r])return false;for(const r in c)S.res[r]-=c[r];return true};
