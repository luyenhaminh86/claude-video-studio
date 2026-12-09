/* ---- ÂM THANH ----
   Đồ thị: nguồn → kênh nhạc (S.vm) / kênh hiệu ứng (S.vs) → master (S.snd) → loa. Không dùng file âm thanh: mọi thứ tạo bằng oscillator và nhiễu. */
let AC=null,MG=null,SG=null,NB=null;
function audio(){if(AC)return AC;try{AC=new(window.AudioContext||window.webkitAudioContext)();const M=AC.createGain();M.connect(AC.destination);
 MG=AC.createGain();SG=AC.createGain();MG.connect(M);SG.connect(M);volSet();
 NB=AC.createBuffer(1,AC.sampleRate,AC.sampleRate);const d=NB.getChannelData(0);for(let i=0;i<d.length;i++)d[i]=Math.random()*2-1}catch(e){AC=null}return AC}
function volSet(){if(!AC)return;const on=S.snd?1:0;MG.gain.value=on*(S.vm??.5)*.6;SG.gain.value=on*(S.vs??.8)}
/* Một nốt: tần số f (có thể trượt tới f2), dài d giây, dạng sóng, âm lượng, bắt đầu sau t giây, đích (kênh) */
function note(f,d,type='square',v=.035,t=0,f2=0,dst){const A=audio();if(!A||!S.snd)return;try{const t0=A.currentTime+t,o=A.createOscillator(),g=A.createGain();o.type=type;o.frequency.setValueAtTime(f,t0);if(f2)o.frequency.exponentialRampToValueAtTime(f2,t0+d);
 g.gain.setValueAtTime(v,t0);g.gain.exponentialRampToValueAtTime(.0001,t0+d);o.connect(g).connect(dst||SG);o.start(t0);o.stop(t0+d+.02)}catch(e){}}
function tone(f,d=.08,type='square',v=.035){note(f,d,type,v)}
/* Nhiễu lọc băng thông (tiếng gió kiếm, trống, tiếng nổ) */
function noise(d,v=.05,f=1200,f2=0,t=0,q=1,dst){const A=audio();if(!A||!S.snd)return;try{const t0=A.currentTime+t,s=A.createBufferSource(),bp=A.createBiquadFilter(),g=A.createGain();s.buffer=NB;bp.type='bandpass';bp.Q.value=q;
 bp.frequency.setValueAtTime(f,t0);if(f2)bp.frequency.exponentialRampToValueAtTime(f2,t0+d);g.gain.setValueAtTime(v,t0);g.gain.exponentialRampToValueAtTime(.0001,t0+d);s.connect(bp).connect(g).connect(dst||SG);s.start(t0);s.stop(t0+d+.02)}catch(e){}}
/* Âm thanh riêng cho từng kiểu chiêu (theo kiểu hoạt ảnh VFXM); r = bậc hiếm làm tiếng dày hơn */
const SKS={
 fist:r=>{note(160,.18,'sine',.09,0,50);noise(.08,.06,400)},
 arc:r=>{noise(.22,.06,3000,600,0,2);note(1400,.06,'square',.02,.05)},stab:r=>{noise(.12,.06,4000,1500,0,3);note(1800,.05,'square',.02,.08)},
 slash9:r=>{for(let i=0;i<5;i++)noise(.08,.05,3500,900,i*.05,3)},twin:r=>{noise(.18,.05,3000,700,0,2);noise(.18,.05,2400,500,.09,2);note(1320,.12,'triangle',.03,.12)},
 needles:r=>{for(let i=0;i<4+r;i++)note(1800+i*150,.03,'triangle',.03,i*.04)},pebbles:r=>{for(let i=0;i<5;i++)note(900+((i*7)%5)*180,.04,'square',.025,i*.05)},
 finger:r=>note(1600,.25,'square',.03,0,300),beams6:r=>{for(let i=0;i<6;i++)note(2000-i*120,.12,'square',.02,i*.05,500)},
 ice:r=>{[1568,1976,2349,2637].forEach((f,i)=>note(f,.3,'sine',.025,i*.05));noise(.3,.03,6000)},
 petals:r=>[784,880,1047,1175,1319].forEach((f,i)=>note(f,.2,'triangle',.025,i*.06)),plum:r=>[1047,1319,1568].forEach((f,i)=>note(f,.25,'triangle',.03,i*.08)),
 taiji:r=>{note(392,.5,'sine',.05,0,523);note(523,.5,'sine',.04,.2,392)},staff:r=>{note(320,.06,'triangle',.06);note(260,.06,'triangle',.06,.09);noise(.05,.05,800,0,.09)},
 claw:r=>{note(300,.2,'sawtooth',.04,0,90);noise(.15,.05,2000,400)},ghost:r=>{note(600,.35,'sawtooth',.03,0,150);note(610,.35,'sawtooth',.02,.03,140)},
 seal:r=>{note(220,.4,'sine',.06,0,440);note(330,.3,'triangle',.03,.15)},sorrow:r=>[659,587,523,440].forEach((f,i)=>note(f,.25,'triangle',.035,i*.09)),
 dragon:r=>{note(110,.6,'sawtooth',.06,0,70);noise(.6,.07,300,120,0,.7);note(55,.5,'sine',.1,.1)},seven:r=>{for(let i=0;i<3;i++){note(140,.15,'sawtooth',.05,i*.1,60);noise(.1,.05,500,0,i*.1)}},
 heal:r=>[523,659,784,1047].forEach((f,i)=>note(f,.25,'triangle',.035,i*.07))};
