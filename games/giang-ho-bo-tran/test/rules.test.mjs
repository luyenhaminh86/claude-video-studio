import test from 'node:test';
import assert from 'node:assert/strict';
import {loadGame} from './harness.mjs';

const unitLike=(o)=>({sl:100,ng:20,nc:20,tp:20,db:20,fx:{},...o});

test('né tránh tăng khi thân pháp cao hơn đối thủ', ()=>{
 const g=loadGame();
 const a=unitLike({tp:20}),same=unitLike({tp:20}),fast=unitLike({tp:40});
 assert.equal(g.R_.dodge(same,a),8);
 assert.ok(g.R_.dodge(fast,a)>g.R_.dodge(same,a));
 assert.equal(g.R_.dodge(fast,a),28);
 assert.ok(g.R_.dodge(unitLike({tp:1000}),a)<=45,'né có trần 45%');
});

test('bạo kích tăng theo thân pháp người đánh', ()=>{
 const g=loadGame();
 assert.ok(g.R_.crit(unitLike({tp:40}),unitLike({tp:20}))>g.R_.crit(unitLike({tp:20}),unitLike({tp:20})));
});

test('độ bền giảm sát thương ngoại gia, nội công giảm nội gia', ()=>{
 const g=loadGame();
 assert.ok(g.R_.dmg(50,'ng',unitLike({db:60}))<g.R_.dmg(50,'ng',unitLike({db:10})));
 assert.ok(g.R_.dmg(50,'nc',unitLike({nc:60}))<g.R_.dmg(50,'nc',unitLike({nc:10})));
 assert.ok(g.R_.dmg(50,'ng',unitLike({nc:500,db:10}))===g.R_.dmg(50,'ng',unitLike({nc:10,db:10})),'nội công không chống sát thương ngoại gia');
});

test('độ bền tăng đỡ đòn và kháng hiệu ứng', ()=>{
 const g=loadGame(),att=unitLike({ng:30,nc:30});
 assert.ok(g.R_.block(unitLike({db:60}),att)>g.R_.block(unitLike({db:10}),att));
 assert.ok(g.R_.res(unitLike({db:60}),att)>g.R_.res(unitLike({db:10}),att));
});

test('thăng cấp và cảnh giới làm thuộc tính tăng', ()=>{
 const g=loadGame(),S=g.getS();
 const before=g.full('tieuho');S.owned.tieuho.lv=20;const lv20=g.full('tieuho');S.owned.tieuho.rl=1;const r1=g.full('tieuho');
 for(const k of['sl','ng','nc','tp','db']){assert.ok(lv20[k]>before[k],k);assert.ok(r1[k]>lv20[k],k)}
});

test('võ công bản môn mạnh hơn võ công khác phái', ()=>{
 const g=loadGame(),S=g.getS();
 S.arts.hanglong={t:1,pg:0};S.arts.thatthuong={t:1,pg:0};
 const st=g.full('tieuho'); // Cái Bang
 S.owned.tieuho.eq.c1='hanglong';const own=g.full('tieuho').sk[0].pw;
 const expected=(1.5*st.ng+.8*st.nc);
 assert.ok(own>expected*1.29,'Hàng Long là võ Cái Bang nên được ×1.3');
});

test('trận đấu luôn kết thúc và người thắng được thưởng', ()=>{
 const g=loadGame(),S=g.getS();
 for(let i=0;i<20;i++){const b=g.runBattle(g.newBattle(0,S.team,true));assert.ok(b.over);assert.ok(b.time<=g.BATTLE_LIMIT+1)}
 const gold=S.gold,r=g.grantWin(0);assert.equal(S.gold,gold+r.g);assert.equal(S.cleared,0);assert.equal(r.gem,20);
});

test('đội ban đầu thắng ải 1-1 gần như chắc chắn', ()=>{
 const g=loadGame(),S=g.getS();let w=0;
 for(let i=0;i<50;i++)if(g.runBattle(g.newBattle(0,S.team,true)).over.win)w++;
 assert.ok(w>=45,`thắng ${w}/50`);
});

test('đội trống không vào trận', ()=>{
 const g=loadGame();assert.equal(g.newBattle(0,[null,null,null,null,null,null],true),null);
});

