import fs from 'node:fs/promises';
import {renderPortal} from '../src/portal/render.mjs';
import {renderDigital} from '../src/portal/digital.mjs';
const assets={};for(const dir of ['portal','digital']){for(const name of await fs.readdir('public/'+dir)){const path=dir+'/'+name;const buf=await fs.readFile('public/'+path);assets['/'+path]={type:name.endsWith('.css')?'text/css; charset=utf-8':name.endsWith('.js')?'text/javascript; charset=utf-8':'image/webp',base64:buf.toString('base64')};await fs.mkdir('dist/'+dir,{recursive:true});await fs.copyFile('public/'+path,'dist/'+path);}}
const portal=renderPortal(),digital=renderDigital(await fs.readFile('src/portal/digital-body.html','utf8'));
await fs.writeFile('src/generated/portal.mjs','// Generated integrated services and assets.\nexport const portal='+JSON.stringify(portal)+';\nexport const digital='+JSON.stringify(digital)+';\nexport const portalAssets='+JSON.stringify(assets)+';\n');await fs.writeFile('dist/index.html',portal);await fs.writeFile('dist/digital/index.html',digital);