/* Âm vũ khí theo môn loại: tiếng vung (sw), tiếng trúng (hit), tiếng hụt (miss) */
const WSND={
 kiem:{sw:()=>noise(.13,.05,2200,6000,0,2.5),hit:r=>{note(1250,.14,'square',.022);note(1870,.22,'triangle',.03,.004);note(2490,.12,'sine',.02,.01);noise(.05,.05,6500,0,0,4)}},
 quyen:{sw:()=>noise(.1,.05,500,1100,0,1.2),hit:r=>{note(150,.16,'sine',.11,0,45);noise(.09,.07,320,0,0,1);note(90,.1,'triangle',.05,.02)}},
 cham:{sw:()=>{note(2600,.12,'sine',.03,0,1200);noise(.08,.03,7000,0,0,6)},hit:r=>{note(2800,.03,'square',.03);note(3400,.03,'square',.02,.03);noise(.03,.04,5000,0,0,5)}},
 y:{sw:()=>note(1760,.1,'triangle',.025,0,2200),hit:r=>{note(2093,.08,'sine',.03);note(2637,.12,'sine',.02,.03);noise(.06,.03,3000,0,0,3)}}};
const wOf=u=>WSND[u&&u.cls]||WSND.quyen;
function swing(u){wOf(u).sw()}
function hitS(u,A){const w=wOf(u);w.hit(A&&A.sk?1:0);if(A&&A.sk&&A.sk.ty==='nc')note(220,.2,'sine',.05,.02,110)}
/* Mỗi chiêu một "câu nhạc" riêng 3 nốt (băm từ mã chiêu) trên nhạc cụ của loại vũ khí người ra chiêu */
const WINS={kiem:['square',880],quyen:['sawtooth',196],cham:['triangle',1320],y:['sine',660]};
function motif(sk,u){let h=7;for(const ch of sk.a)h=(h*31+ch.charCodeAt(0))>>>0;const [wv,base]=WINS[u&&u.cls]||WINS.quyen;
 for(let i=0;i<3;i++){const d=PENTA[(h>>(i*3))%5]+12*((h>>(9+i))&1);note(base*Math.pow(2,d/12),.09,wv,.022,i*.07)}}
function sfx(sk,u){const m=VFXM[sk.a],k=m?m[0]:sk.ty==='heal'?'heal':sk.ty==='nc'?'finger':'fist',r=AD[sk.a]?AD[sk.a].r:CD[sk.a]?3:0;motif(sk,u);(SKS[k]||SKS.fist)(r);
 if(r>=2){note(70,.4,'sine',.09,.12,40);noise(.35,.05,200,80,.12,.8)}if(CD[sk.a])[523,659,784].forEach((f,i)=>note(f*2,.2,'square',.02,.2+i*.05))}
/* ---- NHẠC NỀN ---- ngũ cung, bộ lập lịch đọc trước 0,3 giây */
const PENTA=[0,2,4,7,9];
const midi=n=>440*Math.pow(2,(n-69)/12);
function tune(seed,len,root,minor){const g=rng(seed),sc=minor?[0,3,5,7,10]:PENTA,mel=[];let p=2;for(let i=0;i<len;i++){p=Math.max(0,Math.min(9,p+Math.floor(g()*5)-2));mel.push(g()<.18?null:root+12+sc[p%5]+12*Math.floor(p/5))}return mel}
const BGM={
 camp:{bpm:84,lead:'triangle',bass:'sine',mel:tune(11,32,60,false),chord:[48,45,41,43],v:.05,drum:0},
 battle:{bpm:132,lead:'square',bass:'triangle',mel:tune(23,32,57,true),chord:[45,41,43,40],v:.035,drum:1},
 boss:{bpm:150,lead:'sawtooth',bass:'sawtooth',mel:tune(37,32,52,true),chord:[40,40,43,38],v:.03,drum:2}};
let BM={mode:'',step:0,next:0,timer:null};
function bgm(mode){if(BM.mode===mode)return;BM.mode=mode;BM.step=0;const A=audio();if(!A)return;BM.next=A.currentTime+.1;if(!BM.timer)BM.timer=setInterval(bgmTick,100)}
function bgmTick(){const A=AC;if(!A||!BM.mode||!S.snd||(S.vm??.5)<=0||A.state!=='running')return;const T0=BGM[BM.mode],sp=60/T0.bpm/2;
 while(BM.next<A.currentTime+.3){const i=BM.step,t=BM.next-A.currentTime,m=T0.mel[i%T0.mel.length],ch=T0.chord[Math.floor(i/8)%4];
  if(m)note(midi(m),sp*.9,T0.lead,T0.v,t,0,MG);
  if(i%2===0)note(midi(ch-12+(i%4===2?7:0)),sp*1.6,T0.bass,T0.v*1.4,t,0,MG);
  if(T0.drum){if(i%4===0)note(90,.12,'sine',.12,t,40,MG);if(i%4===2)noise(.06,.05,2500,0,t,1,MG);if(T0.drum>1&&i%2===1)noise(.03,.03,7000,0,t,1,MG)}
  else if(i%8===0)noise(.3,.012,900,0,t,.5,MG);
  BM.step++;BM.next+=sp}}
/* Trình duyệt chỉ cho phát âm thanh sau lần chạm đầu tiên */
document.addEventListener('pointerdown',()=>{const A=audio();if(A&&A.state==='suspended')A.resume()},{capture:true});
document.addEventListener('visibilitychange',()=>{if(!AC)return;if(document.hidden)AC.suspend();else AC.resume()});

Object.assign(HOOK,{swing,hitS});