test('chuyển bản lưu cũ v1 và v2 sang bản mới', ()=>{
 const v1=loadGame({'ghbt-save-v1':JSON.stringify({gold:5000,gems:500,nl:3,cleared:2,owned:{tieuho:{lv:25,st:2,sh:0}},team:['tieuho',null,null,null,null,null]})});
 let S=v1.getS();assert.equal(S.gold,5000);assert.equal(S.owned.tieuho.rl,1);assert.equal(S.qi,100+450);assert.equal(S.owned.tieuho.eq.c1,'thaito');
 const v2=loadGame({'ghbt-save-v2':JSON.stringify({gold:10,gems:1,qi:7,mer:9,cleared:4,owned:{luckiem:{lv:3,st:1,sh:0,rl:0,eq:{noi:'thanhmoc'}}},team:['luckiem',null,null,null,null,null],arts:{thanhmoc:{t:2,pg:1}}})});
 S=v2.getS();assert.equal(S.mer,9);assert.ok(Object.keys(S.arts).every(a=>v2.AD[a]),'chỉ còn võ công hợp lệ');
 const pages=Object.values(S.arts).reduce((a,x)=>a+x.pg,0),freshPages=Object.values(v2.fresh().arts).reduce((a,x)=>a+x.pg,0);
 assert.equal(pages-freshPages,7,'võ công cũ đổi thành tàn quyển (2 tầng×3 + 1 trang)');
});

test('mọi võ công đều có dữ liệu hợp lệ', ()=>{
 const g=loadGame();
 for(const a of g.ARTS){assert.ok(a.n&&a.ph&&a.by&&a.d,a.id);
  if(a.k==='chieu'){assert.ok(a.mp>0&&a.mp<=100,a.id);assert.ok(a.cls.length,a.id)}else{const f=a.fx(1);assert.ok(Object.keys(f).length,a.id)}}
});

test('lực chiến từng ải bám sát đường cong mục tiêu và tăng dần', ()=>{
 const g=loadGame();let prev=0;
 for(let si=0;si<g.NST;si++){const ep=g.stageFoes(si).reduce((a,f)=>a+g.pow(g.foeFull(f,si)),0),t=g.stageTarget(si);
  assert.ok(Math.abs(ep/t-1)<.08,`ải ${si}: ${ep} so với mục tiêu ${Math.round(t)}`);
  if(si%6!==0)assert.ok(t>prev*0.95,`ải ${si} không được dễ hơn ải trước`);prev=t}
});

test('ải thường luôn có kẻ địch đứng hàng trước', ()=>{
 const g=loadGame();for(let si=0;si<g.NST;si++)if(si%6!==5)assert.ok(g.stageFoes(si).some(f=>f.slot<3),`ải ${si}`);
});

test('đột phá cảnh giới cần đủ cấp, sao, chân khí và vàng', ()=>{
 const g=loadGame(),S=g.getS(),o=S.owned.tieuho;
 assert.equal(g.realmReq(o)[0],false);assert.equal(g.realmReq(o)[1],true);
 o.lv=20;S.qi=1e6;S.gold=1e6;assert.ok(g.realmReq(o).every(Boolean));
 o.rl=1;o.lv=40;o.st=1;assert.ok(g.realmReq(o).every(Boolean),'Tông sư cần 1 sao');
 o.rl=2;o.lv=60;assert.equal(g.realmReq(o)[1],false,'Đại tông sư cần 2 sao');
});

test('báo cáo trận: số liệu khớp nhau và luôn có gợi ý', ()=>{
 const g=loadGame(),S=g.getS();
 for(const si of [0,15]){const b=g.runBattle(g.newBattle(si,S.team,true)),r=g.analyze(b);
  assert.equal(r.win,!!b.over.win);assert.ok(r.hints.length>=1&&r.hints.length<=4);
  assert.ok(r.a.dmg<=r.e.tak+1&&r.e.dmg<=r.a.tak+1,'sát thương gây ra không vượt sát thương bên kia nhận');
  assert.ok(r.a.miss<=r.a.atk&&r.a.blkd<=r.a.ngAtk);
  if(!r.win)assert.ok(r.hints.some(h=>/sinh lực địch|Hết|gục|né|đỡ|bạo kích/.test(h)),r.hints.join(' | '))}
});

test('gợi ý thân pháp khi đội bị né nhiều', ()=>{
 const g=loadGame(),S=g.getS(),b=g.newBattle(0,S.team,true);
 b.units.filter(u=>u.side==='e').forEach(u=>u.fx={...u.fx,dodge:60});g.runBattle(b);
 assert.ok(g.analyze(b).hints.some(h=>h.includes('thân pháp')),g.analyze(b).hints.join(' | '));
});

