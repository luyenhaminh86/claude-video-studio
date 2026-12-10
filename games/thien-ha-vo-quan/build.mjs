// Gộp src/ thành một file index.html duy nhất, chơi được offline.
// Dùng: node build.mjs        (ghi index.html)
//       node build.mjs --check (báo lỗi nếu index.html chưa khớp với src/)
import {readFileSync,writeFileSync,readdirSync} from 'node:fs';
import {join,dirname} from 'node:path';
import {fileURLToPath} from 'node:url';
const root=dirname(fileURLToPath(import.meta.url)),src=join(root,'src');
export const jsFiles=()=>readdirSync(join(src,'js')).filter(f=>f.endsWith('.js')).sort().map(f=>join(src,'js',f));
export function bundleJs(){return '{\n'+jsFiles().map(f=>readFileSync(f,'utf8').trimEnd()).join('\n')+'\n}'}
export function build(){const tpl=readFileSync(join(src,'index.template.html'),'utf8');
 return tpl.replace('/*@@CSS@@*/',()=>readFileSync(join(src,'style.css'),'utf8').trimEnd()).replace('/*@@JS@@*/',()=>bundleJs())}
if(process.argv[1]===fileURLToPath(import.meta.url)){const out=join(root,'index.html'),html=build();
 if(process.argv.includes('--check')){if(readFileSync(out,'utf8')!==html){console.error('index.html chưa được build lại từ src/. Chạy: node build.mjs');process.exit(1)}console.log('index.html khớp với src/')}
 else{writeFileSync(out,html);console.log(`Đã ghi index.html (${(html.length/1024).toFixed(1)} KB)`)}}
