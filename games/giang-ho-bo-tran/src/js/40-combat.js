/* ---- BATTLE ENGINE (không phụ thuộc DOM; giao diện gắn hiệu ứng qua HOOK) ---- */
const HOOK={evade(){},guard(){},swing(){},hitS(){},float(){},burst(){},tone(){},shake(){},say(){},vfx(){},sfx(){},start(){}};
const BATTLE_LIMIT=120;
function unit(side,slot,st,look,mask,name,cls,boss,id){const col=slot<3?0:1;
 return{...st,side,slot,id,name,cls,boss,look,mask,hp:st.sl,mhp:st.sl,mp:30,sh:0,atb:Math.random()*40+(st.fx.first||0),
  sc:boss?3:2,x:side==='a'?(col?72:124):(col?248:196),y:112+(slot%3)*28,ox:0,fl:0,dead:false,dt:0,q:false,poison:null,frz:false,stun:false,ctrN:0,
  rec:{dmg:0,tak:0,heal:0,dodge:0,miss:0,crit:0,blk:0,skill:0,stun:0,kills:0,atk:0,ngAtk:0,blkd:0,ncAtk:0,iblk:0,iblkd:0,lost:0,dieT:-1}}}
/* ---- Chiến thuật và đội hình ----
   Ô 0–2 là hàng trước, 3–5 hàng sau; ô i và i+3 cùng một hàng ngang. */
const tacOf=id=>{const t=S.owned[id]&&S.owned[id].tac;return TAC[t]?t:HD[id].c==='y'?'ho':'cong'};
const adj=(a,b)=>a!==b&&((a<3)===(b<3)?Math.abs(a%3-b%3)===1:a%3===b%3);
/* us: [{slot,cls,ph,name}] một bên. Trả về {slot:{atk,crit,notes}} — các hỗ trợ vị trí cố định lúc vào trận. */
function formation(us){const out={};
 us.forEach(u=>{const o={atk:0,crit:0,notes:[]};
  const same=us.filter(v=>adj(u.slot,v.slot)&&u.ph&&u.ph!=='gh'&&v.ph===u.ph).length;
  if(same){o.atk+=6*same;o.notes.push(`Đồng môn kề bên: +${6*same}% sát thương`)}
  if(u.slot<3){const bk=us.find(v=>v.slot===u.slot+3);
   if(bk&&bk.cls==='y')o.notes.push(`${bk.name} (lang y) phía sau hộ mạch: −10% sát thương nhận`);
   if(bk&&bk.cls==='cham'){o.crit+=5;o.notes.push(`${bk.name} (ám khí) phía sau yểm trợ: +5% bạo kích`)}}
  else{const fr=us.find(v=>v.slot===u.slot-3);if(fr)o.notes.push(`${fr.name} che chắn phía trước: −10% sát thương nhận`)}
  out[u.slot]=o});
 return out}
const TAC_ATK={cong:.15,thu:-.15,ho:-.15},TAC_DEF={cong:-.08,thu:.14};
const atkMul=u=>1+(TAC_ATK[u.tac]||0)+u.posAtk/100+(u.rage?.25:0);
/* Giảm sát thương v nhận: chiến thuật + được che chắn (chỉ khi người che chắn còn sống). */
function defMul(b,v){let r=TAC_DEF[v.tac]||0;const mate=s=>b.units.find(w=>w.side===v.side&&w.slot===s&&!w.dead);
 if(v.slot<3){const bk=mate(v.slot+3);if(bk&&bk.cls==='y')r+=.1}else if(mate(v.slot-3))r+=.1;
 return 1-Math.min(.4,r)}
/* Chọn mục tiêu đơn: ám khí nhắm người máu thấp nhất ở bất cứ hàng nào; cận chiến bị người phòng thủ thu hút;
   người tấn công (và kẻ địch) hay kết liễu kẻ yếu máu. */
function pickFoe(u,pool,foes){const rnd=a=>a[Math.floor(Math.random()*a.length)],low=a=>a.reduce((m,v)=>v.hp/v.mhp<m.hp/m.mhp?v:m);
 if(u.cls==='cham')return Math.random()<.7?low(foes):rnd(foes);
 const tank=pool.filter(v=>v.tac==='thu');if(tank.length&&Math.random()<.5)return rnd(tank);
 if((u.tac==='cong'||u.side==='e')&&Math.random()<.5)return low(pool);
 return rnd(pool)}