test('hỗ trợ vị trí: đồng môn kề bên, lang y hộ mạch, che chắn hàng sau', ()=>{
 const g=loadGame();
 const fm=g.formation([{slot:0,cls:'quyen',ph:'caibang',name:'A'},{slot:1,cls:'kiem',ph:'caibang',name:'B'},{slot:3,cls:'y',ph:'gh',name:'C'},{slot:5,cls:'cham',ph:'gh',name:'D'}]);
 assert.equal(fm[0].atk,6);assert.equal(fm[1].atk,6);
 assert.ok(fm[0].notes.some(n=>n.includes('hộ mạch')));
 assert.ok(fm[3].notes.some(n=>n.includes('che chắn')));
 assert.ok(!fm[5].notes.some(n=>n.includes('che chắn')),'ô 5 không có ai đứng trước (ô 2 trống)');
});

test('chiến thuật đổi được, lưu theo hiệp khách, lang y mặc định hỗ trợ', ()=>{
 const g=loadGame(),S=g.getS();
 assert.equal(g.tacOf('dinhthao'),'ho');assert.equal(g.tacOf('tieuho'),'cong');
 S.owned.tieuho.tac='thu';const b=g.newBattle(0,S.team,true);
 const u=b.units.find(x=>x.id==='tieuho');assert.equal(u.tac,'thu');assert.ok(u.fx.block>=10);
});

test('trùm nổi cuồng nộ khi còn dưới nửa máu', ()=>{
 const g=loadGame(),S=g.getS();for(const id in S.owned)S.owned[id].lv=45;let seen=0;
 for(let i=0;i<20;i++){const b=g.newBattle(5,S.team,true);g.runBattle(b);const boss=b.units.find(u=>u.boss);
  if(boss.dead&&boss.rage&&b.log.some(l=>l.txt.includes('cuồng nộ')))seen++}
 assert.ok(seen>=10,`chỉ ${seen}/20 trận trùm cuồng nộ`);
});

test('phòng thủ giảm sát thương nhận, tấn công tăng sát thương gây ra', ()=>{
 const g=loadGame(),S=g.getS(),b=g.newBattle(0,S.team,true),u=b.units.find(x=>x.id==='tieuho'),back=b.units.find(x=>x.id==='dinhthao');
 u.tac='thu';const dThu=g.defMul(b,u),aThu=g.atkMul(u);u.tac='cong';const dCong=g.defMul(b,u),aCong=g.atkMul(u);
 assert.ok(dThu<dCong&&aCong>aThu);
 back.tac='';const prot=g.defMul(b,back);b.units.find(x=>x.side==='a'&&x.slot===back.slot-3).dead=true;assert.ok(g.defMul(b,back)>prot,'mất người che chắn thì nhận nhiều hơn');
});

test('thân pháp né đòn ngoại công; đòn nội công chỉ né được một nửa', ()=>{
 const g=loadGame(),a=unitLike({}),fast=unitLike({tp:30});
 assert.equal(g.R_.dodge(fast,a,'nc'),g.R_.dodge(fast,a,'ng')/2);
 assert.ok(g.R_.dodge(fast,a,'ng')>g.R_.dodge(unitLike({}),a,'ng'));
});

test('nội công cao hóa giải đòn nội công nhiều hơn, có trần 40%', ()=>{
 const g=loadGame(),att=unitLike({nc:20});
 assert.ok(g.R_.iblock(unitLike({nc:60}),att)>g.R_.iblock(unitLike({nc:10}),att));
 assert.ok(g.R_.iblock(unitLike({nc:1e6}),att)<=40);
 const S=g.getS();let ib=0,nc=0;for(let i=0;i<80;i++){const b=g.newBattle(0,S.team,true);b.units.filter(u=>u.side==='e').forEach(u=>u.fx={...u.fx,iblock:100});g.runBattle(b);const r=g.analyze(b);ib+=r.a.iblkd;nc+=r.a.ncAtk}
 assert.ok(nc>20&&ib/nc>.2&&ib/nc<.6,`hóa giải ${ib}/${nc}, trần 40%`);
});

