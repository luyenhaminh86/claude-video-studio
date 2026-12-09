/* ---- SAVE ---- */
const KEY='ghbt-save-v3';
const newHero=()=>({lv:1,st:1,sh:0,rl:0,aw:0,eq:{c1:null,c2:null,noi:null,khinh:null}});
function pickArt(boost){const r=Math.random(),rr=r<boost?2:r<.38?1:0,pool=ARTS.filter(a=>a.r===rr);return pool[Math.floor(Math.random()*pool.length)]}
function fresh(){const o={tieuho:newHero(),luckiem:newHero(),dinhthao:newHero()};o.tieuho.eq.c1='thaito';o.luckiem.eq.c1='toanchan';o.luckiem.eq.noi='toanchantam';o.dinhthao.eq.c1='nhatduong';
 return{gold:300,gems:300,qi:100,mer:0,mfail:0,cleared:-1,owned:o,team:['tieuho','luckiem',null,null,'dinhthao',null],
  arts:{thaito:{t:1,pg:0},toanchan:{t:1,pg:0},toanchantam:{t:1,pg:0},nhatduong:{t:1,pg:0},kimchung:{t:0,pg:3},ngocphong:{t:0,pg:3},thaothuong:{t:0,pg:3},hoason:{t:0,pg:2}},
  shop:null,dz:null,idle:Date.now(),snd:true,ve:1000,vm:.5,vs:.8,diff:1,auto:true,spd:1,inv:[],mat:0,combos:{},thn:0,herb:{lc:0,ns:0,tl:0},pill:{},lo:null,pillB:0,pillG:0,bq:[],dzm:'deu',hard:{},seen:{},rep:0,act:actFresh(),tut:0,trp:{cur:'tamtai',lv:{}}}}
function migrate(d,ver){const s=fresh();['gold','gems','qi','mer','mfail','cleared','team','idle','snd','auto','spd','dz'].forEach(k=>{if(d[k]!==undefined&&d[k]!==null)s[k]=d[k]});
 if(ver===1)s.qi+=(d.nl||0)*150;const f=fresh();s.owned={};
 for(const id in d.owned){if(!HD[id])continue;const o=d.owned[id];s.owned[id]={...newHero(),lv:o.lv||1,st:o.st||1,sh:o.sh||0,rl:o.rl!==undefined?o.rl:Math.min(4,Math.floor(((o.lv||1)-1)/20))};if(f.owned[id])s.owned[id].eq={...f.owned[id].eq}}
 if(ver===2&&d.arts){let n=0;for(const a in d.arts)n+=(d.arts[a].t||0)*3+(d.arts[a].pg||0);for(let i=0;i<n;i++){const a=pickArt(.08).id;s.arts[a]=s.arts[a]||{t:0,pg:0};s.arts[a].pg++}}
 return s}
function load(){try{let d=JSON.parse(localStorage.getItem(KEY));if(d){const r=sanitize(d);return r.ok?r.state:Object.assign(fresh(),d)}
 d=JSON.parse(localStorage.getItem('ghbt-save-v2'));if(d)return migrate(d,2);d=JSON.parse(localStorage.getItem('ghbt-save-v1'));if(d)return migrate(d,1)}catch(e){}return fresh()}
/* ---- MÃ LƯU & SAO LƯU ---- */
const fnv=s=>{let h=0x811c9dc5;for(let i=0;i<s.length;i++){h^=s.charCodeAt(i);h=Math.imul(h,0x01000193)>>>0}return h.toString(36)};
const b64e=s=>btoa(unescape(encodeURIComponent(s))),b64d=s=>decodeURIComponent(escape(atob(s)));
function exportCode(s){const j=JSON.stringify(s);return'GHBT3.'+b64e(j)+'.'+fnv(j)}
/* Trả về {ok:true,state} hoặc {ok:false,err}. Chấp nhận mã có khoảng trắng hay xuống dòng do sao chép. */
function importCode(code){code=String(code||'').replace(/\s+/g,'');const m=/^GHBT3\.([A-Za-z0-9+/=]+)\.([a-z0-9]+)$/.exec(code);
 if(!m)return{ok:false,err:'Mã không đúng định dạng. Mã lưu bắt đầu bằng GHBT3.'};
 let j;try{j=b64d(m[1])}catch(e){return{ok:false,err:'Mã bị hỏng, không giải được.'}}
 if(fnv(j)!==m[2])return{ok:false,err:'Mã bị thiếu hoặc sai ký tự (sai mã kiểm tra). Hãy sao chép lại toàn bộ.'};
 let d;try{d=JSON.parse(j)}catch(e){return{ok:false,err:'Nội dung mã không đọc được.'}}
 return sanitize(d)}