/* team: mảng 6 ô (id hiệp khách hoặc null). Trả về null nếu đội trống.
   spec (tùy chọn) cho các chế độ khác ải thường: {kind,title,ci,limit,foes:[{f,st}],mul}
   f: hình dáng/tên kẻ địch (có slot, boss); st: thuộc tính đã tính. */
function newBattle(si,team,auto,spec){const us=[];spec=spec||{};
 team.forEach((id,slot)=>{if(id)us.push(unit('a',slot,full(id,spec.noTran?null:tranB(slot,team)),lookOf(id),false,HD[id].n,HD[id].c,false,id))});
 if(!us.length)return null;
 us.forEach(u=>{u.tac=tacOf(u.id);u.ph=HD[u.id].ph});
 const foes=spec.foes||stageFoes(si).map(f=>({f,st:foeFull(f,si)}));
 foes.forEach(({f,st})=>{const u=unit('e',f.slot,st,f.look||f,f.mask!==undefined?f.mask:!f.boss,f.n,f.c,!!f.boss,f.id);if(f.boss){u.y=146;u.x=200}u.tac=f.tac||(f.c==='y'?'ho':'');u.ph=f.ph;us.push(u)});
 ['a','e'].forEach(sd=>{const side=us.filter(u=>u.side===sd),fm=formation(side);
  side.forEach(u=>{const o=fm[u.slot];u.posAtk=o.atk;u.fx={...u.fx};if(o.crit)u.fx.crit=(u.fx.crit||0)+o.crit;if(u.tac==='thu')u.fx.block=(u.fx.block||0)+10})});
/* hợp kích đôi: gắn chiêu hợp kích vào người thứ nhất, cần người thứ hai còn đứng vững */
 for(const {c,a,b:bb} of (spec.noCombo?[]:teamCombos(team))){const U=us.find(u=>u.id===a&&u.side==='a'),P=us.find(u=>u.id===bb&&u.side==='a');if(!U||!P)continue;
  const s1=U.sk.find(k=>k.a===c.a[0]),s2=P.sk.find(k=>k.a===c.a[1]);if(!s1||!s2)continue;
  U.sk.push({a:c.id,n:c.n,mp:c.mp,tg:c.tg,ty:c.ty,x:c.x,pw:(s1.pw+s2.pw)*c.m,pj:true,combo:P})}
 const aTP=us.reduce((a,u)=>a+u.tp,0)/us.length,aNC=us.reduce((a,u)=>a+u.nc,0)/us.length;
 us.forEach(u=>{u.spd=clamp(10*Math.sqrt(u.tp/aTP),5,20);u.mpg=10+10*Math.min(2,u.nc/aNC)+(u.fx.mpR||0)});
 const b={si,units:us,act:null,over:null,time:0,auto,log:[],kind:spec.kind||'stage',title:spec.title||`${stName(si)} · ${scName(si)}`,ci:spec.ci!==undefined?spec.ci:Math.floor(si/6),limit:spec.limit||BATTLE_LIMIT,spec};
 HOOK.start(b);return b}
function blog(b,txt,side){b.log.push({t:b.time,txt,side});if(b.log.length>400)b.log.shift()}
const kill=(b,v,by)=>{if(v.hp<=0&&!v.dead){v.hp=0;v.dead=true;v.dt=0;v.rec.dieT=b.time;if(by)by.rec.kills++;blog(b,`${v.name} gục ngã.`,v.side)}};
function hurt(b,v,d,by){if(v.sh>0){const a=Math.min(v.sh,d);v.sh-=a;d-=a}v.hp-=d;v.rec.tak+=d;if(by)by.rec.dmg+=d;kill(b,v,by);
 if(v.boss&&!v.rage&&!v.dead&&v.hp<v.mhp/2){v.rage=true;v.spd*=1.2;v.mp=Math.min(100,v.mp+40);HOOK.say(v,'Cuồng nộ!');HOOK.shake(3);blog(b,`${v.name} nổi cơn cuồng nộ: sát thương +25%, ra đòn nhanh hơn.`,v.side)}
 return d}
