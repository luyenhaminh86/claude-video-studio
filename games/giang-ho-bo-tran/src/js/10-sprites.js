/* ---- SPRITES ---- */
/* Chibi 16×16: đầu to (8 hàng), thân ngắn. k viền, h tóc, s da, e mắt, r áo, a điểm nhấn, f quần, w vũ khí */
const BASE=["....kkkkkkkk....","...khhhhhhhhk...","..khhhhhhhhhhk..","..khhhhhhhhhhk..","..khhsssssshhk..","..khssesssesshk.","..kssssssssssk..","...kksssssskk...",
 "....krrrrrrk....","...krrarrarrk...","..ksrrarrarrsk..","...kaaaaaaaak...","...krrrrrrrrk...","....kfk..kfk....","....kfk..kfk....","...kkkk..kkkk..."];
const WEAP={kiem:[[13,10,'s'],[14,10,'k'],[14,9,'w'],[15,8,'w'],[15,7,'w'],[15,6,'w'],[15,5,'w']],
 quyen:[[13,10,'s'],[14,10,'s'],[14,9,'k'],[14,11,'k'],[15,10,'k']],
 cham:[[13,10,'s'],[14,9,'w'],[15,8,'w'],[14,11,'w'],[15,12,'w'],[15,10,'w']],
 y:[[13,10,'s'],[13,2,'a'],[14,2,'a'],[13,3,'a'],[14,3,'a'],[14,1,'k'],...[4,5,6,7,8,9,10,11,12,13,14,15].map(y=>[14,y,'w'])]};
const HAIRF=[[1,4,'k'],[1,5,'h'],[1,6,'h'],[1,7,'h'],[1,8,'k'],[2,8,'h'],[2,9,'h'],[2,10,'k'],[10,0,'a'],[11,0,'a']];
const HAIRM=[[7,0,'h'],[8,0,'h'],[7,-1,'k']];
const SPC={};
/* Mũ/tóc đặc trưng môn phái, vẽ bằng màu c (p.hc) */
function hatOn(g,p,put){const rep=(y0,y1,from,to)=>{for(let y=y0;y<=y1;y++)for(let x=0;x<16;x++)if(g[y][x]===from)g[y][x]=to};
 const row=(y,x0,x1,c)=>{for(let x=x0;x<=x1;x++)put(x,y,c)};
 switch(p.hat){
  case'bald':rep(0,4,'h','s');put(6,2,'c');put(8,2,'c');put(10,2,'c');put(7,3,'c');put(9,3,'c');break;
  case'knot':row(0,6,9,'k');put(7,0,'c');put(8,0,'c');put(7,1,'c');put(8,1,'c');row(2,5,10,'h');break;
  case'band':row(3,3,12,'c');put(13,3,'c');put(14,4,'c');put(15,5,'c');put(14,5,'c');break;
  case'straw':for(let y=0;y<3;y++)for(let x=0;x<16;x++)g[y][x]='.';row(0,6,9,'c');row(1,4,11,'c');row(2,1,14,'c');put(0,2,'k');put(15,2,'k');put(7,1,'k');put(8,1,'k');row(3,2,13,'k');break;
  case'hood':rep(0,4,'h','c');[[2,5],[2,6],[2,7],[13,5],[13,6],[13,7],[3,8],[12,8]].forEach(([x,y])=>put(x,y,'c'));break;
  case'ribbon':[[12,1],[13,1],[13,2],[14,2],[14,3],[15,4],[15,5],[11,1]].forEach(([x,y])=>put(x,y,'c'));break;
  case'flower':[[10,1],[12,1],[11,0],[11,2]].forEach(([x,y])=>put(x,y,'c'));put(11,1,'a');break;
  case'crown':row(1,4,11,'c');put(5,0,'c');put(7,0,'c');put(8,0,'c');put(10,0,'c');put(7,1,'a');put(8,1,'a');break;
  case'flame':row(3,3,12,'c');put(7,2,'a');put(8,2,'c');put(8,1,'a');put(7,1,'c');break;
  case'pin':[[10,2],[11,1],[12,0],[13,0]].forEach(([x,y])=>put(x,y,'c'));put(9,3,'a');break;
  case'tail':put(13,3,'c');[[13,4],[14,5],[14,6],[14,7],[15,8]].forEach(([x,y])=>put(x,y,'h'));break;
  case'turban':rep(0,3,'h','c');put(7,2,'a');put(8,2,'a');row(0,5,10,'c');put(4,0,'k');put(11,0,'k');break;
  case'lama':rep(0,2,'h','c');row(0,5,10,'c');put(7,0,'a');put(8,0,'a');put(4,0,'k');put(11,0,'k');break}
 if(p.patch){put(5,12,'a');put(10,9,'a');put(9,12,'a')}
 if(p.sash){put(5,9,'a');put(6,10,'a');put(9,10,'a');put(10,9,'a')}}
