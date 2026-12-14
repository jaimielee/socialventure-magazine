import {portal,digital,portalAssets} from './generated/portal.mjs';
import {video,videoAssets} from './generated/video.mjs';
import {home,archive,header,footer,assets} from './generated/hub.mjs';
import {html as snsHTML,path as snsPath} from './generated/content-overlay.mjs';
const snapshot='https://16fa9f60-socialventure-magazine.b095226.workers.dev';
const recovered='https://7caac0ef-socialventure-magazine.b095226.workers.dev';
async function preserved(request){
 const u=new URL(request.url);
 const headers=new Headers();for(const name of ['accept','accept-encoding','range','if-range','if-none-match','if-modified-since'])if(request.headers.has(name))headers.set(name,request.headers.get(name));
 const init={method:request.method,headers,redirect:'manual'};
 let response=await fetch(new URL(u.pathname+u.search,snapshot),init);
 if(response.status===404)response=await fetch(new URL(u.pathname+u.search,recovered),init);
 const location=response.headers.get('Location');if(location){const dest=new URL(location,snapshot);if([new URL(snapshot).origin,new URL(recovered).origin].includes(dest.origin)){dest.protocol=u.protocol;dest.host=u.host;const h=new Headers(response.headers);h.set('Location',dest.href);return new Response(response.body,{status:response.status,headers:h});}}
 return response;
}
const reply=(html,request)=>new Response(request.method==='HEAD'?null:html,{headers:{'Content-Type':'text/html; charset=utf-8','Cache-Control':'public, max-age=0, must-revalidate','X-Content-Type-Options':'nosniff'}});
export default {async fetch(request,env){
 const u=new URL(request.url),path=u.pathname.replace(/\/+$/,'')||'/';
 // Retired by owner: never revive HANAM through the historical fallback.
 let decodedPath=path;try{decodedPath=decodeURIComponent(path);}catch{}
 if(/^\/hanam(?:[/.]|$)/i.test(decodedPath)||/^\/_astro\/hanam[.]/i.test(decodedPath))return new Response(request.method==='HEAD'?null:'이 페이지는 종료되었습니다.',{status:410,headers:{'Content-Type':'text/plain; charset=utf-8','Cache-Control':'no-store','X-Robots-Tag':'noindex, nofollow'}});
 if(!['GET','HEAD'].includes(request.method))return new Response('Method not allowed',{status:405,headers:{Allow:'GET, HEAD'}});
 if(portalAssets[u.pathname]||videoAssets[u.pathname]||assets[u.pathname]){const a=portalAssets[u.pathname]||videoAssets[u.pathname]||assets[u.pathname];return new Response(request.method==='HEAD'?null:Uint8Array.from(atob(a.base64),c=>c.charCodeAt(0)),{headers:{'Content-Type':a.type,'Cache-Control':'public, max-age=3600','X-Content-Type-Options':'nosniff'}});}
 if(path==='/')return reply(portal,request);
 if(path==='/digital'||path==='/digital/index.html')return reply(digital,request);
 if(path==='/video'||path==='/video/index.html')return reply(video,request);
 if(path==='/tools')return reply(home,request);
 if(path==='/archive')return reply(archive,request);
 const types={'/insights':'insight','/articles':'article','/collections':'resource'};
 if(types[path]||path==='/search'){const dest=new URL('/archive',u);if(types[path])dest.searchParams.set('type',types[path]);if(u.searchParams.get('q'))dest.searchParams.set('q',u.searchParams.get('q'));return Response.redirect(dest,302);}
 if(['/together','/contact','/about'].includes(path))return Response.redirect(new URL('/video#all',u),302);
 let response=path===snsPath?reply(snsHTML,request):await preserved(request);
 // Preserve operational tools, admin, redirects and non-HTML assets byte for byte.
 if(path.startsWith('/admin')||response.status!==200||!response.headers.get('Content-Type')?.includes('text/html'))return response;
 const h=new Headers(response.headers);h.delete('Content-Length');h.delete('ETag');h.set('Cache-Control','public, max-age=0, must-revalidate');
 return new HTMLRewriter().on('head',{element(el){el.append('<link rel="stylesheet" href="/hub/hub-20261214.css?v=orange1"><link rel="stylesheet" href="/portal/shared-20261214.css?v=orange1"><script src="/portal/menu-20261214.js" defer></script><link rel="stylesheet" href="/portal/legacy-20261214.css?v=orange1"><style>html{background:var(--plugin-canvas)!important}body{background:var(--plugin-canvas)!important}.accent-rule{display:none}body>div>header.jh-header{border:0;padding:0}.jh-header nav{display:flex}.jh-footer{background:none!important}body>div>main{padding-top:32px!important}body>div>main>header>p:first-child{display:none}body>div>main>header h1{font-size:clamp(28px,5vw,48px)!important;line-height:1.3!important;letter-spacing:-.035em!important}.jh-header,.jh-footer{font-family:var(--jh-font)!important}.jh-header .jh-brand{font-size:16px;font-weight:750}.jh-footer{margin-top:40px}</style>',{html:true});}}).on('body',{element(el){el.setAttribute('data-plugin-theme','orange');}}).on('body > div > header',{element(el){el.replace(header,{html:true});}}).on('#mobile-menu',{element(el){el.remove();}}).on('body > div > footer',{element(el){el.replace(footer,{html:true});}}).transform(new Response(response.body,{status:response.status,headers:h}));
}};