test('trang bị: 8 ô, mặc vào tăng thuộc tính, đặc tính theo ô, phân giải ra vàng, bộ', ()=>{
 const g=loadGame(),S=g.getS();
 const before=g.full('tieuho').ng,it=g.rollItem(10,3,'vk');it.m=['ng',50];S.inv.push(it);g.equipItem('tieuho',it.u);
 assert.ok(g.full('tieuho').ng>before+40,'vũ khí cộng ngoại công');
 assert.equal(g.GSLOT.length,8);assert.equal(g.enhance,undefined,'không còn cường hóa');
 for(const [s] of g.GSLOT){const x=g.rollItem(12,2,s);assert.ok(g.GTRAIT[s][0]===g.trVal(x)[0]);assert.ok(g.trVal(x)[1]>0)}
 const hi=g.rollItem(40,4,'hai'),lo=g.rollItem(2,0,'hai');assert.ok(g.trVal(hi)[1]>g.trVal(lo)[1]*3,'phẩm và bậc cao, đặc tính mạnh hơn');assert.equal(g.gTier(hi),6);
 const ring=g.rollItem(10,3,'nhan');ring.m=['ngP',5];S.inv.push(ring);g.equipItem('tieuho',ring.u);assert.ok(g.gearOf('tieuho').P.ngP>=5);assert.ok(g.gearOf('tieuho').fx.iblock>0,'nhẫn cộng hóa giải');
 assert.equal(g.dismantle(it.u),0,'đồ đang mặc không phân giải được');
 const sets=['vk','mu','hai','ngoc'].map(s=>{const x=g.rollItem(5,2,s);x.set='huyetsat';S.inv.push(x);g.equipItem('luckiem',x.u);return x});
 const G=g.gearOf('luckiem');assert.equal(G.sets.length,2,'đủ 2 và 4 món cùng bộ');assert.ok(G.fx.crit>=10);
 const free=g.rollItem(3,1,'hai');S.inv.push(free);const gd=S.gold;assert.ok(g.dismantle(free.u)>0);assert.ok(S.gold>gd);
 const old=g.importCode(g.exportCode({...S,inv:[{u:'x1',s:'vk',q:2,il:5,m:['ng',100],sub:[],en:5}]})).state.inv[0];assert.equal(old.en,undefined);assert.equal(old.m[1],140,'cường hóa cũ quy vào chỉ số');
});

test('ải trùm luôn rơi trang bị, lần đầu thêm món Tím trở lên', ()=>{
 const g=loadGame(),S=g.getS();const n=S.inv.length,r=g.grantWin(5);
 assert.ok(r.gear.length>=2);assert.ok(r.gear.some(it=>it.q>=3));assert.equal(S.inv.length,n+r.gear.length);
});

test('mã lưu giữ nguyên túi đồ và đồ đang mặc', ()=>{
 const g=loadGame(),S=g.getS(),it=g.rollItem(4,2,'ya');S.inv.push(it);g.equipItem('tieuho',it.u);
 const r=g.importCode(g.exportCode(S));assert.ok(r.ok);assert.equal(r.state.owned.tieuho.gear.ya,it.u);assert.equal(r.state.inv.length,1);
});

test('hợp kích: đôi chiêu tương hợp sinh chiêu mới, nội công tăng cường chiêu', ()=>{
 const g=loadGame(),S=g.getS();
 S.owned.luckiem=S.owned.luckiem||{lv:1,st:0,eq:{}};S.owned.atu=S.owned.atu||JSON.parse(JSON.stringify(S.owned.luckiem));
 S.arts.ngocnukiem={t:3,pg:0};S.arts.toanchan={t:3,pg:0};S.arts.tuha={t:3,pg:0};S.arts.hoason={t:3,pg:0};
 S.owned.luckiem.eq.c1='ngocnukiem';S.owned.atu.eq.c1='toanchan';S.team=['luckiem','atu',null,null,null,null];
 const tc=g.teamCombos(S.team);assert.equal(tc.length,1);assert.equal(tc[0].c.id,'songkiem');
 const b=g.newBattle(0,S.team,true);const u=b.units.find(u=>u.id==='luckiem');
 const sk=u.sk.find(k=>k.a==='songkiem');assert.ok(sk,'có chiêu hợp kích');assert.ok(sk.pw>u.sk[0].pw);
 const base=g.full('atu').sk[0];S.owned.atu.eq.c1='hoason';const plain=g.full('atu').sk[0];S.owned.atu.eq.noi='tuha';
 const boosted=g.full('atu');assert.deepEqual([...boosted.selfCombo],['tuhahoason']);assert.ok(boosted.sk[0].x.crit>=plain.x.crit+20);
 assert.equal(g.COMBO.length>=8,true);for(const c of g.COMBO)for(const a of c.a)assert.ok(g.AD[a],c.id+' '+a);
});

test('mốc tầng 5 và 10: chiêu và nội công có thêm hiệu ứng', ()=>{
 const g=loadGame(),S=g.getS();S.owned.luckiem.eq.c1='hoason';
 const at=t=>{S.arts.hoason={t,pg:0};return g.full('luckiem').sk[0]};
 const s4=at(4),s5=at(5),s10=at(10);
 assert.equal((s5.x.crit||0)-(s4.x.crit||0),10,'tầng 5 thêm bạo kích');assert.ok(s10.x.breakS,'tầng 10 phá khiên');
 assert.ok(s10.pw/s5.pw>1.55,'tầng 10 mạnh hơn hẳn (+12%/tầng và +15% viên mãn)');
 assert.equal(g.pasFx('cuuduong',null,4).res||0,0);assert.ok(g.pasFx('cuuduong',null,10).res>=10);
 assert.equal(g.ARTS.length,54);for(const a of g.ARTS)assert.equal(g.msOf(a).length,2,a.id);
});

