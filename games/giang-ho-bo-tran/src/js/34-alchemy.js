/* ---- ĐAN DƯỢC & LÒ LUYỆN ĐAN ----
   Dược liệu rơi từ ải; lò luyện một mẻ một lúc, mất thời gian thực và có tỉ lệ thành công. */
const HERB={lc:{n:'Huyết Linh Chi',c:'#c86a3a'},ns:{n:'Sâm Trường Bạch',c:'#e8c070'},tl:{n:'Thiên Sơn Tuyết Liên',c:'#c8e8ff'}};
const PILL={
 tieuhoan:{n:'Tiểu Hoàn Đan',r:{ns:2},min:10,ok:90,d:'Một hiệp khách: +3% nội công vĩnh viễn (tối đa 5 viên mỗi người).'},
 daihoan:{n:'Đại Hoàn Đan',r:{ns:3,lc:2,tl:1},min:60,ok:65,d:'Một hiệp khách: +8% nội công và +4% sinh lực vĩnh viễn (tối đa 3 viên mỗi người).'},
 hotam:{n:'Cửu Hoa Ngọc Lộ Hoàn',r:{lc:2},min:15,ok:85,d:'Dùng trong trận: hồi 30% sinh lực cả đội. Tối đa 2 viên mỗi trận.'},
 phachuong:{n:'Thông Tê Địa Long Hoàn',r:{tl:2,ns:1},min:30,ok:75,d:'Uống trước khi xung quan: tỉ lệ thành công +20%.'},
 thanhtam:{n:'Thiên Vương Bảo Mệnh Đan',r:{lc:1,tl:1},min:20,ok:80,d:'Giảm 25% nguy cơ tẩu hỏa ở lần xung quan kế tiếp; nếu đang tẩu hỏa nhập ma thì giải ngay.'}};
const PMAX={tieuhoan:5,daihoan:3};
/* Rơi dược liệu: mỗi trận thắng 1–2 cây, ải trùm thêm 2; chương sau ra Tuyết Liên nhiều hơn */
function herbDrop(si){const ch=Math.floor(si/6),n=1+(Math.random()<.4?1:0)+(si%6===5?2:0),out={};
 for(let i=0;i<n;i++){const r=Math.random(),k=r<.45-ch*.04?'lc':r<.8-ch*.02?'ns':'tl';out[k]=(out[k]||0)+1;S.herb[k]=(S.herb[k]||0)+1}return out}
const canBrew=p=>!S.lo&&Object.entries(PILL[p].r).every(([k,v])=>(S.herb[k]||0)>=v);
function brew(p){if(!canBrew(p))return false;for(const [k,v] of Object.entries(PILL[p].r))S.herb[k]-=v;S.lo={p,end:Date.now()+PILL[p].min*6e4};return true}
const loLeft=()=>S.lo?Math.max(0,S.lo.end-Date.now()):0;
/* Mở lò khi xong: trả về {p,ok} */
function collect(){if(!S.lo||loLeft()>0)return null;const p=S.lo.p,ok=Math.random()*100<PILL[p].ok;S.lo=null;if(ok)S.pill[p]=(S.pill[p]||0)+1;return{p,ok}}
/* Dùng đan cho một hiệp khách (tiểu/đại hoàn) hoặc chung (phá chướng/thanh tâm) */
function takePill(p,id){if(!(S.pill[p]>0))return false;
 if(PMAX[p]){const o=S.owned[id];if(!o)return false;o.pl=o.pl||{};if((o.pl[p]||0)>=PMAX[p])return false;o.pl[p]=(o.pl[p]||0)+1}
 else if(p==='phachuong'){if(S.pillB)return false;S.pillB=20}
 else if(p==='thanhtam'){if(S.thn>Date.now())S.thn=0;else{if(S.pillG)return false;S.pillG=25}}
 else return false;
 S.pill[p]--;return true}
const pillStat=o=>{const t=(o.pl&&o.pl.tieuhoan)||0,d=(o.pl&&o.pl.daihoan)||0;return{ncP:3*t+8*d,slP:4*d}};
/* Cửu Hoa Ngọc Lộ Hoàn (hotam) trong trận */
function useHotam(b){if(!(S.pill.hotam>0)||(b.pills||0)>=2||b.over)return false;S.pill.hotam--;b.pills=(b.pills||0)+1;
 b.units.filter(u=>u.side==='a'&&!u.dead).forEach(u=>{const h=Math.min(u.mhp-u.hp,Math.round(u.mhp*.3));u.hp+=h;if(h){HOOK.float(u,'+'+h,'#7dff9a');HOOK.burst(u,'#7dff9a',6)}});
 blog(b,'Đội bạn uống Cửu Hoa Ngọc Lộ Hoàn, hồi 30% sinh lực.','a');return true}
