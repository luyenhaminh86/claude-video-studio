// Vẽ icon và màn hình chờ cho bản Android từ sprite trong game.
// Dùng: node tools/make-icons.cjs  (cần Playwright; ghi đè ảnh trong android-app/android/app/src/main/res)
const {chromium}=require('playwright'),fs=require('fs'),path=require('path');
const ROOT=path.join(__dirname,'..'),RES=path.join(ROOT,'android-app/android/app/src/main/res');
(async()=>{const b=await chromium.launch(),p=await b.newPage();
 await p.goto('file://'+path.join(ROOT,'index.html'));await p.waitForTimeout(300);
 await p.click('[data-tab="heroes"]');await p.waitForTimeout(200);
 const src=await p.$eval('img[src^="data:image"]',i=>i.src);
 const draw=(w,h,mode)=>p.evaluate(async([src,w,h,mode])=>{const im=new Image();im.src=src;await im.decode();
  const c=document.createElement('canvas');c.width=w;c.height=h;const x=c.getContext('2d');x.imageSmoothingEnabled=false;
  const bg='#1c1a26',gold='#e8b83a';
  if(mode!=='fg'){x.fillStyle=bg;if(mode==='round'){x.beginPath();x.arc(w/2,h/2,w/2,0,7);x.fill()}else x.fillRect(0,0,w,h)}
  // khung vàng kiểu pixel cho icon vuông
  if(mode==='sq'){const t=Math.max(2,Math.round(w/24));x.fillStyle=gold;x.fillRect(0,0,w,t);x.fillRect(0,h-t,w,t);x.fillRect(0,0,t,h);x.fillRect(w-t,0,t,h)}
  if(mode==='splash'){const s=Math.floor(Math.min(w,h)*.4/32)*32||32,y=Math.round(h/2-s*.75);x.drawImage(im,Math.round((w-s)/2),y,s,s);
   x.fillStyle=gold;x.font=`bold ${Math.round(Math.min(w,h)*.07)}px sans-serif`;x.textAlign='center';x.fillText('Giang Hồ Bố Trận',w/2,y+s+Math.min(w,h)*.12)}
  else{const k=mode==='fg'?.5:.72,s=Math.floor(w*k/32)*32||Math.round(w*k);x.drawImage(im,Math.round((w-s)/2),Math.round((h-s)/2),s,s)}
  return c.toDataURL('image/png').split(',')[1]},[src,w,h,mode]);
 const sizes={mdpi:48,hdpi:72,xhdpi:96,xxhdpi:144,xxxhdpi:192};
 for(const [d,s] of Object.entries(sizes)){const dir=path.join(RES,'mipmap-'+d);
  fs.writeFileSync(path.join(dir,'ic_launcher.png'),Buffer.from(await draw(s,s,'sq'),'base64'));
  fs.writeFileSync(path.join(dir,'ic_launcher_round.png'),Buffer.from(await draw(s,s,'round'),'base64'));
  fs.writeFileSync(path.join(dir,'ic_launcher_foreground.png'),Buffer.from(await draw(s*2.25,s*2.25,'fg'),'base64'))}
 for(const dir of fs.readdirSync(RES).filter(d=>d.startsWith('drawable'))){const f=path.join(RES,dir,'splash.png');if(!fs.existsSync(f))continue;
  const hd=fs.readFileSync(f),w=hd.readUInt32BE(16),h=hd.readUInt32BE(20);fs.writeFileSync(f,Buffer.from(await draw(w,h,'splash'),'base64'))}
 fs.writeFileSync(path.join(RES,'values/ic_launcher_background.xml'),'<?xml version="1.0" encoding="utf-8"?>\n<resources>\n    <color name="ic_launcher_background">#1C1A26</color>\n</resources>\n');
 console.log('Đã vẽ icon và màn hình chờ');await b.close()})();
