// Trạng thái game, tạo đệ tử, lưu/nạp
const KEY='thvq-save-1';
let S=null;
const SKIN=['#f2cda6','#e8b98f','#dba57a','#c98f63'];
const HAIRC=['#1d191b','#2a211f','#3b2b23','#4b3a31','#1d191b','#2a211f'];
const HS_M=['bun','band','short','long','straw','bald','bun','band'];
const HS_F=['long','buns','pony','bun','veil','long'];
const ROBE=['#3f6f9f','#a1423c','#3f8b6b','#6b4c9f','#c58e3c','#4b4c56','#e4ddc9','#2f5b7b','#8b5b3b','#5b7b3b','#9f4f7b','#2b3b4b'];
function genName(g){const f=g==='f';return [pick(HO),pick(f?DEM_F:DEM_M),pick(f?TEN_F:TEN_M)].filter(Boolean).join(' ')}
function genLook(g){const rc=pick(ROBE);let rc2=pick(ROBE);while(rc2===rc)rc2=pick(ROBE);
 return{g,sk:pick(SKIN),hc:Math.random()<.06?'#8e8e96':pick(HAIRC),hs:pick(g==='f'?HS_F:HS_M),rc,rc2}}
function spread(pts,rng=Math.random){const k=ATTR.map(()=>.4+rng());const s=k.reduce((a,b)=>a+b);const out={};
 ATTR.forEach(([a],i)=>out[a]=Math.max(3,Math.round(pts*k[i]/s)));return out}
function rollR(w){const t=w.reduce((a,b)=>a+b);let x=Math.random()*t;for(let i=0;i<w.length;i++){if((x-=w[i])<0)return i}return 0}
function bestJob(a){const by={can:'ruong',than:'tieu',ngo:pick(['duoc','kinh']),luc:pick(['lo','vo'])};
 const top=ATTR.map(x=>x[0]).sort((x,y)=>a[y]-a[x])[0];return Math.random()<.75?by[top]:pick(WORK)}
function takenNames(){const o=new Set();if(S){S.ds.forEach(d=>o.add(d.n));(S.cand||[]).forEach(d=>o.add(d.n));if(S.ev&&S.ev.d)o.add(S.ev.d.n)}return o}
function pickHero(r){const t=takenNames();for(let k=r;k>=0;k--){const c=NAMES[k].filter(x=>!t.has(x.n));if(c.length)return pick(c)}return null}
function newDisc(r=0,lv=1){const h=pickHero(r);const g=h?h.g:Math.random()<.42?'f':'m';const a=spread(RAR[r].pts);
 const t0=ARTK.filter(k=>ART[k].t===0&&!ART[k].p);
 const d={id:0,n:h?h.n:genName(g),r,lv,exp:0,re:Math.min(6,Math.floor((lv-1)/10)),a,job:bestJob(a),lk:genLook(g),arts:[pick(t0)],eq:{c:null,n:null},w:null,ar:null,task:null,stud:null,away:0};
 if(h&&HLOOK[h.n])Object.assign(d.lk,HLOOK[h.n]);
 if(h&&SIGA[h.n]){const L=SIGA[h.n].split(',');d.arts=L.filter(a=>!ART[a].p).length?L:[d.arts[0],...L];}
 d.eq.c=d.arts.find(a=>!ART[a].p)||null;d.eq.n=d.arts.find(a=>ART[a].p)||null;return d}
function addDisc(d){d.id=S.nid++;S.ds.push(d);for(const a of d.arts)if(!S.lib.includes(a)){S.lib.push(a);NEWMAN.push(a)}return d}
const NEWMAN=[];
function fresh(){const t=now();
 S={v:1,t,born:t,seed:Math.floor(Math.random()*1e9),res:{bac:300,luong:150,duoc:10,thiet:10,danh:0},
  b:{sanh:1,xa:1,ruong:1,tieu:1,vo:1,duoc:0,lo:0,kinh:0},bq:[],
  ds:[],nid:1,lib:['truongquyen','duongkhi'],items:[],iid:1,
  clr:{},disp:[],lei:{rank:13,tk:5,day:dayKey(t),claim:''},
  q:0,cand:[],candT:0,ev:null,evT:t+90e3,
  tran:{cur:'nhattu',lv:{nhattu:1},pos:[0,0,0,0,0]},st:{recruit:0,craft:0,learn:0,disp:0,lw:0,win:0},log:[],opt:{snd:1,spd:1}};
 const a=addDisc(newDisc(1,1)),b=addDisc(newDisc(0,1)),c=addDisc(newDisc(0,1));
 a.task='vo';b.task='tieu';c.task=null;refreshCand(true);return S}
function save(){S.t=now();try{localStorage.setItem(KEY,JSON.stringify(S))}catch(e){}}
function load(){let o=null;try{o=JSON.parse(localStorage.getItem(KEY)||'null')}catch(e){}
 if(!o||o.v!==1)return null;const f=fresh();
 for(const k in f)if(!(k in o))o[k]=f[k];
 for(const k of BK)if(typeof o.b[k]!=='number')o.b[k]=0;
 for(const r of RES)if(!(o.res[r[0]]>=0))o.res[r[0]]=0;
 o.ds.forEach(d=>{if(!d.eq)d.eq={c:null,n:null};if(!d.arts)d.arts=[]});
 S=o;return S}
const disc=id=>S.ds.find(d=>d.id===id);
const item=id=>id?S.items.find(i=>i.id===id):null;
