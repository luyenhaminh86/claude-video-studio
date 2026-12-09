/* ---- SPRITES ---- */
const BASE=["......kkkk......",".....khhhhk.....","....khhhhhhk....","....khhssesk....","....khsssssk....",".....kssssk.....","....krrrrrrk....","...krrarrrrrk...","...ksrarrrrsk...","...krrarrrrrk...","....kaaaaaak....","....krrrrrrk....","...krrrrrrrrk...","....kfk..kfk....","....kfk..kfk....","...kkkk.kkkk...."];
const WEAP={kiem:[[12,8,'a'],[13,8,'k'],[13,7,'w'],[14,6,'w'],[15,5,'w'],[12,9,'a']],
 quyen:[[12,8,'a'],[13,8,'s'],[14,8,'k'],[13,7,'k'],[13,9,'k']],
 cham:[[12,8,'w'],[13,7,'w'],[14,6,'w'],[13,8,'w'],[14,8,'w'],[13,9,'w'],[14,10,'w']],
 y:[[12,1,'a'],[13,1,'a'],[12,2,'a'],[13,2,'a'],[13,0,'k'],...[3,4,5,6,7,8,9,10,11,12,13,14,15].map(y=>[13,y,'w']),[12,8,'s']]};
const HAIRF=[[3,3,'k'],[4,4,'h'],[3,4,'k'],[4,5,'h'],[3,5,'k'],[4,6,'h'],[3,6,'k'],[8,0,'a']];
const SPC={};
function spr(p,mask){const key=p.n+(mask?1:0);if(SPC[key])return SPC[key];
 const g=BASE.map(r=>r.split(''));const put=(x,y,c)=>{if(x>=0&&x<16&&y>=0&&y<16)g[y][x]=c};
 if(p.g==='f')HAIRF.forEach(q=>put(...q));WEAP[p.c].forEach(q=>put(...q));
 if(mask)for(let x=6;x<=10;x++)put(x,4,'a');
 const PL={k:'#140f1c',e:'#140f1c',s:'#f2c79a',f:'#2a2235',h:p.h,r:p.rb,a:p.a,w:p.w};
 const mk=white=>{const c=document.createElement('canvas');c.width=c.height=16;const x=c.getContext('2d');
  g.forEach((row,y)=>row.forEach((ch,i)=>{if(ch!=='.'){x.fillStyle=white?'#fff':PL[ch];x.fillRect(i,y,1,1)}}));return c};
 return SPC[key]={c:mk(0),w:mk(1)}}
const PTC={};
function portrait(id){const L=lookOf(id);if(PTC[L.n])return PTC[L.n];const c=document.createElement('canvas');c.width=c.height=32;const x=c.getContext('2d');x.imageSmoothingEnabled=false;x.drawImage(spr(L).c,0,0,32,32);return PTC[L.n]=c.toDataURL()}

