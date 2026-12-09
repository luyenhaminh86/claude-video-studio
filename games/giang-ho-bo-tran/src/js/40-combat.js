/* ---- BATTLE ENGINE (không phụ thuộc DOM; giao diện gắn hiệu ứng qua HOOK) ---- */
const HOOK={float(){},burst(){},tone(){},shake(){},say(){}};
const BATTLE_LIMIT=120;
function unit(side,slot,st,look,mask,name,cls,boss,id){const col=slot<3?0:1;
 return{...st,side,slot,id,name,cls,boss,look,mask,hp:st.sl,mhp:st.sl,mp:30,sh:0,atb:Math.random()*40+(st.fx.first||0),
  sc:boss?3:2,x:side==='a'?(col?72:124):(col?248:196),y:112+(slot%3)*28,ox:0,fl:0,dead:false,dt:0,q:false,poison:null,frz:false,stun:false,ctrN:0,
  rec:{dmg:0,tak:0,heal:0,dodge:0,miss:0,crit:0,blk:0,skill:0,stun:0,kills:0,atk:0,ngAtk:0,blkd:0,lost:0,dieT:-1}}}
/* team: mảng 6 ô (id hiệp khách hoặc null). Trả về null nếu đội trống. */
function newBattle(si,team,auto){const us=[];
 team.forEach((id,slot)=>{if(id)us.push(unit('a',slot,full(id),HD[id],false,HD[id].n,HD[id].c,false,id))});
 if(!us.length)return null;
 stageFoes(si).forEach(f=>{const u=unit('e',f.slot,foeFull(f,si),f,!f.boss,f.n,f.c,!!f.boss);if(f.boss){u.y=146;u.x=200}us.push(u)});
 const aTP=us.reduce((a,u)=>a+u.tp,0)/us.length,aNC=us.reduce((a,u)=>a+u.nc,0)/us.length;
 us.forEach(u=>{u.spd=clamp(10*Math.sqrt(u.tp/aTP),5,20);u.mpg=10+10*Math.min(2,u.nc/aNC)+(u.fx.mpR||0)});
 return{si,units:us,act:null,over:null,time:0,auto,log:[]}}
function blog(b,txt,side){b.log.push({t:b.time,txt,side});if(b.log.length>400)b.log.shift()}
const kill=(b,v,by)=>{if(v.hp<=0&&!v.dead){v.hp=0;v.dead=true;v.dt=0;v.rec.dieT=b.time;if(by)by.rec.kills++;blog(b,`${v.name} gục ngã.`,v.side)}};
function hurt(b,v,d,by){if(v.sh>0){const a=Math.min(v.sh,d);v.sh-=a;d-=a}v.hp-=d;v.rec.tak+=d;if(by)by.rec.dmg+=d;kill(b,v,by);return d}
function strike(b,u,v,pw,ty,x,noProc){if(v.dead||u.dead)return 0;
 u.rec.atk++;if(ty==='ng'&&!x.sure)u.rec.ngAtk++;
 if(!x.sure&&Math.random()*100<R_.dodge(v,u)){HOOK.float(v,'Né','#cfe9ff');v.rec.dodge++;u.rec.miss++;blog(b,`${v.name} né được đòn của ${u.name}.`,v.side);
  if(v.fx.mpDodge)v.mp=Math.min(100,v.mp+v.fx.mpDodge);
  if(v.ctrN>0&&!noProc){HOOK.float(v,'Phản kích','#ffd84a');strike(b,v,u,v.ng,'ng',{},true)}return 0}
 let d=R_.dmg(pw,ty,v)*(.92+Math.random()*.16);
 const cr=Math.random()*100<R_.crit(u,v)+(x.crit||0);if(cr){d*=1.6;u.rec.crit++}
 const bl=ty==='ng'&&!x.sure&&Math.random()*100<R_.block(v,u);if(bl){d*=.5;v.rec.blk++;u.rec.blkd++}
 if(x.breakS&&v.sh>0){v.sh=0;HOOK.float(v,'Phá khiên','#cfefff')}
 d=Math.max(1,Math.round(d));hurt(b,v,d,u);v.fl=.12;v.mp=Math.min(100,v.mp+5);
 HOOK.float(v,(cr?'Bạo ':'')+(bl?'Đỡ ':'')+d,cr?'#ffd84a':ty==='nc'?'#b8e8ff':'#fff');HOOK.burst(v,ty==='nc'?'#b8e8ff':'#fff',3);
 blog(b,`${u.name} → ${v.name}: ${d}${cr?' (bạo kích)':''}${bl?' (bị đỡ)':''}`,u.side);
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
 const hurtAlly=allies.filter(v=>v.hp/v.mhp<.65||v.poison||v.stun||v.frz);
 const can=u.sk.filter(s=>u.mp>=s.mp&&(s.ty!=='heal'||hurtAlly.length)).sort((a,b2)=>b2.mp-a.mp);
 const use=can.length&&(u.side==='e'||b.auto||u.q)?can[0]:null;
 let A;
 if(use){u.mp-=use.mp;u.q=false;u.rec.skill++;HOOK.say(u,use.n+'!');HOOK.tone(660,.1);HOOK.tone(880,.15,'triangle');blog(b,`${u.name} thi triển ${use.n}.`,u.side);
  const x=use.x;let pw=use.pw;if(x.lowHp&&u.hp<u.mhp/2)pw*=1+x.lowHp/100;
  const tg=use.tg==='one'?[rnd(pool)]:use.tg==='row'?pool:use.tg==='all'?foes:use.tg==='rand'?Array.from({length:x.hits||1},()=>rnd(foes)):[hurtAlly.sort((a,c)=>a.hp/a.mhp-c.hp/c.mhp)[0]];
  A={u,t:0,dur:.85,hit:false,tg,pw,ty:use.ty,x,sk:use,heal:use.ty==='heal',pj:use.pj,kind:use.pj?'proj':'melee'}}
 else{const bs=CLS[u.cls].basic,pw=Object.entries(bs.f).reduce((s,[k,v])=>s+v*u[k],0);u.mp=Math.min(100,u.mp+8);
  A={u,t:0,dur:.55,hit:false,tg:[rnd(pool)],pw,ty:bs.ty,x:{},pj:bs.pj,kind:bs.pj?'proj':'melee'}}
 b.act=A}
