// Điều khiển: hành động, vòng lặp, khởi động
function manToast(){if(NEWMAN.length){toast('📜 Mang theo bí kíp '+NEWMAN.map(a=>`<b style="color:${TIERC[ART[a].t]}">${ART[a].n}</b>`).join(', '),'go');NEWMAN.length=0}}
const split=v=>String(v).split(':');
const ACT={
 tab:v=>{TAB=v;closeSheet();render()},fil:v=>{FIL=v;render()},close:closeSheet,back:backSheet,menu:openMenu,
 resinfo:v=>{const k=v,txt={bac:'Bạc: xây dựng, chiêu mộ, rèn đồ. Làm ra ở Tiêu Cục, đánh ải.',luong:'Lương thảo: mỗi đệ tử ăn 1/phút. Làm ra ở Ruộng Lúa.',duoc:'Dược liệu: đột phá cảnh giới, mời cao nhân. Làm ra ở Dược Viên.',thiet:'Huyền thiết: nâng cấp công trình cao, rèn binh khí. Làm ra ở Lò Rèn.',danh:'Danh vọng: chiêu mộ kỳ tài, nâng trận pháp, xây nhanh. Có từ đánh trùm, Lôi Đài, giúp người.'}[k];toast(IC(k)+' '+txt)},
 quest:()=>{const rw=questClaim();if(rw){sfx('coin');toast('Hoàn thành nhiệm vụ! '+gainHtml(rw),'go');save()}else if(QUEST[S.q])toast('Chưa xong: '+esc(QUEST[S.q][0]));refresh()},
 bld:v=>openBld(v),
 up:v=>{if(startUp(v)){sfx('build');toast('🔨 Thợ bắt đầu '+(S.b[v]?'nâng cấp ':'xây ')+BLD[v].n);save()}refresh()},
 rush:v=>{const q=S.bq.find(x=>x.k===v);if(q&&rush(q)){tick(0.01);sfx('up')}else toast('Không đủ danh vọng','rd');refresh()},
 pickw:v=>pickWorker(v),
 assign:v=>{const [id,k]=split(v);const e=assign(disc(+id),k);if(e)toast(e,'rd');else{sfx('click');backSheet()}render()},
 unassign:v=>{assign(disc(+v),null);refresh()},
 setTask:v=>{const [id,k]=split(v);const e=assign(disc(+id),k||null);if(e)toast(e,'rd');refresh()},
 recruit:()=>openRecruit(),
 hire:v=>{const d=S.cand[+v],e=hire(+v);if(e)toast(e,'rd');else{sfx('coin');toast(`${esc(d.n)} bái nhập môn phái!`,'go');manToast();save()}refresh()},
 candre:()=>{if(!pay({bac:candRefreshCost()}))return toast('Thiếu bạc','rd');refreshCand();refresh()},
 disc:v=>openDisc(+v),
 brk:v=>{const d=disc(+v);if(breakthrough(d)){sfx('up');toast(`${esc(d.n)} đột phá <b class="go">${REALM[d.re]}</b>!`,'go');save()}refresh()},
 eqArt:v=>{const [id,a]=split(v);equipArt(disc(+id),a);sfx('click');refresh()},
 pickg:v=>{const [id,sl]=split(v);pickGear(+id,sl)},
 gear:v=>{const [id,iid]=split(v);equip(disc(+id),item(+iid));sfx('click');backSheet();render()},
 ungear:v=>{const [id,sl]=split(v);disc(+id)[sl]=null;backSheet();render()},
 expel:v=>{const d=disc(+v);if(!confirm(`Trục xuất ${d.n}? Không thể hoàn tác.`))return;S.tran.pos=S.tran.pos.map(x=>x===d.id?0:x);expel(d);closeSheet();render()},
 studya:v=>pickStudent(v),
 study:v=>{const [id,a]=split(v);const e=study(disc(+id),a);if(e)toast(e,'rd');else{sfx('click');backSheet()}render()},
 ft:v=>{FT=+v;reSheet()},
 craft:v=>{const [k,ty]=split(v);const it=craft(k,ty,FT);if(!it)return toast('Thiếu nguyên liệu','rd');sfx('build');toast(`Rèn xong <b style="color:${QUAL[it.q].c}">${esc(it.n)}</b> (${QUAL[it.q].n})`,'go');save();refresh()},
 item:v=>{const it=item(+v);openSheet(it.n,()=>itemRow(it)+`<div class="row" style="margin-top:10px"><button class="btn ghost sp" data-a="smelt" data-v="${it.id}">Nấu chảy lấy huyền thiết</button></div>`)},
 smelt:v=>{const it=item(+v);const r=smelt(it);if(!r)return toast('Đang có người dùng, hãy tháo ra trước','rd');toast(`Thu về ${IC('thiet')}${r}`);closeSheet();render()},
 stage:v=>{const [ri,s]=split(v).length>1?split(v):v.split('-');openStage(+ri,+s)},
 go:goFight,
 tran:()=>openTran(false),
 slot:v=>pickSlot(+v),
 slotset:v=>{const [i,id]=split(v);const e=setSlot(+i,+id);if(e)toast(e,'rd');else{sfx('click');backSheet()}render()},
 tset:v=>{tranSet(v);sfx('click');refresh()},
 tup:v=>{if(tranUp(v)){sfx('up');toast(`${TRAN[v].n} lên tầng ${S.tran.lv[v]}`,'go');save()}else toast('Thiếu tài nguyên','rd');refresh()},
 lfight:()=>openLei(),
 lclaim:()=>{const o=leiClaim();if(o){sfx('coin');toast('Nhận thưởng Lôi Đài '+gainHtml(o),'go');save()}refresh()},
 dnew:()=>openDisp(),dri:v=>{DSEL.ri=+v;reSheet()},ddi:v=>{DSEL.di=+v;reSheet()},
 dsel:v=>{const id=+v,i=DSEL.ids.indexOf(id);if(i>=0)DSEL.ids.splice(i,1);else if(DSEL.ids.length<3)DSEL.ids.push(id);else toast('Tối đa 3 người');reSheet()},
 dgo:()=>{const e=startDisp(DSEL.ri,DSEL.ids,DSEL.di);if(e)return toast(e,'rd');sfx('start');toast('Đoàn lịch luyện đã lên đường');closeSheet();save();render()},
 dclaim:v=>{const x=S.disp.find(x=>x.id===+v);const o=x&&claimDisp(x);if(!o)return;sfx('win');
  openSheet('Đoàn lịch luyện trở về',()=>`<div class="card costs">${gainHtml(o)}<span class="cost">${IC('exp')}+${fmt(o.exp)}/người</span></div>${o.man?`<div class="card" style="margin-top:8px">📜 Tìm được bí kíp <b style="color:${TIERC[ART[o.man].t]}">${ART[o.man].n}</b></div>`:''}${o.lv.length?`<div class="note ja">${o.lv.map(esc).join(', ')} lên cấp!</div>`:''}<button class="btn wide" style="margin-top:12px" data-a="close">Tốt lắm</button>`);save();render()},
 vno:()=>{endVisit();closeSheet();render()},
 vyes:()=>{const e=S.ev;if(e.k==='hiepkhach'){if(S.ds.length>=cap())return;addDisc(e.d);S.st.recruit++;toast(`${esc(e.d.n)} gia nhập võ quán!`,'go');manToast()}
  if(e.k==='nandan'){if(!pay({luong:e.cost}))return;const g=3*S.b.sanh+5;S.res.danh+=g;toast(`Dân lành cảm tạ. ${IC('danh')}+${g}`,'go')}sfx('coin');endVisit();closeSheet();save();render()},
 vbuy:v=>{const g=S.ev.goods[+v];if(g.sold||!pay({bac:g.bac}))return toast('Thiếu bạc','rd');g.sold=1;if(g.man){S.lib.push(g.man)}else for(const k of ['thiet','duoc','luong'])if(g[k])S.res[k]+=g[k];sfx('coin');reSheet();render()},
 vteach:v=>{const d=disc(+v),e=S.ev;if(!pay({duoc:e.cost}))return;gainExp(d,expNeed(d.lv)*.8);sfx('up');toast(`${esc(d.n)} được cao nhân chỉ điểm, công lực tăng mạnh!`,'go');endVisit();closeSheet();save();render()},
 vduel:v=>{const d=disc(+v),f=S.ev.foe;closeSheet();playBattle({title:'Tỷ võ trước Sơn Môn',sub:d.n+' đấu '+f.n,A:[d],B:[f],oa:{roles:'C'},ob:{roles:'C'},bg:{sky:['#9cc4de','#f1dfb4'],far:'#8fae9a',near:'#5e8a5c',gr:'#a8925f',gr2:'#8c7848'},
  onEnd:r=>{endVisit();if(r.win){const o={danh:8+S.b.sanh*3,bac:Math.round(60*f.lv**1.2)};S.res.danh+=o.danh;S.res.bac+=o.bac;gainExp(d,Math.round(expNeed(d.lv)*.3));save();return `<div>Võ quán nở mày nở mặt!</div><div class="costs" style="justify-content:center">${gainHtml(o)}</div>`}save();return '<div class="mu">Kẻ khiêu chiến cười lớn bỏ đi.</div>'}})},
 snd:()=>{S.opt.snd=S.opt.snd?0:1;reSheet()},
 reset:()=>{if(confirm('Xóa toàn bộ tiến trình và chơi lại?')){localStorage.removeItem(KEY);fresh();SC.chars={};closeSheet();TAB='trang';$('#main').innerHTML='';render()}},
};
document.addEventListener('click',e=>{const t=e.target.closest('[data-a]');if(!t||t.disabled)return;const f=ACT[t.dataset.a];if(f){e.preventDefault();f(t.dataset.v,t)}});
NOTE=(k,a,b)=>{if(k==='built'){sfx('up');toast(`🏯 ${BLD[a].n} đạt cấp ${S.b[a]}`,'go');SC.dirty=true;if(TAB==='trang')sceneFx(a,'Cấp '+S.b[a],'#f0bf52');refresh()}
 if(k==='learn'){sfx('up');toast(`${esc(a.n)} lĩnh hội <b style="color:${TIERC[b.t]}">${b.n}</b>!`,'go');a.task=null}
 if(k==='lv'&&TAB==='trang'&&a.task){const L=LAY[a.task];if(L)SC.fx.push({x:L.x+L.w/2,y:L.y+L.h/2,s:'Lên cấp!',c:'#8ef0b0',t:0})}
 if(k==='disp'){toast('Đoàn lịch luyện đã trở về, vào Hành Tẩu để nhận','go');navHtml()}};
