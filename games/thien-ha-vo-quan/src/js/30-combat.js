// Lõi trận đấu tự động: theo thanh tốc độ, đủ 100 nội lực thì ra chiêu. Trả về nhật ký để màn hình phát lại.
function mkUnit(src,side,i,role='C',bon={}){const s=stats(src),c=ART[src.eq.c],w=src.fw||item(src.w);
 s.hp=Math.round(s.hp*(1+(bon.hp||0)));s.atk=Math.round(s.atk*(1+(bon.atk||0))*(role==='H'?1.15:1));s.def=Math.round(s.def*(1+(bon.def||0))*(role==='T'?1.2:1));
 s.spd=Math.round(s.spd*(1+(bon.spd||0))*(role==='C'?1.1:1));s.cr+=bon.cr||0;s.dg+=bon.dg||0;if(role==='C')s.en0+=20;
 return{n:src.n,side,i,lk:src.lk,lv:src.lv,r:src.r,max:s.hp,hp:s.hp,atk:s.atk,def:s.def,spd:s.spd,cr:s.cr,dg:s.dg,skp:s.skp,reg:s.reg,
  role,en:Math.min(100,s.en0),g:0,art:c&&!c.p?c:null,artId:src.eq.c,wty:w?w.ty:(c?c.ty:'quyen'),stun:0,dot:[],brk:0,brkv:0,dead:false,boss:src.mul>1}}
const FROLE='TCCHH';
function sim(A,B,seed=1,oa={},ob={}){const R=mulberry(seed),U=[...A.map((d,i)=>mkUnit(d,0,i,(oa.roles||FROLE)[i]||'C',oa.bon)),...B.map((d,i)=>mkUnit(d,1,i,(ob.roles||FROLE)[i]||'C',ob.bon))];
 const RW={T:3,C:2,H:1},pickT=f=>{let t=f.reduce((a,u)=>a+RW[u.role],0)*R();for(const u of f){if((t-=RW[u.role])<0)return u}return f[0]};
 U.forEach(u=>u.g=R()*400);const init=U.map(u=>({...u,dot:[]}));const log=[];
 const alive=s=>U.filter(u=>u.side===s&&!u.dead);
 function hit(u,t,m,o,ev){if(R()*100<t.dg){ev.hits.push({t:U.indexOf(t),dg:1});return}
  const crit=R()*100<u.cr+(o.cr||0),def=t.def*(t.brk>0?1-t.brkv:1);
  const d=Math.max(1,Math.round(u.atk*m*(crit?1.6:1)*60/(60+def)*(.92+R()*.16)));
  t.hp-=d;t.en=Math.min(100,t.en+8);const h={t:U.indexOf(t),d,cr:crit?1:0};
  if(o.stun&&R()<o.stun){t.stun=1;h.st='stun'}
  if(o.dot){t.dot.push({v:Math.max(1,Math.round(u.atk*o.dot*.6)),n:3});h.st=h.st||'dot'}
  if(o.brk){t.brk=2;t.brkv=o.brk;h.st=h.st||'brk'}
  if(t.hp<=0){t.hp=0;t.dead=true;h.k=1}h.hp=t.hp;ev.hits.push(h)}
 let n=0;
 while(n<160&&alive(0).length&&alive(1).length){
  const L=U.filter(u=>!u.dead);let best=null,bt=1e9;for(const u of L){const t=(1000-u.g)/u.spd;if(t<bt){bt=t;best=u}}
  for(const u of L)u.g+=u.spd*bt;best.g=0;n++;const u=best,ui=U.indexOf(u),ev={u:ui,k:'atk',hits:[],pre:[]};
  for(const d of u.dot){u.hp-=d.v;d.n--;ev.pre.push({t:ui,d:d.v})}u.dot=u.dot.filter(d=>d.n>0);
  if(u.hp<=0){u.hp=0;u.dead=true;ev.k='die';ev.hp=0;log.push(ev);continue}
  if(u.reg){const h=Math.round(u.max*u.reg);u.hp=Math.min(u.max,u.hp+h);ev.reg=h}
  if(u.brk>0)u.brk--;
  if(u.stun){u.stun=0;ev.k='stun';ev.hp=u.hp;log.push(ev);continue}
  const foes=alive(1-u.side),fr=alive(u.side),A=u.art;
  if(A&&u.en>=100){u.en=0;ev.k='sk';ev.sk=u.artId;const m=A.m*u.skp,o={cr:A.cr,stun:A.stun,dot:A.dot,brk:A.brk};
   if(A.k==='one'){const t=foes.slice().sort((a,b)=>a.hp/a.max-b.hp/b.max)[0];hit(u,t,m,o,ev)}
   else if(A.k==='multi'){for(let j=0;j<A.h;j++){const f=alive(1-u.side);if(!f.length)break;hit(u,f[Math.floor(R()*f.length)],m,o,ev)}}
   else if(A.k==='all'){for(let j=0;j<(A.h||1);j++)for(const t of alive(1-u.side))hit(u,t,m,o,ev)}
   else{const tg=A.k==='heal'?[fr.slice().sort((a,b)=>a.hp/a.max-b.hp/b.max)[0]]:fr;ev.heal=[];
    for(const t of tg){const h=Math.round(u.atk*m*(.95+R()*.1));t.hp=Math.min(t.max,t.hp+h);ev.heal.push({t:U.indexOf(t),h,hp:t.hp})}}
  }else{const t=pickT(foes);hit(u,t,1,{},ev);u.en=Math.min(100,u.en+(A?25:0))}
  ev.en=u.en;ev.hp=u.hp;log.push(ev)}
 return{win:!alive(1).length&&alive(0).length>0,log,init,end:U.map(u=>({hp:u.hp,dead:u.dead}))}}
