// Âm thanh tổng hợp bằng WebAudio (không cần file)
let AC=null;
function ac(){if(!AC){try{AC=new (window.AudioContext||window.webkitAudioContext)()}catch(e){AC=null}}if(AC&&AC.state==='suspended')AC.resume();return AC}
function tone(f,d,type='square',v=.06,t0=0,f2){const a=ac();if(!a)return;const o=a.createOscillator(),g=a.createGain(),t=a.currentTime+t0;
 o.type=type;o.frequency.setValueAtTime(f,t);if(f2)o.frequency.exponentialRampToValueAtTime(f2,t+d);g.gain.setValueAtTime(v,t);g.gain.exponentialRampToValueAtTime(.0001,t+d);
 o.connect(g);g.connect(a.destination);o.start(t);o.stop(t+d+.02)}
function noise(d,v=.08,hp=800,t0=0){const a=ac();if(!a)return;const n=Math.floor(a.sampleRate*d),b=a.createBuffer(1,n,a.sampleRate),c=b.getChannelData(0);
 for(let i=0;i<n;i++)c[i]=(Math.random()*2-1)*(1-i/n);const s=a.createBufferSource(),f=a.createBiquadFilter(),g=a.createGain();f.type='highpass';f.frequency.value=hp;g.gain.value=v;
 s.buffer=b;s.connect(f);f.connect(g);g.connect(a.destination);s.start(a.currentTime+t0)}
function sfx(k){if(!S||!S.opt.snd)return;
 if(k==='click')tone(660,.05,'triangle',.04);
 else if(k==='hit'){noise(.08,.09,1200);tone(180,.07,'square',.03,0,90)}
 else if(k==='big'){noise(.18,.12,600);tone(120,.2,'sawtooth',.05,0,50)}
 else if(k==='skill'){tone(880,.12,'triangle',.05);tone(1320,.18,'triangle',.04,.06)}
 else if(k==='die')tone(220,.25,'square',.04,0,70);
 else if(k==='start'){tone(392,.1,'square',.04);tone(523,.15,'square',.04,.1)}
 else if(k==='win'){[523,659,784,1046].forEach((f,i)=>tone(f,.18,'square',.045,i*.11))}
 else if(k==='lose'){[392,330,262].forEach((f,i)=>tone(f,.25,'triangle',.05,i*.16))}
 else if(k==='coin'){tone(988,.06,'square',.035);tone(1319,.12,'square',.035,.05)}
 else if(k==='build'){noise(.05,.06,2000);noise(.05,.06,2000,.12);tone(300,.08,'square',.03,.12)}
 else if(k==='up'){[523,784,1046].forEach((f,i)=>tone(f,.14,'triangle',.05,i*.08))}}