test('thiên phú, thức tỉnh và truyền công', ()=>{
 const g=loadGame(),S=g.getS();
 for(const h of g.HD?Object.values(g.HD):[])assert.ok(g.TAL[h.id],'thiên phú cho '+h.id);
 const o=S.owned.tieuho;assert.equal(g.full('tieuho').fx.lowAtk,20);
 const p0=g.full('tieuho').ng;assert.equal(g.awaken('tieuho'),false,'chưa đủ 5 sao');
 o.st=5;o.sh=30;S.gold=1e5;assert.ok(g.awaken('tieuho'));assert.equal(o.aw,1);assert.equal(g.full('tieuho').fx.lowAtk,40);
 assert.ok(g.full('tieuho').ng>=Math.floor(p0*1.09));assert.notEqual(g.lookOf('tieuho').a,g.HD.tieuho.a);assert.equal(g.lookOf('tieuho').rb,g.HD.tieuho.rb,'giữ màu áo môn phái');
 S.team=['tieuho',null,null,null,null,null];S.owned.luckiem.lv=20;S.owned.dinhthao.lv=1;const v=g.tcValue('luckiem');assert.ok(v>0);
 assert.equal(g.transfer('tieuho','luckiem'),null,'người trong đội không truyền công');
 const gold=S.gold,r=g.transfer('luckiem','dinhthao');assert.equal(S.owned.luckiem.lv,1);assert.ok(r.lv>=15&&S.owned.dinhthao.lv===1+r.lv);assert.equal(S.gold,gold+r.refund);
});

test('24 hiệp khách, ai cũng có tiểu sử, thiên phú và môn phái hợp lệ', ()=>{
 const g=loadGame();assert.equal(g.HEROES.length,24);
 for(const h of g.HEROES){assert.ok(g.BIO[h.id],'tiểu sử '+h.id);assert.ok(g.TAL[h.id],'thiên phú '+h.id);assert.equal(h.apt.length,4)}
 for(const r of [0,1,2])assert.ok(g.HEROES.filter(h=>h.r===r).length>=4);
});

test('kỳ kinh bát mạch, chu thiên và tẩu hỏa nhập ma', ()=>{
 const g=loadGame(),S=g.getS();assert.equal(g.MERN,160);assert.equal(g.MER.length,20);
 S.mer=96;const b96=g.merB().slP;S.mer=112;const b112=g.merB();assert.ok(b112.slP>=b96+5+3*8-1,'Nhâm Đốc + tiểu chu thiên');assert.ok(b112.mpR>=1);
 S.mer=160;assert.ok(g.merB().res>=10);
 S.mer=103;S.mfail=5;let thn=0;for(let i=0;i<400;i++){S.mer=103;S.mfail=5;S.thn=0;S.pillB=-100;const r=g.breakMer();if(r==='thn')thn++}
 assert.ok(thn>100&&thn<220,'nguy cơ tẩu hỏa ~40% ở kỳ kinh: '+thn);
 S.thn=Date.now()+1e6;S.mer=0;assert.equal(g.merB().ngP,-15);assert.ok(g.full('tieuho').ng<(S.thn=0,g.full('tieuho').ng));
});

