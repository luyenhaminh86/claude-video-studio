// Tiện ích chung
const clamp=(v,a,b)=>v<a?a:v>b?b:v;
const rnd=(a,b)=>a+Math.random()*(b-a);
const rint=(a,b)=>Math.floor(rnd(a,b+1));
const pick=a=>a[Math.floor(Math.random()*a.length)];
const shuffle=a=>{for(let i=a.length-1;i>0;i--){const j=Math.floor(Math.random()*(i+1));[a[i],a[j]]=[a[j],a[i]]}return a};
function mulberry(seed){return()=>{seed|=0;seed=seed+0x6D2B79F5|0;let t=Math.imul(seed^seed>>>15,1|seed);t=t+Math.imul(t^t>>>7,61|t)^t;return((t^t>>>14)>>>0)/4294967296}}
function fmt(n){n=Math.floor(n);const a=Math.abs(n);
 if(a<1e4)return ''+n;if(a<1e6)return +(n/1e3).toFixed(a<1e5?1:0)+'K';if(a<1e9)return +(n/1e6).toFixed(1)+'M';return +(n/1e9).toFixed(1)+'B'}
function fmtT(s){s=Math.max(0,Math.ceil(s));if(s<60)return s+'s';const m=Math.floor(s/60);
 if(m<60)return m+'ph'+(s%60?' '+s%60+'s':'');const h=Math.floor(m/60);return h+'h'+(m%60?' '+m%60+'ph':'')}
const esc=s=>String(s).replace(/[&<>"]/g,c=>({'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;'}[c]));
let now=()=>Date.now();
const dayKey=(t=now())=>{const d=new Date(t);return d.getFullYear()+'-'+(d.getMonth()+1)+'-'+d.getDate()};
