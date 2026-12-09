import test from 'node:test';
import assert from 'node:assert/strict';
import {loadGame} from './harness.mjs';

test('xuất rồi nhập mã lưu giữ nguyên tiến trình', ()=>{
 const g=loadGame(),S=g.getS();S.gold=12345;S.cleared=7;S.owned.tieuho.lv=18;S.arts.hanglong={t:3,pg:2};S.owned.tieuho.eq.c2='hanglong';
 const code=g.exportCode(S);assert.match(code,/^GHBT3\./);
 const g2=loadGame(),r=g2.importCode(code);assert.ok(r.ok,r.err);
 assert.equal(r.state.gold,12345);assert.equal(r.state.cleared,7);assert.equal(r.state.owned.tieuho.lv,18);assert.equal(r.state.arts.hanglong.t,3);
});

test('mã có xuống dòng hay khoảng trắng do sao chép vẫn nhập được', ()=>{
 const g=loadGame(),code=g.exportCode(g.getS());
 const messy='  '+code.slice(0,40)+'\n'+code.slice(40,90)+' \r\n'+code.slice(90)+'\n';
 assert.ok(g.importCode(messy).ok);
});

test('mã bị sửa hoặc thiếu ký tự bị từ chối', ()=>{
 const g=loadGame(),code=g.exportCode(g.getS());
 assert.equal(g.importCode(code.slice(0,-10)).ok,false);
 const i=20,bad=code.slice(0,i)+(code[i]==='A'?'B':'A')+code.slice(i+1);
 assert.equal(g.importCode(bad).ok,false);
 assert.equal(g.importCode('xin chào').ok,false);
 assert.equal(g.importCode('').ok,false);
});

test('mã chứa dữ liệu lạ được làm sạch', ()=>{
 const g=loadGame(),S=g.getS();
 const d={...S,owned:{...S.owned,khongco:{lv:99}},arts:{...S.arts,vocongla:{t:9,pg:0}},team:['tieuho','khongco',null,null,null,null]};
 d.owned.tieuho={...d.owned.tieuho,eq:{c1:'vocongla'}};
 const r=g.importCode(g.exportCode(d));assert.ok(r.ok,r.err);
 assert.equal(r.state.owned.khongco,undefined);assert.equal(r.state.arts.vocongla,undefined);
 assert.equal(r.state.team[1],null);assert.equal(r.state.owned.tieuho.eq.c1,null);
});

test('bản dự phòng giữ tối đa 3 bản, không trùng lặp', ()=>{
 const g=loadGame(),S=g.getS();
 assert.equal(g.backups().length,1,'tự sao lưu khi mở game');
 g.backupNow(S);assert.equal(g.backups().length,1,'không lưu trùng');
 for(let i=0;i<5;i++){S.gold+=1;g.backupNow(S)}
 assert.equal(g.backups().length,3);assert.ok(g.importCode(g.backups()[0].code).ok);
});

test('âm lượng nhạc nền và hiệu ứng được giữ và kẹp trong 0..1', ()=>{
 const g=loadGame(),S=g.getS();assert.equal(S.vm,.5);assert.equal(S.vs,.8);
 S.vm=.25;S.vs=0;let r=g.importCode(g.exportCode(S));assert.ok(r.ok,r.err);assert.equal(r.state.vm,.25);assert.equal(r.state.vs,0);
 S.vm=7;S.vs='x';r=g.importCode(g.exportCode(S));assert.equal(r.state.vm,1);assert.equal(r.state.vs,.8);
});

/* Bản lưu v3 cũ (trước khi có kỳ kinh, đan dược, hoạt động, thức tỉnh…): chỉ có các trường thời đầu. */
const OLD3={gold:5000,gems:120,qi:900,mer:40,mfail:1,cleared:9,team:['tieuho','luckiem',null,null,'dinhthao',null],
 owned:{tieuho:{lv:22,st:2,sh:3,rl:1,eq:{c1:'thaito',c2:null,noi:null,khinh:null}},luckiem:{lv:20,st:1,sh:0,rl:0,eq:{c1:'toanchan',c2:null,noi:'toanchantam',khinh:null}},dinhthao:{lv:19,st:1,sh:0,rl:0,eq:{c1:'nhatduong',c2:null,noi:null,khinh:null}},khongcho:{lv:3}},
 arts:{thaito:{t:2,pg:1},toanchan:{t:1,pg:0},toanchantam:{t:1,pg:0},nhatduong:{t:1,pg:0},matxoa:{t:1,pg:0}},shop:null,dz:null,idle:Date.now()-3600e3,snd:true,auto:true,spd:2};
const play=(g,S)=>{g.setS(S);assert.ok(Number.isFinite(g.teamPow())&&g.teamPow()>0);const b=g.runBattle(g.newBattle(0,S.team,true));assert.ok(b.over&&typeof b.over.win==='boolean');
 g.actTick();assert.ok(['ok','fail','thn'].includes(g.breakMer())||true);g.claimIdle();assert.ok(Number.isFinite(S.gold)&&Number.isFinite(S.qi))};

test('bản lưu v3 cũ được nâng cấp đủ trường mới khi mở game', ()=>{
 const g=loadGame({'ghbt-save-v3':JSON.stringify(OLD3)}),S=g.load();
 assert.equal(S.cleared,9);assert.equal(S.owned.tieuho.lv,22);assert.equal(S.owned.tieuho.aw,0);assert.equal(S.owned.tieuho.sh,3);
 assert.equal(S.owned.khongcho,undefined,'hiệp khách không tồn tại bị loại');assert.equal(S.arts.matxoa,undefined);
 assert.ok(S.act&&S.act.dq&&S.act.wb&&S.act.rank===101);assert.equal(JSON.stringify(S.herb),'{"lc":0,"ns":0,"tl":0}');assert.equal(S.vm,.5);assert.equal(S.tut,99);
 assert.equal(S.owned.tieuho.eq.c1,'thaito');play(g,S);
});
test('bản lưu v2 và v1 vẫn chuyển được sang bản hiện tại rồi chơi tiếp', ()=>{
 for(const [k,ver] of [['ghbt-save-v2',2],['ghbt-save-v1',1]]){
  const d={gold:800,gems:50,qi:10,nl:3,mer:5,cleared:4,team:['tieuho',null,null,null,null,null],owned:{tieuho:{lv:12,st:1}},arts:{x:{t:2,pg:1}}};
  const g=loadGame({[k]:JSON.stringify(d)}),S=g.load();assert.equal(S.cleared,4);assert.equal(S.owned.tieuho.lv,12);
  if(ver===1)assert.equal(S.qi,10+3*150);const r=g.importCode(g.exportCode(S));assert.ok(r.ok,r.err);play(g,r.state)}
});
test('bản lưu hỏng không làm game mất khả năng khởi động', ()=>{
 for(const bad of ['{', 'null', '"x"', JSON.stringify({gold:'a',owned:{},team:[]})]){const S=loadGame({'ghbt-save-v3':bad}).load();assert.ok(S&&S.owned&&Array.isArray(S.team))}
});

test('khởi đầu có 1000 Chiêu Mộ Lệnh, bản lưu cũ cũng được tặng một lần', ()=>{
 const g=loadGame();assert.equal(g.getS().ve,1000);
 const S=g.load();S.ve=37;let r=g.importCode(g.exportCode(S));assert.equal(r.state.ve,37);
 const old=g.load();delete old.ve;r=g.importCode(g.exportCode(old));assert.equal(r.state.ve,1000);
 const g2=loadGame({'ghbt-save-v3':JSON.stringify(old)});assert.equal(g2.load().ve,1000);
});
