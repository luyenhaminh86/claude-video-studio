// Chép bản game đã build (../index.html) vào www/ để Capacitor đóng gói vào APK.
import {mkdirSync,copyFileSync} from 'node:fs';
import {fileURLToPath} from 'node:url';
const here=p=>fileURLToPath(new URL(p,import.meta.url));
mkdirSync(here('./www'),{recursive:true});
copyFileSync(here('../index.html'),here('./www/index.html'));
console.log('Đã chép index.html vào www/');
