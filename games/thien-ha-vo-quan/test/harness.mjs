// Nạp phần logic thuần vào sandbox Node (không cần trình duyệt)
import {readFileSync} from 'node:fs';
import vm from 'node:vm';
import {jsFiles} from '../build.mjs';
const PURE=['00-util','05-data','10-state','20-rules','30-combat'];
export function loadGame(store={}){
 const localStorage={getItem:k=>k in store?store[k]:null,setItem:(k,v)=>{store[k]=String(v)},removeItem:k=>{delete store[k]}};
 const code=jsFiles().filter(f=>PURE.some(p=>f.includes(p))).map(f=>readFileSync(f,'utf8')).join('\n')+
 `\n;({setNow:f=>{now=f},getS:()=>S,setS:x=>{S=x},fresh,save,load,tick,rates,stats,power,teamPow,expNeed,gainExp,eff,upCost,upTime,canUp,startUp,rush,assign,slots,cap,teamMax,
 hire,refreshCand,hireCost,canBrk,breakthrough,brkCost,canStudy,study,tierMax,forgeTier,craft,craftCost,equip,smelt,stageFoes,stageRw,stageOpen,nextStage,winStage,loseStage,
 sim,teamSpec,tranSet,tranUp,setSlot,lineup,tranBon,startDisp,claimDisp,dispPreview,rivalTeam,leiTarget,leiResult,leiClaim,spawnVisitor,questReady,questClaim,disc,item,newDisc,addDisc,
 ART,ARTK,REG,STAGES,BLD,BK,WORK,QUEST,RAR,LV_CAP,REALM,DISP,WTY})`;
 const g=vm.runInNewContext(code,{localStorage,console,Math,Date,JSON},{filename:'logic.js'});g.store=store;return g}