function strike(b,u,v,pw,ty,x,noProc){if(v.dead||u.dead)return 0;
 u.rec.atk++;if(!x.sure){if(ty==='ng')u.rec.ngAtk++;else if(ty==='nc')u.rec.ncAtk++}
 if(!x.sure&&Math.random()*100<R_.dodge(v,u,ty)){HOOK.float(v,'Né','#cfe9ff');HOOK.evade(v,u);v.rec.dodge++;u.rec.miss++;blog(b,`${v.name} né được đòn của ${u.name}.`,v.side);
  if(v.fx.mpDodge)v.mp=Math.min(100,v.mp+v.fx.mpDodge);
  if(v.ctrN>0&&!noProc){HOOK.float(v,'Phản kích','#ffd84a');strike(b,v,u,v.ng,'ng',{},true)}return 0}
 let d=R_.dmg(pw,ty,v)*(.92+Math.random()*.16)*atkMul(u)*defMul(b,v);if(u.fx.lowAtk&&u.hp<u.mhp/2)d*=1+u.fx.lowAtk/100;
 const cr=Math.random()*100<R_.crit(u,v)+(x.crit||0);if(cr){d*=1.6;u.rec.crit++}
 const bl=ty==='ng'&&!x.sure&&Math.random()*100<R_.block(v,u);if(bl){d*=.5;v.rec.blk++;u.rec.blkd++;HOOK.guard(v,'ng')}
 const ib=ty==='nc'&&!x.sure&&Math.random()*100<R_.iblock(v,u);if(ib){d*=.5;v.rec.iblk++;u.rec.iblkd++;HOOK.guard(v,'nc')}
 if(x.breakS&&v.sh>0){v.sh=0;HOOK.float(v,'Phá khiên','#cfefff')}
 d=Math.max(1,Math.round(d));hurt(b,v,d,u);v.fl=.12;v.hk=.3;v.mp=Math.min(100,v.mp+5);
 HOOK.float(v,(cr?'Bạo ':'')+(bl?'Đỡ ':'')+(ib?'Hóa giải ':'')+d,cr?'#ffd84a':ty==='nc'?'#b8e8ff':'#fff');HOOK.burst(v,ty==='nc'?'#b8e8ff':'#fff',3);
 blog(b,`${u.name} → ${v.name}: ${d}${cr?' (bạo kích)':''}${bl?' (bị đỡ)':''}${ib?' (bị hóa giải)':''}`,u.side);
 if(v.fx.refl&&!u.dead){const r=Math.round(d*v.fx.refl/100);if(r>0){hurt(b,u,r,v);HOOK.float(u,'Phản '+r,'#ffb04a')}}
 const ls=(u.fx.ls||0)+(x.ls||0);if(ls&&!u.dead){const h=Math.round(d*ls/100);u.hp=Math.min(u.mhp,u.hp+h);u.rec.heal+=h}
 if(u.fx.mpHit){const m=Math.min(v.mp,u.fx.mpHit);v.mp-=m;u.mp=Math.min(100,u.mp+m)}
 if(x.drain){const m=Math.min(v.mp,x.drain);v.mp-=m;u.mp=Math.min(100,u.mp+m);HOOK.float(v,'-'+m+' nội lực','#4aa8ff')}
 if(!v.dead&&!noProc){const rs=1-R_.res(v,u)/100;
  if(x.stun&&Math.random()*100<x.stun*rs){v.stun=true;u.rec.stun++;HOOK.float(v,'Điểm huyệt','#ffd84a');blog(b,`${v.name} bị điểm huyệt.`,u.side)}
  if(x.frz&&Math.random()*100<x.frz*rs){v.frz=true;u.rec.stun++;HOOK.float(v,'Đóng băng','#a8e0ff');blog(b,`${v.name} bị đóng băng.`,u.side)}
  if(x.poi&&!v.fx.poiImm&&Math.random()*100<x.poi*rs){v.poison={n:3,d:Math.max(1,Math.round(pw*.2*(x.dot||1))),by:u};HOOK.float(v,'Trúng độc','#9be05a');blog(b,`${v.name} trúng độc.`,u.side)}
  if(x.kb)v.atb-=x.kb;
  if(v.ctrN>0){HOOK.float(v,'Phản kích','#ffd84a');strike(b,v,u,v.ng,'ng',{},true)}}
 return d}