function impact(b,A){const u=A.u;if(A.kind==='none')return;
 if(A.heal){A.tg.forEach(v=>{if(!v||v.dead)return;const h=Math.min(v.mhp-v.hp,Math.round(A.pw));v.hp+=h;u.rec.heal+=h;if(A.x.cleanse){v.poison=null;v.stun=false;v.frz=false}HOOK.float(v,'+'+h,'#7dff9a');HOOK.burst(v,'#7dff9a',6);blog(b,`${u.name} hồi ${h} sinh lực cho ${v.name}.`,u.side)});HOOK.tone(990,.12,'triangle');return}
 let tot=0;const x=A.x,multi=A.sk&&A.sk.tg==='one'&&x.hits?x.hits:1;
 A.tg.forEach(v=>{for(let i=0;i<multi;i++)tot+=strike(b,u,v,A.pw,A.ty,x,false)});
 if(x.shield&&tot){u.sh+=Math.round(tot*x.shield/100);HOOK.float(u,'Khiên','#cfefff')}
 if(x.ctr)u.ctrN=x.ctr+1;
 if(x.self){u.hp=Math.max(1,u.hp-Math.round(u.mhp*x.self/100))}
 if(x.first)u.atb+=x.first;
 HOOK.shake(A.sk?1:.4);HOOK.tone(A.sk?140:200,.07,'sawtooth')}
/* Tiến trận đấu thêm dt giây (đã nhân tốc độ). Khi kết thúc đặt b.over={win,timeout}. */
function step(b,dt){if(b.over)return;b.time+=dt;
 if(b.act){const A=b.act;A.t+=dt;const k=Math.min(1,A.t/A.dur);
  if(A.kind==='melee'){const v=A.tg[0],dir=A.u.side==='a'?1:-1;A.u.ox=(v.x-A.u.x-dir*(8*v.sc+10))*Math.sin(k*Math.PI)}
  else if(A.kind==='proj')A.u.ox=-(A.u.side==='a'?1:-1)*3*Math.sin(k*Math.PI);
  if(!A.hit&&A.t>=A.dur*.5){A.hit=true;impact(b,A)}
  if(A.t>=A.dur){A.u.ox=0;b.act=null;const e=b.units.some(v=>v.side==='e'&&!v.dead),a=b.units.some(v=>v.side==='a'&&!v.dead);if(!e)b.over={win:true};else if(!a)b.over={win:false}}
  return}
 if(b.time>BATTLE_LIMIT){b.over={win:false,timeout:true};return}
 let r=null;b.units.forEach(u=>{if(u.dead)return;u.atb+=u.spd*dt*7;if(u.atb>=100&&(!r||u.atb>r.atb))r=u});
 if(r){r.atb-=100;act(b,r)}}
/* Chạy hết một trận không cần giao diện (dùng cho mô phỏng và kiểm thử). */
function runBattle(b,dt=.05){while(!b.over)step(b,dt);return b}