/* Khung hình: 0 đứng, 1 đứng (thở), 2 ra đòn, 3 trúng đòn */
function frameGrid(p,mask,fr){const g=BASE.map(r=>r.split(''));const put=(x,y,c)=>{if(x>=0&&x<16&&y>=0&&y<16)g[y][x]=c};
 if(!['bald','hood','lama','turban','straw'].includes(p.hat))(p.g==='f'?HAIRF:HAIRM).forEach(q=>put(...q));hatOn(g,p,put);WEAP[p.c].forEach(q=>put(...q));
 if(mask)for(let x=3;x<=12;x++)put(x,6,'a');
 const shift=(y0,y1,dx,dy)=>{const old=g.map(r=>r.slice());for(let y=y0;y<=y1;y++)for(let x=0;x<16;x++)g[y][x]='.';for(let y=y0;y<=y1;y++)for(let x=0;x<16;x++){const c=old[y][x];if(c!=='.'){const nx=x+dx,ny=y+dy;if(nx>=0&&nx<16&&ny>=0&&ny<16)g[ny][nx]=c}}};
 if(fr===1)shift(0,7,0,1);
 if(fr===2){shift(0,12,1,0);WEAP[p.c].forEach(([x,y,c])=>{if(c==='w'&&x+2<16)put(x+2-(p.c==='y'?1:0),y,c)})}
 if(fr===3){shift(0,12,-1,0);for(let x=0;x<16;x++)if(g[5][x]==='e')g[5][x]='k'}
 return g}
function spr(p,mask,fr){fr=fr||0;const key=p.n+(mask?1:0)+':'+fr;if(SPC[key])return SPC[key];const g=frameGrid(p,mask,fr);
 const PL={k:p.aw?'#5a3a08':'#140f1c',e:'#140f1c',s:'#f2c79a',f:'#2a2235',h:p.h,r:p.rb,a:p.a,w:p.w,c:p.hc||p.a};
 const mk=white=>{const c=document.createElement('canvas');c.width=c.height=16;const x=c.getContext('2d');
  g.forEach((row,y)=>row.forEach((ch,i)=>{if(ch!=='.'){x.fillStyle=white?'#fff':PL[ch];x.fillRect(i,y,1,1)}}));return c};
 return SPC[key]={c:mk(0),w:mk(1)}}
const PTC={};
/* Chân dung lớn: nền màu môn phái, sprite phóng to ×6 */
const BPC={};
function bigPortrait(id){const L=lookOf(id),k=L.n;if(BPC[k])return BPC[k];const c=document.createElement('canvas');c.width=c.height=112;const x=c.getContext('2d');x.imageSmoothingEnabled=false;
 const pc=PHAI[HD[id].ph][1];x.fillStyle='#1a1424';x.fillRect(0,0,112,112);for(let i=0;i<7;i++){x.globalAlpha=.10+i*.05;x.fillStyle=pc;x.fillRect(0,i*16,112,16)}x.globalAlpha=1;
 x.fillStyle='rgba(0,0,0,.35)';x.fillRect(22,100,68,6);x.drawImage(spr(L).c,8,8,96,96);x.strokeStyle=pc;x.lineWidth=4;x.strokeRect(2,2,108,108);return BPC[k]=c.toDataURL()}
function lookPortrait(L){if(PTC[L.n])return PTC[L.n];const c=document.createElement('canvas');c.width=c.height=32;const x=c.getContext('2d');x.imageSmoothingEnabled=false;x.drawImage(spr(L).c,0,0,32,32);return PTC[L.n]=c.toDataURL()}
function portrait(id){const L=lookOf(id);if(PTC[L.n])return PTC[L.n];const c=document.createElement('canvas');c.width=c.height=32;const x=c.getContext('2d');x.imageSmoothingEnabled=false;x.drawImage(spr(L).c,0,0,32,32);return PTC[L.n]=c.toDataURL()}

