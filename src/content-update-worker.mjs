// Preserve the exact active 2026-11-17 Worker; add only one article and discovery entries.
import existing from './preserved/worker-20261117.mjs';
import {path as articlePath,html,card,item} from './generated/content-overlay.mjs';
export default {
 async fetch(request,env,ctx){
  const url=new URL(request.url);const path=url.pathname.replace(/\/+$/,'')||'/';
  if(path===articlePath){
   if(!['GET','HEAD'].includes(request.method))return new Response('Method not allowed',{status:405});
   return new Response(request.method==='HEAD'?null:html,{headers:{'Content-Type':'text/html; charset=utf-8','Cache-Control':'public, max-age=0, must-revalidate','X-Content-Type-Options':'nosniff'}});
  }
  if(!['/collections','/search'].includes(path)||request.method!=='GET')return existing.fetch(request,env,ctx);
  const headers=new Headers(request.headers);headers.delete('If-None-Match');headers.delete('If-Modified-Since');
  const response=await existing.fetch(new Request(request,{headers}),env,ctx);
  if(response.status!==200||!response.headers.get('Content-Type')?.includes('text/html'))return response;
  const source=await response.text();const updatedHeaders=new Headers(response.headers);updatedHeaders.delete('Content-Length');updatedHeaders.delete('ETag');updatedHeaders.delete('Last-Modified');updatedHeaders.set('Cache-Control','public, max-age=0, must-revalidate');
  const result=new Response(source,{status:response.status,headers:updatedHeaders});
  if(path==='/collections'){
   if(source.includes('href="'+articlePath+'"'))return result;
   let inserted=false;return new HTMLRewriter().on('main > section',{element(el){if(!inserted){el.prepend(card,{html:true});inserted=true;}}}).transform(result);
  }
  let data='';return new HTMLRewriter().on('#search-data',{text(chunk){data+=chunk.text;chunk.remove();if(chunk.lastInTextNode){let items;try{items=JSON.parse(data);}catch{chunk.after(data,{html:true});return;}if(!items.some(i=>i.url===articlePath))items.unshift(item);chunk.after(JSON.stringify(items).replace(/</g,'\\u003c'),{html:true});}}}).transform(result);
 }
};