function drawEmblem(){$('[data-a=menu]').innerHTML=IC('gear','#a49f90');const c=$('#emb'),x=c.getContext('2d');rr(x,0,0,22,22,'#7a1e16');rr(x,1,1,20,20,'#a8362a');rr(x,3,3,16,16,'#7a1e16');
 const m=['..########..','.....##.....','.##########.','.....##.....','..##.##.##..','.##..##..##.','##...##...##','.....##.....','....####....','...##..##...'];
 m.forEach((r,y)=>[...r].forEach((ch,i)=>{if(ch==='#')rr(x,5+i*1,6+y,1,1,'#f0c862')}))}
let LAST=0,SAVET=0,UIT=0;
function loop(){const t=now(),dt=Math.min(5,(t-LAST)/1000);LAST=t;tick(dt);
 document.querySelectorAll('[data-end]').forEach(e=>{e.textContent=fmtT((+e.dataset.end-t)/1000)});
 if(++UIT%2===0){header();navHtml();if(TAB==='trang'&&$('#ovt'))ovTrang()}
 if(t-SAVET>10e3){SAVET=t;save()}}
function boot(){drawEmblem();const had=load();if(!had)fresh();
 if(had){const away=(now()-S.t)/1000;if(away>60){const before={...S.res},lv=S.ds.reduce((a,d)=>a+d.lv,0);tick(Math.min(away,8*3600));
  const g={};for(const k in S.res)g[k]=Math.max(0,Math.round(S.res[k]-before[k]));const up=S.ds.reduce((a,d)=>a+d.lv,0)-lv;if(up)g.up=`Đệ tử tổng cộng lên ${up} cấp nhờ luyện công.`;setTimeout(()=>openOffline(away,g),300)}}
 LAST=now();render();setInterval(loop,500);
 addEventListener('resize',()=>{sceneResize();if(B.on)bResize()});
 document.addEventListener('visibilitychange',()=>{if(document.hidden)save()});addEventListener('pagehide',save);
 if(location.search.includes('dev'))window.G={S:()=>S,ACT,tick,fresh,render,playBattle,openStage,stageFoes,teamSpec,openTran,setNow:f=>{now=f}}}
boot();