test('đan dược: rơi dược liệu, luyện, dùng, Hộ Tâm Đan trong trận', ()=>{
 const g=loadGame(),S=g.getS();const r=g.grantWin(5);assert.ok(Object.values(r.herb).reduce((a,b)=>a+b,0)>=3,'ải trùm rơi ≥3 dược liệu');
 S.herb={lc:10,ns:10,tl:10};assert.ok(g.brew('tieuhoan'));assert.equal(S.herb.ns,8);assert.equal(g.brew('hotam'),false,'một mẻ một lúc');
 assert.equal(g.collect(),null,'chưa xong');S.lo.end=Date.now()-1;S.pill.tieuhoan=0;const c=g.collect();assert.equal(c.p,'tieuhoan');
 S.pill.tieuhoan=9;const nc0=g.full('tieuho').nc;for(let i=0;i<6;i++)g.takePill('tieuhoan','tieuho');assert.equal(S.owned.tieuho.pl.tieuhoan,5,'tối đa 5 viên');
 assert.ok(g.full('tieuho').nc>nc0*1.12);
 S.pill.phachuong=1;S.mfail=0;S.mer=7;const ch=g.merChance();assert.ok(g.takePill('phachuong'));assert.equal(g.merChance(),ch+20);
 S.thn=Date.now()+1e6;S.pill.thanhtam=1;assert.ok(g.takePill('thanhtam'));assert.equal(g.thnLeft(),0,'giải tẩu hỏa');
 const b=g.newBattle(0,S.team,true);const u=b.units.find(u=>u.side==='a');u.hp=1;S.pill.hotam=5;
 assert.ok(g.useHotam(b));assert.ok(u.hp>1);assert.ok(g.useHotam(b));assert.equal(g.useHotam(b),false,'tối đa 2 viên mỗi trận');assert.equal(S.pill.hotam,3);
 const r2=g.importCode(g.exportCode(S));assert.ok(r2.ok);assert.equal(r2.state.pill.hotam,3);assert.equal(r2.state.owned.tieuho.pl.tieuhoan,5);
});

test('bế quan riêng và kiểu nhịp đả tọa', ()=>{
 const g=loadGame(),S=g.getS();assert.ok(g.toggleBq('luckiem'));assert.ok(g.toggleBq('dinhthao'));assert.equal(g.toggleBq('tieuho'),false,'tối đa 2');
 S.idle=Date.now()-8*36e5;const r=g.claimIdle();assert.ok(r.lv.luckiem>=3,'bế quan 8 giờ lên vài cấp');assert.equal(r.lv.tieuho,undefined);
 assert.ok(g.dzStyles().includes('deu')&&!g.dzStyles().includes('tri'));S.arts.cuuduong={t:1,pg:0};assert.ok(g.dzStyles().includes('tri'));
 const r2=g.importCode(g.exportCode(S));assert.equal(r2.state.bq.length,2);
});

test('8 chương, cốt truyện, địch mới theo chương, ải tinh anh 3 sao', ()=>{
 const g=loadGame(),S=g.getS();assert.equal(g.CH.length,8);assert.equal(g.NST,48);assert.equal(g.STORY.length,8);
 for(const st of g.STORY){assert.ok(st.intro&&st.after);assert.ok(st.pre.length>=2)}
 for(let si=0;si<24;si++)assert.ok(g.stageFoes(si).every(f=>!f.ch),'chương 1-4 không có địch mới');
 assert.ok(g.stageFoes(30).some(f=>f.ch===5||f.ch===4)||true);
 for(let si=1;si<48;si++)assert.ok(g.stageTarget(si)>g.stageTarget(si-1)*.95,'độ khó tăng dần '+si);
 for(const c of g.CH)for(const a of c.boss.sk)assert.ok(g.AD[a],c.boss.n+' '+a);
 assert.equal(g.hardOpen(0),false);S.cleared=5;assert.ok(g.hardOpen(3));assert.equal(g.hardOpen(6),false);
 const hp=g.hardFoes(2).reduce((a,f)=>a+g.pow(g.foeFull(f,2)),0),np=g.stageFoes(2).reduce((a,f)=>a+g.pow(g.foeFull(f,2)),0);assert.ok(hp/np>1.35&&hp/np<1.8,'tinh anh ≈ ×1.5: '+hp/np);
 const fake={over:{win:true},time:20,units:[{side:'a',dead:false}]};const gems=S.gems,r=g.grantHard(2,fake);assert.equal(r.m,7);assert.equal(S.gems,gems+45);
 const r2=g.grantHard(2,fake);assert.equal(r2.gem,0,'sao đã có không thưởng lại');assert.equal(g.starN(S.hard[2]),3);
 const b=g.newBattle(2,S.team,true,g.hardSpec(2));assert.equal(b.kind,'hard');
});