function sanitize(d){if(!d||typeof d!=='object'||!d.owned||!Array.isArray(d.team))return{ok:false,err:'Mã không chứa tiến trình hợp lệ.'};
 const s=Object.assign(fresh(),d);for(const k of['gold','gems','qi','mer','mfail','cleared'])if(typeof s[k]!=='number'||!isFinite(s[k]))return{ok:false,err:'Dữ liệu tài nguyên bị lỗi.'};
 s.owned={};for(const id in d.owned)if(HD[id])s.owned[id]={...newHero(),...d.owned[id],eq:{...newHero().eq,...(d.owned[id].eq||{})}};
 if(!Object.keys(s.owned).length)return{ok:false,err:'Mã không có hiệp khách nào.'};
 s.arts={};for(const a in d.arts||{})if(AD[a])s.arts[a]=d.arts[a];
 for(const id in s.owned)if(s.owned[id].tac!==undefined&&!TAC[s.owned[id].tac])delete s.owned[id].tac;
 for(const id in s.owned)for(const k in s.owned[id].eq){const a=s.owned[id].eq[k];if(a&&!AD[a])s.owned[id].eq[k]=null}
 s.inv=Array.isArray(d.inv)?d.inv.filter(it=>it&&GSN[it.s]&&QUAL[it.q]&&Array.isArray(it.m)&&Array.isArray(it.sub)):[];s.inv.forEach(it=>{if(it.en>0&&!String(it.m[0]).endsWith('P'))it.m=[it.m[0],+(it.m[1]*(1+.08*it.en)).toFixed(1)];delete it.en});if(typeof s.mat!=='number')s.mat=0;
 const us=new Set(s.inv.map(it=>it.u));for(const id in s.owned){const g=s.owned[id].gear;if(g)for(const k in g)if(g[k]&&!us.has(g[k]))g[k]=null}
 s.mer=Math.max(0,Math.min(MERN,Math.floor(s.mer)));if(typeof s.thn!=='number')s.thn=0;
 s.herb={lc:0,ns:0,tl:0};for(const k in s.herb){const v=(d.herb||{})[k];if(typeof v==='number'&&v>=0)s.herb[k]=Math.floor(v)}
 s.pill={};for(const k in d.pill||{})if(PILL[k]&&d.pill[k]>0)s.pill[k]=Math.floor(d.pill[k]);if(s.lo&&!PILL[s.lo.p])s.lo=null;
 s.bq=Array.isArray(d.bq)?d.bq.filter(id=>s.owned[id]).slice(0,2):[];if(typeof s.dzm!=='string')s.dzm='deu';
 s.hard={};for(const k in d.hard||{})if(+k>=0&&+k<NST&&d.hard[k]>0)s.hard[k]=d.hard[k]&7;s.seen={};for(const k in d.seen||{})if(+k>=0&&+k<CH.length)s.seen[k]=1;
 if(typeof s.rep!=='number'||!isFinite(s.rep))s.rep=0;s.rep=Math.max(-100,Math.min(100,s.rep));
 {const A=actFresh(),x=d.act&&typeof d.act==='object'?d.act:{};s.act={...A,...x,dq:{...A.dq,...(x.dq||{})},ci:{...A.ci,...(x.ci||{})},wb:{...A.wb,...(x.wb||{})},stat:{...A.stat,...(x.stat||{})},ach:{...(x.ach||{})}};
  if(!(s.act.rank>=1&&s.act.rank<=101))s.act.rank=101;s.act.rank=Math.floor(s.act.rank);s.act.def=Array.from({length:6},(_,i)=>Array.isArray(x.def)&&s.owned[x.def[i]]?x.def[i]:null);s.act.dlog=Array.isArray(x.dlog)?x.dlog.slice(0,10):[]}
 s.ve=typeof s.ve==='number'&&isFinite(s.ve)?Math.max(0,Math.floor(s.ve)):0;
 s.diff=[0,1,2].includes(s.diff)?s.diff:1;
 {const t=d.trp&&typeof d.trp==='object'?d.trp:{},lv={};for(const k in TRAN){const v=t.lv&&t.lv[k];if(Number.isInteger(v)&&v>=1)lv[k]=Math.min(TMAX,v)}s.trp={cur:TRAN[t.cur]?t.cur:t.cur===''?'':'tamtai',lv}}
 for(const k of['vm','vs'])s[k]=typeof s[k]==='number'&&isFinite(s[k])?Math.max(0,Math.min(1,s[k])):fresh()[k];
 if(typeof d.tut!=='number')s.tut=s.cleared>=2?99:0;
 s.combos={};for(const c in d.combos||{})if(CD[c])s.combos[c]=1;
 s.team=Array.from({length:6},(_,i)=>s.owned[d.team[i]]?d.team[i]:null);s.shop=null;
 return{ok:true,state:s}}
const BK='ghbt-backups';
function backups(){try{const b=JSON.parse(localStorage.getItem(BK));return Array.isArray(b)?b:[]}catch(e){return[]}}
/* Lưu một bản dự phòng nếu khác bản gần nhất; giữ 3 bản mới nhất. */
function backupNow(s){try{const code=exportCode(s),b=backups();if(b[0]&&b[0].code===code)return;b.unshift({t:Date.now(),code,cl:s.cleared,lv:Object.values(s.owned).reduce((a,o)=>Math.max(a,o.lv),0)});localStorage.setItem(BK,JSON.stringify(b.slice(0,3)))}catch(e){}}
let S=load();backupNow(S);
const setS=s=>{S=s};
const save=()=>{try{localStorage.setItem(KEY,JSON.stringify(S))}catch(e){}};
const fmt=n=>Math.floor(n).toLocaleString('vi-VN');
const phc=k=>`<span class="ph" style="background:${PHAI[k][1]}">${PHAI[k][0]}</span>`;
const clamp=(v,a,b)=>Math.max(a,Math.min(b,v));

