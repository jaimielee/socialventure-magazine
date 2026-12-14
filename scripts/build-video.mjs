import fs from 'node:fs/promises';
import {renderVideo} from '../src/video/render.mjs';
const assets={};for(const path of ['video/service-20261214.css','video/service-20261214.js','video/shot-examples-v1.webp']){const buffer=await fs.readFile('public/'+path);assets['/'+path]={type:path.endsWith('.css')?'text/css; charset=utf-8':path.endsWith('.js')?'text/javascript; charset=utf-8':'image/webp',base64:buffer.toString('base64')};}
const html=renderVideo(await fs.readFile('src/video/body.html','utf8'));await fs.writeFile('src/generated/video.mjs','// Generated from the adapted user-supplied storyboard UI.\nexport const video='+JSON.stringify(html)+';\nexport const videoAssets='+JSON.stringify(assets)+';\n');
await fs.mkdir('dist/video',{recursive:true});await fs.writeFile('dist/video/index.html',html);for(const path of Object.keys(assets))await fs.copyFile('public'+path,'dist'+path);
