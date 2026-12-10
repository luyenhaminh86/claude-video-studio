// Đồ họa pixel: biểu tượng, nhân vật chiến đấu (có viền tự động), chân dung, nhân vật tí hon trong võ quán
const OUT='#17121a';
function gridNew(w,h){return{w,h,p:new Array(w*h).fill(null)}}
function gset(G,x,y,c){x|=0;y|=0;if(x>=0&&y>=0&&x<G.w&&y<G.h)G.p[y*G.w+x]=c}
function grect(G,x,y,w,h,c){for(let j=0;j<h;j++)for(let i=0;i<w;i++)gset(G,x+i,y+j,c)}
function gOutline(G,c=OUT){const q=G.p.slice();for(let y=0;y<G.h;y++)for(let x=0;x<G.w;x++){if(q[y*G.w+x])continue;
 const n=(x>0&&q[y*G.w+x-1])||(x<G.w-1&&q[y*G.w+x+1])||(y>0&&q[(y-1)*G.w+x])||(y<G.h-1&&q[(y+1)*G.w+x]);if(n)G.p[y*G.w+x]=c}}
function gCanvas(G,s=1,flip=false){const c=document.createElement('canvas');c.width=G.w*s;c.height=G.h*s;const x=c.getContext('2d');
 for(let j=0;j<G.h;j++)for(let i=0;i<G.w;i++){const col=G.p[j*G.w+i];if(col){x.fillStyle=col;x.fillRect((flip?G.w-1-i:i)*s,j*s,s,s)}}return c}
function shade(hex,k){const n=parseInt(hex.slice(1),16);let r=n>>16,g=n>>8&255,b=n&255;
 if(k<0){r*=1+k;g*=1+k;b*=1+k}else{r+=(255-r)*k;g+=(255-g)*k;b+=(255-b)*k}
 return '#'+[r,g,b].map(v=>Math.round(clamp(v,0,255)).toString(16).padStart(2,'0')).join('')}

// ---------- Biểu tượng 12x12 ----------
const ICONS={
 bac:['............','............','..a......a..','.aba....aba.','.abbaaaabbaa','.abbbbbbbbba','..abbbbbbba.','...acccccaa.','....aaaaa...','............'],
 luong:['.....aa.....','....abba....','.....aa.....','...abbbba...','..abbbbbba..','..abbcbbba..','..abcccbba..','..abbcbbba..','..abbbbbba..','...aaaaaa...'],
 duoc:['......a.....','.....aba..a.','....abba.aba','....abbaabba','.....aba.aba','..aa..c.aa..','.abba.cabba.','..aa.ccc.aa.','....cdddc...','....cdddc...','.....ccc....'],
 thiet:['............','............','....aaaaaaa.','...abbbbbca.','..abbbbbcca.','.aaaaaaaacca','.abbbbbbbca.','.abbbbbbbaa.','.aaaaaaaaa..'],
 danh:['...aaaaaa...','..abbbbbba..','.abbbcbbbba.','.abbcccbbba.','.abcccccbba.','.abbcccbbba.','.abbcbcbbba.','..abbbbbba..','...aaaaaa...','....d..d....','...dd..dd...'],
 exp:['.....a......','....aba.....','...abbba....','..abbbbba...','.aaabbbaaa..','...abbba....','...abbba....','...abbba....','...aaaaa....'],
};
const ICP={
 bac:{a:'#4c5263',b:'#e3e7ef',c:'#a7aebe'},luong:{a:'#6a4c26',b:'#d8b273',c:'#8c6a38'},duoc:{a:'#2c5a34',b:'#6cc072',c:'#7a5634',d:'#c89a5a'},
 thiet:{a:'#20283a',b:'#6f85a8',c:'#3d4b68'},danh:{a:'#7a4e12',b:'#f1c04f',c:'#c8432f',d:'#c8432f'},exp:{a:'#1f4d6b',b:'#7fd0f0'},
};
// Biểu tượng đơn sắc (điều hướng)
const MASK={
 home:['.....##.....','....####....','..########..','.##########.','####....####','..##.##.##..','..##.##.##..','..##....##..','..##.##.##..','..########..'],
 ppl:['...##...##..','..####.####.','..####.####.','...##...##..','.######.####','########.###','##.####.####','.#.####..##.','...#..#..#..'],
 map:['.##.....##..','####...####.','.##..#..##..','..#.###.#...','...#####....','..##.#.##...','.##..#..##..','##...#...##.','.....#......','....###.....'],
 arena:['.#..........','.######.....','.#######....','.######.....','.#..........','.#..........','.#...####...','.#..######..','.#.########.','############'],
 scroll:['.##########.','#.########.#','.#........#.','.#.######.#.','.#........#.','.#.#####..#.','.#........#.','.#.######.#.','#.########.#','.##########.'],
 gear:['....##......','.#.####.#...','.########...','..##..##....','###....###..','###....###..','..##..##....','.########...','.#.####.#...','....##......'],
};
const ICACHE={};
function icon(k,col){const key=k+(col||'');if(ICACHE[key])return ICACHE[key];
 const m=ICONS[k]||MASK[k];if(!m)return '';const G=gridNew(12,12),pal=ICP[k];const oy=Math.floor((12-m.length)/2);
 m.forEach((r,y)=>[...r].forEach((ch,x)=>{if(ch!=='.')gset(G,x,y+oy,pal?pal[ch]:(col||'#fff'))}));
 return ICACHE[key]=gCanvas(G,1).toDataURL()}