const busy=(b,u,dur)=>{b.act={u,t:0,dur,hit:true,tg:[],kind:'none'}};
function act(b,u){
 u.mp=Math.min(100,u.mp+u.mpg);if(u.ctrN>0)u.ctrN--;
 if(u.fx.regen&&u.hp<u.mhp){const h=Math.min(u.mhp-u.hp,Math.round(u.mhp*u.fx.regen/100));u.hp+=h;u.rec.heal+=h;HOOK.float(u,'+'+h,'#7dff9a')}
 if(u.poison){const d=u.poison.d;hurt(b,u,d,u.poison.by);HOOK.float(u,'Độc '+d,'#9be05a');if(--u.poison.n<=0)u.poison=null;if(u.dead)return busy(b,u,.35)}
 if(u.stun||u.frz){HOOK.float(u,u.frz?'Đóng băng':'Bất động','#ffd84a');u.rec.lost++;blog(b,`${u.name} mất lượt.`,u.side);u.stun=false;u.frz=false;return busy(b,u,.35)}
 const foes=b.units.filter(v=>!v.dead&&v.side!==u.side),allies=b.units.filter(v=>!v.dead&&v.side===u.side);if(!foes.length)return;
 const fr=foes.filter(v=>v.slot<3),pool=fr.length?fr:foes,rnd=a=>a[Math.floor(Math.random()*a.length)];
 const hurtAlly=allies.filter(v=>v.hp/v.mhp<(u.tac==='ho'?.8:.65)||v.poison||v.stun||v.frz);
 if(u.tac==='ho'&&allies.length>1){const m=allies.filter(v=>v!==u).reduce((a,v)=>v.mp<a.mp?v:a);m.mp=Math.min(100,m.mp+6)}
 const cOk=s=>!s.combo||(!s.combo.dead&&!s.combo.stun&&!s.combo.frz),save=u.sk.find(s=>s.combo&&!s.combo.dead&&u.mp<s.mp); /* để dành nội lực cho hợp kích */
 const can=u.sk.filter(s=>u.mp>=s.mp&&(s.ty!=='heal'||hurtAlly.length)&&cOk(s)&&(!save||s.ty==='heal')).sort((a,b2)=>u.boss&&!u.rage?a.mp-b2.mp:b2.mp-a.mp); /* trùm: lúc đầu dùng chiêu nhẹ, khi cuồng nộ tung chiêu mạnh nhất */
 const use=can.length&&(u.side==='e'||b.auto||u.q)?can[0]:null;
 let A;
 if(use){u.mp-=use.mp;u.q=false;u.rec.skill++;HOOK.say(u,use.n+'!');HOOK.sfx(use,u);if(use.combo){HOOK.float(use.combo,'Hợp kích!','#ff9ad0');use.combo.ox=0;(b.combos=b.combos||{})[use.a]=1;blog(b,`${u.name} cùng ${use.combo.name} thi triển hợp kích ${use.n}!`,u.side)}blog(b,`${u.name} thi triển ${use.n}.`,u.side);
  const x=use.x;let pw=use.pw*(1+(u.fx.skillP||0)/100);if(x.lowHp&&u.hp<u.mhp/2)pw*=1+x.lowHp/100;
  const tg=use.tg==='one'?[pickFoe(u,pool,foes)]:use.tg==='row'?pool:use.tg==='all'?foes:use.tg==='rand'?Array.from({length:x.hits||1},()=>rnd(foes)):[hurtAlly.sort((a,c)=>a.hp/a.mhp-c.hp/c.mhp)[0]];
  A={u,t:0,dur:.85,hit:false,tg,pw,ty:use.ty,x,sk:use,heal:use.ty==='heal',pj:use.pj&&!VFXM[use.a],kind:use.pj?'proj':'melee'};HOOK.vfx(u,tg,use)}
 else{const bs=CLS[u.cls].basic,pw=Object.entries(bs.f).reduce((s,[k,v])=>s+v*u[k],0);u.mp=Math.min(100,u.mp+8);
  A={u,t:0,dur:.55,hit:false,tg:[pickFoe(u,pool,foes)],pw,ty:bs.ty,x:u.fx.bpoi?{poi:u.fx.bpoi}:{},pj:bs.pj,kind:bs.pj?'proj':'melee'};HOOK.swing(u)}
 b.act=A}
