/* ---- BỐ CỤC MỘT MÀN HÌNH ----
   Bảng điều khiển có chiều cao cố định; nội dung dài được chia thành các trang ngang (CSS nhiều cột, mỗi cột rộng đúng một trang)
   và lật bằng nút ◀ ▶, không phải cuộn hay vuốt. Vẽ lại cùng một màn hình thì giữ nguyên trang đang xem. */
const pager=document.getElementById('pager');let PG={k:'',i:0,n:1},pgQ=0;
const pgMo=new MutationObserver(()=>pgSoon());
function pgSoon(){if(!pgQ)pgQ=requestAnimationFrame(()=>{pgQ=0;paginate()})}
function pgCount(){const p=panel;return Math.max(1,Math.ceil(p.scrollWidth/p.clientWidth-.05))}
function paginate(){pgMo.disconnect();const p=panel;
 if(p.style.display==='none'||!p.offsetParent){pager.hidden=true;pgMo.observe(p,{childList:true,subtree:true,characterData:true});return}
 const pad=parseFloat(getComputedStyle(p).paddingLeft);
 pager.hidden=true;const fitW=()=>{p.style.columnWidth=(p.clientWidth-2*pad)+'px';p.style.columnGap=2*pad+'px';p.style.setProperty('--ph',p.clientHeight-2*pad+'px')};
 fitW();let n=pgCount();if(n>1){pager.hidden=false;fitW();n=pgCount()}
 const h=p.querySelector('h2'),sg=p.querySelector('.seg .on'),k=tab+'|'+(h?h.firstChild&&h.firstChild.textContent:'')+'|'+(sg?sg.textContent:'');if(k!==PG.k){PG.k=k;PG.i=0}
 PG.n=n;PG.i=Math.max(0,Math.min(PG.i,n-1));
 const hl=p.querySelector('.tut-hl');if(hl){const x=hl.getBoundingClientRect().left-p.getBoundingClientRect().left+p.scrollLeft;PG.i=Math.min(n-1,Math.max(0,Math.floor(x/p.clientWidth)))}
 p.scrollLeft=PG.i*p.clientWidth;pagerUI();pgMo.observe(p,{childList:true,subtree:true,characterData:true})}
function pagerUI(){if(pager.hidden)return;pager.innerHTML=`<button data-pg="-1" aria-label="Trang trước" ${PG.i?'':'disabled'}>◀</button><span>Trang ${PG.i+1}/${PG.n}</span><button data-pg="1" aria-label="Trang sau" ${PG.i<PG.n-1?'':'disabled'}>▶</button>`}
function pgGo(i){PG.i=Math.max(0,Math.min(PG.n-1,i));panel.scrollTo({left:PG.i*panel.clientWidth,behavior:matchMedia('(prefers-reduced-motion:reduce)').matches?'auto':'smooth'});pagerUI()}
pager.addEventListener('click',e=>{const b=e.target.closest('button[data-pg]');if(b&&!b.disabled)pgGo(PG.i+ +b.dataset.pg)});
document.addEventListener('keydown',e=>{if(pager.hidden||/INPUT|TEXTAREA/.test((e.target||{}).tagName||''))return;if(e.key==='PageDown')pgGo(PG.i+1);if(e.key==='PageUp')pgGo(PG.i-1)});
panel.addEventListener('toggle',pgSoon,true);addEventListener('resize',pgSoon);
/* Bảng tự cuộn khi bàn phím/thao tác focus vào ô ở trang khác: đưa về đúng trang */
panel.addEventListener('scroll',()=>{const i=Math.round(panel.scrollLeft/panel.clientWidth);if(i!==PG.i&&Math.abs(panel.scrollLeft-i*panel.clientWidth)<2){PG.i=i;pagerUI()}});
pgMo.observe(panel,{childList:true,subtree:true,characterData:true});
/* Bảng chi tiết trượt lên từ đáy (chi tiết võ công…): nằm ngoài bảng điều khiển nên không làm thay đổi số trang */
function sheetSet(){const e=document.getElementById('sheet');e.innerHTML=SHEET;e.hidden=!SHEET}