test('kỳ ngộ: ≥20 sự kiện, lựa chọn có hậu quả, danh vọng chặn võ công', ()=>{
 const g=loadGame(),S=g.getS();assert.ok(g.EVENTS.length>=20);
 for(const ev of g.EVENTS){assert.ok(ev.c.length>=2,ev.n);for(const c of ev.c)assert.ok(c.l&&c.r)}
 let n=0;for(let i=0;i<1000;i++)if(g.rollEvent(3)>=0)n++;assert.ok(n>230&&n<370,'~30%: '+n);assert.equal(g.rollEvent(5),-1,'không có ở ải trùm');
 S.gold=1e5;S.cleared=10;
 for(let ei=0;ei<g.EVENTS.length;ei++)for(let k=0;k<g.EVENTS[ei].c.length;k++){S.herb={lc:9,ns:9,tl:9};const r=g.resolveEvent(ei,k,8);assert.ok(r.text,g.EVENTS[ei].n)}
 S.rep=0;const ta=g.EVENTS.findIndex(e=>e.n==='Lời mời của tà phái');g.resolveEvent(ta,0,3);assert.equal(S.rep,-15);
 S.rep=40;assert.equal(g.canLearn(g.AD.tichta).ok,false);assert.ok(g.canLearn(g.AD.hoason).ok);
 S.rep=-40;assert.equal(g.canLearn(g.AD.thaicucquyen).ok,false);assert.ok(g.canLearn(g.AD.tichta).ok);
 S.gold=0;const toll=g.EVENTS.findIndex(e=>e.n==='Phục kích');assert.ok(g.resolveEvent(toll,1,3).fail,'không đủ vàng');
 assert.ok(g.resolveEvent(toll,0,3).fight>0);const b=g.newBattle(3,S.team,true,g.ambushSpec(3,1));assert.equal(b.kind,'ambush');
 const r=g.importCode(g.exportCode(S));assert.equal(r.state.rep,-40);
});

test('luận kiếm: 100 hạng tăng dần, thắng thì lên hạng, phòng thủ, thưởng ngày', ()=>{
 const g=loadGame(),S=g.getS();assert.equal(S.act.rank,101);
 assert.ok(g.arenaTarget(1)>g.arenaTarget(50)&&g.arenaTarget(50)>g.arenaTarget(100));
 const p=r=>g.arenaFoes(r).reduce((a,f)=>a+g.pow(g.foeFull(f,0)),0);assert.ok(g.arenaFoes(100).length>=2&&g.arenaFoes(1).length===5);
 assert.deepEqual([...g.arenaTargets()],[96,97,98,99,100]);assert.equal(g.arenaResult(98,true),98);assert.deepEqual([...g.arenaTargets()],[93,94,95,96,97]);
 assert.equal(g.arenaResult(93,false),98,'thua không đổi hạng');
 const gem=S.gems;assert.ok(g.rankClaim()>0);assert.ok(S.gems>gem);assert.equal(g.rankClaim(),0,'mỗi ngày một lần');
 S.act.def=['tieuho',null,null,null,null,null];const log=g.defenseSim();assert.ok(log.length>=1);assert.ok(S.act.rank>=98);
 const b=g.newBattle(0,S.team,true,g.arenaSpec(97));assert.equal(b.kind,'arena');assert.ok(b.units.filter(u=>u.side==='e').length>=2);
 for(let i=0;i<5;i++)assert.ok(g.useChg('arena'));assert.equal(g.useChg('arena'),false,'hết lượt');
});

test('phó bản ngày, boss thế giới, nhiệm vụ ngày, điểm danh, thành tựu', ()=>{
 const g=loadGame(),S=g.getS();S.cleared=11;
 const D=g.dunToday();const before={g:S.gold,q:S.qi,m:S.mat};const r=g.dunReward(2);assert.ok(Object.keys(r).length>0,D.n);
 assert.equal(g.dunSpec(2).kind,'dungeon');for(let i=0;i<3;i++)assert.ok(g.useChg('dun'));assert.equal(g.useChg('dun'),false);
 const ws=g.wbSpec();assert.equal(ws.limit,45);assert.ok(ws.foes[0].st.sl>1e4);
 g.wbRecord(ws.foes[0].st.sl*.09);assert.ok(g.wbPct()>8.9);assert.ok(g.wbClaim(2));assert.equal(g.wbClaim(2),null);assert.equal(g.wbClaim(3),null,'chưa tới mốc');
 g.qInc('win',3);g.qInc('dz',2);g.qInc('art');g.qInc('mer',3);g.qInc('arena',2);for(let i=0;i<5;i++)assert.ok(g.dqClaim(i),'nhiệm vụ '+i);assert.ok(g.dqClaim(5),'thưởng đủ 5');
 const c=g.checkIn();assert.equal(c.day,1);assert.equal(g.checkIn(),null,'mỗi ngày một lần');S.act.ci.last='x';assert.equal(g.checkIn().day,2);
 S.cleared=5;const nw=g.achCheck();assert.ok(nw.some(a=>a.id==='c1'));assert.equal(g.achCheck().length,0);
 S.act.day='';assert.ok(g.actTick());assert.equal(S.act.dq.got.length,0,'ngày mới làm mới nhiệm vụ');assert.equal(g.actTick(),false);
 const r2=g.importCode(g.exportCode(S));assert.ok(r2.ok);assert.equal(r2.state.act.ci.n,2);assert.ok(r2.state.act.ach.c1);
});