const IC=(k,col,cls='ic')=>`<img class="${cls}" src="${icon(k,col)}" alt="">`;

// ---------- Nhân vật chiến đấu 24x26 ----------
const BLADE='#e4ebf2',BLADE2='#9aa7b6',GOLD='#e0b14a',WOOD='#8a5a2c',PANTS='#2b2733',BOOT='#1b161d';
function charGrid(lk,pose='idle',fr=0,wty='kiem'){const G=gridNew(24,26),o=7,sk=lk.sk,hc=lk.hc,rc=lk.rc,rc2=lk.rc2,f=lk.g==='f';
 const R=(x,y,w,h,c)=>grect(G,o+x,y+2,w,h,c),P=(x,y,c)=>gset(G,o+x,y+2,c);
 const by=pose==='hit'?1:0,lean=pose==='atk'?1:0;
 // tóc sau
 if(['long','pony','veil'].includes(lk.hs)){R(lk.hs==='pony'?0:1,3+by,2,lk.hs==='pony'?6:8,lk.hs==='veil'?shade(rc2,.25):hc)}
 // tay sau
 R(1+lean,8+by,2,5,shade(rc,-.25));P(1+lean,13+by,sk);
 // chân
 const st=fr%2?1:0;R(3-st,18,2,3,PANTS);R(6+st,18,2,3,PANTS);R(3-st,21,2,1,BOOT);R(6+st,21,2,1,BOOT);
 // vạt áo
 R(2+lean,13+by,7,f?6:5,rc);R(1+lean,16+by,9,f?3:2,rc);R(2+lean,(f?18:17)+by,7,1,shade(rc,-.3));R(5+lean,13+by,1,f?6:5,shade(rc,-.15));
 // thân
 R(2+lean,7+by,7,6,rc);R(2+lean,12+by,7,1,rc2);P(5+lean,7+by,sk);P(5+lean,8+by,shade(rc2,.1));P(4+lean,7+by,shade(rc2,.1));R(7+lean,7+by,2,5,shade(rc,.12));
 // đầu
 const hx=3+lean,hy=2+by;R(hx,hy,5,5,sk);P(hx+3,hy+2,OUT);P(hx+1,hy+2,OUT);if(f)P(hx+4,hy+3,'#e88a8a');
 // tóc trước
 const hs=lk.hs;
 if(hs==='straw'){R(hx-2,hy,9,1,'#c9a14a');R(hx,hy-2,5,2,'#b38a36');R(hx-2,hy,1,1,'#8a6a26')}
 else if(hs==='bald'){P(hx+1,hy,shade(sk,-.12));P(hx+3,hy,shade(sk,-.12))}
 else{R(hx,hy-1,5,2,hc);P(hx,hy+1,hc);if(hs!=='short')P(hx,hy+2,hc);
  if(hs==='bun'){R(hx+1,hy-3,3,2,hc);P(hx+2,hy-3,rc2)}
  if(hs==='buns'){R(hx-1,hy-2,2,2,hc);R(hx+4,hy-2,2,2,hc)}
  if(hs==='band'){R(hx,hy,5,1,rc2);R(hx-2,hy+1,2,1,rc2);P(hx-3,hy+2,rc2)}
  if(hs==='veil'){R(hx-1,hy-1,7,1,shade(rc2,.2))}
  if(hs==='pony'){P(hx+2,hy-2,rc2)}}
 // tay trước + vũ khí
 if(pose==='atk'){R(8+lean,8+by,4,2,shade(rc,.12));P(12+lean,8+by,sk);P(12+lean,9+by,sk);drawWeapon(G,o+13+lean,11+by,wty,1)}
 else{R(8+lean,8+by,2,5,shade(rc,.12));P(9+lean,13+by,sk);drawWeapon(G,o+9+lean,15+by,wty,0)}
 if(lk.boss){R(hx-1,hy-1,7,1,GOLD);P(hx+2,hy-2,'#c8432f')}
 gOutline(G);return G}
