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