function impact(b,A){const u=A.u;if(A.kind==='none')return;
 if(A.heal){A.tg.forEach(v=>{if(!v||v.dead)return;const h=Math.min(v.mhp-v.hp,Math.round(A.pw*(u.tac==='ho'?1.25:1)*(1+(u.fx.healP||0)/100)));v.hp+=h;u.rec.heal+=h;if(A.x.cleanse){v.poison=null;v.stun=false;v.frz=false}HOOK.float(v,'+'+h,'#7dff9a');HOOK.burst(v,'#7dff9a',6);blog(b,`${u.name} hồi ${h} sinh lực cho ${v.name}.`,u.side)});HOOK.tone(990,.12,'triangle');return}
 let tot=0;const x=A.x,multi=A.sk&&A.sk.tg==='one'&&x.hits?x.hits:1;
 A.tg.forEach(v=>{for(let i=0;i<multi;i++)tot+=strike(b,u,v,A.pw,A.ty,x,false)});
 if(x.shield&&tot){u.sh+=Math.round(tot*x.shield/100);HOOK.float(u,'Khiên','#cfefff')}
 if(x.teamShield&&tot)b.units.filter(v=>v.side===u.side&&!v.dead&&v!==u).forEach(v=>{v.sh+=Math.round(tot*x.teamShield/100);HOOK.float(v,'Khiên','#cfefff')});
 if(x.heal&&!u.dead){const h=Math.min(u.mhp-u.hp,Math.round(u.mhp*x.heal/100));u.hp+=h;u.rec.heal+=h;if(h)HOOK.float(u,'+'+h,'#7dff9a')}
 if(x.ctr)u.ctrN=x.ctr+1;
 if(x.self){u.hp=Math.max(1,u.hp-Math.round(u.mhp*x.self/100))}
 if(x.first)u.atb+=x.first;
 HOOK.shake(A.sk?1+(AD[A.sk.a]?AD[A.sk.a].r:2)*.8:.4);if(tot||A.heal)HOOK.hitS(u,A)}
/* Tiến trận đấu thêm dt giây (đã nhân tốc độ). Khi kết thúc đặt b.over={win,timeout}. */
function step(b,dt){if(b.over)return;b.time+=dt;
 if(b.act){const A=b.act;A.t+=dt;const k=Math.min(1,A.t/A.dur);
  if(A.kind==='melee'){const v=A.tg[0],dir=A.u.side==='a'?1:-1;A.u.ox=(v.x-A.u.x-dir*(8*v.sc+10))*Math.sin(k*Math.PI)}
  else if(A.kind==='proj')A.u.ox=-(A.u.side==='a'?1:-1)*3*Math.sin(k*Math.PI);
  if(!A.hit&&A.t>=A.dur*.5){A.hit=true;impact(b,A)}
  if(A.t>=A.dur){A.u.ox=0;b.act=null;const e=b.units.some(v=>v.side==='e'&&!v.dead),a=b.units.some(v=>v.side==='a'&&!v.dead);if(!e)b.over={win:true};else if(!a)b.over={win:false}}
  return}
 if(b.time>b.limit){b.over={win:false,timeout:true};return}
 let r=null;b.units.forEach(u=>{if(u.dead)return;u.atb+=u.spd*dt*7;if(u.atb>=100&&(!r||u.atb>r.atb))r=u});
 if(r){r.atb-=100;act(b,r)}}
/* Chạy hết một trận không cần giao diện (dùng cho mô phỏng và kiểm thử). */
function runBattle(b,dt=.05){while(!b.over)step(b,dt);return b}
