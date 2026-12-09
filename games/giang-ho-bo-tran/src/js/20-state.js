/* ---- SAVE ---- */
const KEY='ghbt-save-v3';
const newHero=()=>({lv:1,st:1,sh:0,rl:0,eq:{c1:null,c2:null,noi:null,khinh:null}});
function pickArt(boost){const r=Math.random(),rr=r<boost?2:r<.38?1:0,pool=ARTS.filter(a=>a.r===rr);return pool[Math.floor(Math.random()*pool.length)]}
function fresh(){const o={tieuho:newHero(),luckiem:newHero(),dinhthao:newHero()};o.tieuho.eq.c1='thaito';o.luckiem.eq.c1='toanchan';o.luckiem.eq.noi='toanchantam';o.dinhthao.eq.c1='nhatduong';
 return{gold:300,gems:300,qi:100,mer:0,mfail:0,cleared:-1,owned:o,team:['tieuho','luckiem',null,null,'dinhthao',null],
  arts:{thaito:{t:1,pg:0},toanchan:{t:1,pg:0},toanchantam:{t:1,pg:0},nhatduong:{t:1,pg:0},kimchung:{t:0,pg:3},ngocphong:{t:0,pg:3},thaothuong:{t:0,pg:3},hoason:{t:0,pg:2}},
  shop:null,dz:null,idle:Date.now(),snd:true,auto:true,spd:1}}
function migrate(d,ver){const s=fresh();['gold','gems','qi','mer','mfail','cleared','team','idle','snd','auto','spd','dz'].forEach(k=>{if(d[k]!==undefined&&d[k]!==null)s[k]=d[k]});
 if(ver===1)s.qi+=(d.nl||0)*150;const f=fresh();s.owned={};
 for(const id in d.owned){if(!HD[id])continue;const o=d.owned[id];s.owned[id]={...newHero(),lv:o.lv||1,st:o.st||1,sh:o.sh||0,rl:o.rl!==undefined?o.rl:Math.min(4,Math.floor(((o.lv||1)-1)/20))};if(f.owned[id])s.owned[id].eq={...f.owned[id].eq}}
 if(ver===2&&d.arts){let n=0;for(const a in d.arts)n+=(d.arts[a].t||0)*3+(d.arts[a].pg||0);for(let i=0;i<n;i++){const a=pickArt(.08).id;s.arts[a]=s.arts[a]||{t:0,pg:0};s.arts[a].pg++}}
 return s}
function load(){try{let d=JSON.parse(localStorage.getItem(KEY));if(d)return Object.assign(fresh(),d);
 d=JSON.parse(localStorage.getItem('ghbt-save-v2'));if(d)return migrate(d,2);d=JSON.parse(localStorage.getItem('ghbt-save-v1'));if(d)return migrate(d,1)}catch(e){}return fresh()}
let S=load();
const setS=s=>{S=s};
const save=()=>{try{localStorage.setItem(KEY,JSON.stringify(S))}catch(e){}};
const fmt=n=>Math.floor(n).toLocaleString('vi-VN');
const phc=k=>`<span class="ph" style="background:${PHAI[k][1]}">${PHAI[k][0]}</span>`;
const clamp=(v,a,b)=>Math.max(a,Math.min(b,v));