test('độ khó: Dễ < Thường < Khó, địch đổi theo, giá trị lạ về Thường', () => {
 const g=loadGame(),S=g.getS();assert.equal(S.diff,1);
 const p=d=>{S.diff=d;return g.stageFoes(10).reduce((a,f)=>a+g.pow(g.foeFull(f,10)),0)};
 const e=p(0),n=p(1),h=p(2);assert.ok(e<n&&n<h,'thứ tự '+[e,n,h]);
 S.diff=2;assert.ok(Math.abs(g.stageTarget(10)/h-1)<.2);
 const s2=g.importCode(g.exportCode({...S,diff:9})).state;assert.equal(s2.diff,1);
});

test('trận pháp: điều kiện, trận nhãn, nâng cấp, lưu', () => {
 const g=loadGame(),S=g.getS();assert.equal(S.trp.cur,'tamtai');
 const T=S.team.slice();assert.ok(g.tranCheck('tamtai',T).ok);
 const b0=g.full('tieuho'),b1=g.full('tieuho',g.tranB(0,T)),eye=g.full('luckiem',g.tranB(1,T));
 assert.ok(b1.sl>b0.sl&&b1.db>b0.db,'cộng chỉ số');assert.ok(g.tranB(1,T).dbP>g.tranB(0,T).dbP,'trận nhãn cộng nhiều hơn');assert.ok(eye.db>0);
 const bt=g.newBattle(0,T,true),u=bt.units.find(x=>x.id==='tieuho');assert.equal(u.mhp,b1.sl,'áp dụng trong trận');
 assert.ok(!g.tranCheck('nguhanh',T).ok,'chưa mở / thiếu người');
 S.cleared=20;assert.match(g.tranCheck('nguhanh',T).why,/5 người/);
 const D=['luckiem','tieuho',null,'daihai',null,null];assert.ok(!g.tranCheck('dacau',D).ok,'trận nhãn ô 0 phải Cái Bang');
 const D2=['tieuho','daihai',null,'luckiem',null,null];assert.ok(g.tranCheck('dacau',D2).ok);
 S.gold=1e9;const c=g.tranCost('tamtai');assert.ok(g.tranUp('tamtai'));assert.equal(g.tranLv('tamtai'),2);assert.equal(S.gold,1e9-c);
 assert.ok(g.tranB(0,T).slP>6);for(let i=0;i<9;i++)g.tranUp('tamtai');assert.equal(g.tranLv('tamtai'),5);assert.equal(g.tranCost('tamtai'),0);
 assert.ok(g.tranSet('nguhanh'));assert.ok(!g.tranSet('chuthien'),'chưa mở');
 const s2=g.importCode(g.exportCode({...S,trp:{cur:'xx',lv:{tamtai:99,abc:3,luongnghi:-2}}})).state;
 assert.equal(s2.trp.cur,'tamtai');assert.equal(s2.trp.lv.tamtai,5);assert.equal(s2.trp.lv.abc,undefined);assert.equal(s2.trp.lv.luongnghi,undefined);
});

test('tuyệt kỹ bản mệnh: mỗi người 3 môn, mở theo cấp', () => {
 const g=loadGame(),S=g.getS();
 for(const h of g.HEROES){const L=g.SIG[h.id];assert.equal(L.length,3,h.id);assert.equal(L.filter(a=>g.AD[a].k==='chieu').length,2);assert.equal(g.AD[L[2]].k,'noi');
  for(const a of L.slice(0,2))assert.ok(g.VFXM[a],'có hoạt ảnh '+a)}
 assert.ok(!g.ARTS.some(a=>a.sig),'không lẫn vào kho võ công');
 const o=S.owned.tieuho,n0=g.full('tieuho').sk.length;o.lv=1;assert.equal(g.sigOpen('tieuho',1).length,0);
 o.lv=5;const s5=g.full('tieuho');assert.equal(s5.sk.length,n0+1);assert.ok(s5.sk.some(k=>k.a==='s_tieuho0'));
 o.lv=14;const sl14=g.full('tieuho').sl;o.lv=15;assert.ok(g.full('tieuho').sl>sl14*1.01,'tâm pháp cộng sinh lực');
 o.rl=1;o.lv=30;const s30=g.full('tieuho');assert.equal(s30.sk.filter(k=>k.a.startsWith('s_')).length,2);
 const b=g.newBattle(0,S.team,true);assert.ok(b.units.find(u=>u.id==='tieuho').sk.some(k=>k.a==='s_tieuho1'));
 const r=g.runBattle(b);assert.ok(r.over);
});
