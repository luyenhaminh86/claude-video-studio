// Nạp phần logic thuần (dữ liệu, trạng thái, quy tắc, lõi trận đấu) vào một sandbox Node, không cần trình duyệt.
import {readFileSync} from 'node:fs';
import vm from 'node:vm';
import {jsFiles} from '../build.mjs';
const PURE=['00-data','05-sig','20-state','30-rules','31-tran','32-gear','34-alchemy','36-events','38-activity','40-combat','45-report'];
const EXPORTS='actTick,arenaFoes,arenaSpec,arenaResult,arenaTargets,arenaTarget,rankClaim,defenseSim,dunSpec,dunReward,dunToday,wbSpec,wbRecord,wbPct,wbClaim,WB_MS,DQ,qInc,dqClaim,checkIn,CI,ACH,achCheck,chg,useChg,dayKey,EVENTS,rollEvent,resolveEvent,canLearn,repTitle,ambushSpec,grantAmbush,TA_PH,CH,STORY,FOES,hardOpen,hardFoes,hardSpec,grantHard,starN,HARD_P,claimIdle,toggleBq,DZSTY,dzStyles,HERB,PILL,herbDrop,brew,collect,takePill,useHotam,canBrew,loLeft,MER,MERN,MER12,CHU,merB,breakMer,thnLeft,merChance,BIO,HEROES,TAL,talFx,awaken,transfer,tcValue,lookOf,msOf,pasFx,COMBO,CD,teamCombos,HD,CLS,ARTS,AD,CH,FOES,REALMS,MER,NST,fresh,migrate,load,setS,getS:()=>S,full,foeFull,pow,teamPow,R_,stageFoes,avgFoe,stageGold,stageQi,grantWin,newBattle,step,runBattle,lvCost,artCost,merCost,starCost,realmReq,idleRate,stageTarget,DIFF,VFXM,ARTS,SIG,SIG_LV,sigOpen,SIG_T,TRAN,tranB,tranCheck,tranSet,tranUp,tranCost,tranLv,tranBest,teamPow,STAR_NEED,analyze,GSLOT,GSET,GTRAIT,trVal,gTier,QUAL,rollItem,gearOf,ipow,dismantle,equipItem,autoGear,gearDrop,mainVal,enhance:undefined,TAC,tacOf,formation,atkMul,defMul,merChance,pickArt,addPg,newHero,clamp,HOOK,BATTLE_LIMIT,KEY,exportCode,importCode,backups,backupNow';
export function loadGame(store={}){
 const localStorage={getItem:k=>k in store?store[k]:null,setItem:(k,v)=>{store[k]=String(v)},removeItem:k=>{delete store[k]}};
 const code=jsFiles().filter(f=>PURE.some(p=>f.includes(p))).map(f=>readFileSync(f,'utf8')).join('\n')+`\n;({${EXPORTS}})`;
 const g=vm.runInNewContext(code,{localStorage,console,Math,Date,JSON,btoa,atob,escape,unescape,encodeURIComponent,decodeURIComponent},{filename:'game-logic.js'});
 g.store=store;return g}