function drawWeapon(G,x,y,ty,atk){const S2=(a,b,w,h,c)=>grect(G,a,b,w,h,c);
 if(ty==='kiem'){if(atk){S2(x,y-1,1,3,GOLD);S2(x+1,y,9,1,BLADE);gset(G,x+1,y+1,BLADE2)}else{S2(x-1,y-1,3,1,GOLD);S2(x,y-10,1,9,BLADE);S2(x,y+1,1,2,WOOD)}}
 else if(ty==='dao'){if(atk){S2(x,y-1,1,3,GOLD);S2(x+1,y-1,7,2,BLADE);gset(G,x+8,y-2,BLADE);S2(x+1,y+1,6,1,BLADE2)}else{S2(x-1,y-1,3,1,GOLD);S2(x,y-9,2,8,BLADE);gset(G,x+1,y-10,BLADE);S2(x,y+1,1,2,WOOD)}}
 else if(ty==='con'){if(atk)S2(x-9,y,19,1,WOOD);else S2(x,y-13,1,22,WOOD)}
 else if(ty==='quyen'){S2(x-1,y-1,2,2,'#7a4a34')}
 else if(ty==='am'){gset(G,x+1,y,BLADE);gset(G,x+1,y-2,BLADE);if(atk){gset(G,x+3,y-1,BLADE);gset(G,x+5,y+1,BLADE)}}
 else if(ty==='y'){S2(x,y-3,3,3,'#efe3c4');gset(G,x,y,WOOD)}}
const SPR={};
function sprite(lk,pose,fr,wty,s,flip){const key=[lk.g,lk.sk,lk.hc,lk.hs,lk.rc,lk.rc2,lk.boss,pose,fr%2,wty,s,flip].join();
 return SPR[key]||(SPR[key]=gCanvas(charGrid(lk,pose,fr,wty),s,flip))}
const PORT={};
function portrait(lk,wty){const key=JSON.stringify(lk)+wty;if(PORT[key])return PORT[key];
 const G=charGrid(lk,'idle',0,wty),C=gridNew(14,14);for(let y=0;y<14;y++)for(let x=0;x<14;x++)gset(C,x,y,G.p[(y+1)*G.w+x+5]);
 return PORT[key]=gCanvas(C,4).toDataURL()}
const portImg=(d,cls='pt')=>`<img class="${cls}" src="${portrait(d.lk,wtyOf(d))}" alt="">`;
function wtyOf(d){const w=d.fw||item(d.w);if(w)return w.ty;const c=ART[d.eq.c];return c?c.ty:'quyen'}

// ---------- Nhân vật tí hon (cảnh võ quán) ----------
function drawMini(x,X,Y,lk,fr,dir,act){const R=(a,b,w,h,c)=>{x.fillStyle=c;x.fillRect(X+a,Y+b,w,h)};
 R(-3,9,7,2,'rgba(0,0,0,.22)');
 const st=fr%2;R(-1,7,1,2+(st?0:-1),PANTS);R(1,7,1,2+(st?-1:0),PANTS);
 R(-2,3,5,4,lk.rc);R(-2,5,5,1,lk.rc2);
 const ar=act&&fr%2?-1:0;R(dir>0?3:-3,3+ar,1,3,shade(lk.rc,-.2));
 R(-1,0,3,3,lk.sk);
 if(lk.hs==='straw'){R(-3,0,7,1,'#c9a14a');R(-1,-1,3,1,'#b38a36')}else if(lk.hs!=='bald'){R(-1,-1,3,1,lk.hc);R(dir>0?-1:1,0,1,2,lk.hc);if(['long','pony','veil'].includes(lk.hs))R(dir>0?-2:2,0,1,4,lk.hc);if(lk.hs==='bun')R(0,-2,1,1,lk.hc)}
 R(dir>0?1:-1,1,1,1,OUT)}
