const VERSION='gaoshu-app-2158c405affe353b',files=["index.html","style.css","app.js","judge.js","math.css","manifest.webmanifest","icon-180.png","icon-192.png","icon-512.png","fonts/KaTeX_AMS-Regular.woff2","fonts/KaTeX_Caligraphic-Bold.woff2","fonts/KaTeX_Caligraphic-Regular.woff2","fonts/KaTeX_Fraktur-Bold.woff2","fonts/KaTeX_Fraktur-Regular.woff2","fonts/KaTeX_Main-Bold.woff2","fonts/KaTeX_Main-BoldItalic.woff2","fonts/KaTeX_Main-Italic.woff2","fonts/KaTeX_Main-Regular.woff2","fonts/KaTeX_Math-BoldItalic.woff2","fonts/KaTeX_Math-Italic.woff2","fonts/KaTeX_SansSerif-Bold.woff2","fonts/KaTeX_SansSerif-Italic.woff2","fonts/KaTeX_SansSerif-Regular.woff2","fonts/KaTeX_Script-Regular.woff2","fonts/KaTeX_Size1-Regular.woff2","fonts/KaTeX_Size2-Regular.woff2","fonts/KaTeX_Size3-Regular.woff2","fonts/KaTeX_Size4-Regular.woff2","fonts/KaTeX_Typewriter-Regular.woff2"];
const release='1.0.0.0.5',digests={"index.html":"fc82bbece4734bc42ca91061336a37cf54ea2c947f1e5180cf7bc27e0b4fecee","style.css":"ccab8bf3829d7a5fc1df6b8f12dceb5f148a78615403a757fa2988a0a8073c2c","app.js":"a53eef48bb15b54b5fcb65403b3c04b52bc7f9d2b528989f76849ac947719c59","judge.js":"1a3abe19cdeef60ba3b55da0027a23bda25ff205732b0a13ff19d3733bebbf15","math.css":"326efc183b9ef9f2d1925176f7e22f24cebefe16900677a6e59a4096bb5b992f","manifest.webmanifest":"c66f8d601940144c087552d1293f48bc14b9cd7a9865009a0dbc303b4566eb27","icon-180.png":"62d310c61de03b8a3f44b7e59b83980d89a7a248edfc4d188b81a4532c1a4bdd","icon-192.png":"5bcf3161ad6bcf1ce46640560e70d0386605f3f6dbb997a6f376bcf42c3aaa50","icon-512.png":"738b19a317e22fa6d08a5d0022e5ec1a5b566ac15d6514aede3334c09f448755","fonts/KaTeX_AMS-Regular.woff2":"0cdd387c9590a1a9f9794560022dbb59654a7d86f187aa0c81495ad42d3a7308","fonts/KaTeX_Caligraphic-Bold.woff2":"de7701e42cf1f4cf0b766c03fb27977207eee2f4fd5d76fa82188406da43ea4c","fonts/KaTeX_Caligraphic-Regular.woff2":"5d53e70ad607c2352162dec9e0923fb54ecdafaccbf604cd8dcf7d00facb989b","fonts/KaTeX_Fraktur-Bold.woff2":"74444efd593c005e3f4573b44524704c0af0a937fe911cca9e94068d0d140d3f","fonts/KaTeX_Fraktur-Regular.woff2":"51814d270d06ff0255dba0799994fa4d8c84d11f09951d47595f4abb1f3602dc","fonts/KaTeX_Main-Bold.woff2":"0f60d1b897938ec918c8ce073092411baf9438f6739465693ff18b0f9d20b021","fonts/KaTeX_Main-BoldItalic.woff2":"99cd42a3c072d918f2f44984a807cf7aa16e13545fd0875fc07c6c65f99e715b","fonts/KaTeX_Main-Italic.woff2":"97479ca6cce906abc961ecac96faa5f9ca2e61b8e7670d475826bcdee9a7c267","fonts/KaTeX_Main-Regular.woff2":"c2342cd8b869e01752a9321dc17213fc40d4d04c79688c1d43f2cf316abd7866","fonts/KaTeX_Math-BoldItalic.woff2":"dc47344dbb6cb5b655c8460d561f4df5f501b90c804ad3c6cec65fe322351ab1","fonts/KaTeX_Math-Italic.woff2":"7af58c5ec8f132a2ddde9027c6d7814decce4d3b822a11192a42a20e2e973264","fonts/KaTeX_SansSerif-Bold.woff2":"e99ae51144bf1232efcc1bfe5add36262c6866b0faab24fa75740e1b98577a62","fonts/KaTeX_SansSerif-Italic.woff2":"00b26ac825e2095056396e0553b8ac26d3f8ad158c3826e28b4c45b385c4714a","fonts/KaTeX_SansSerif-Regular.woff2":"68e8c73ef42afd3ccec58bf0fba302cce448938e7fc020a5e31f8a952eee1342","fonts/KaTeX_Script-Regular.woff2":"036d4e95149b69ff9bcc0cd55771efeb25ffa3947293e69acd78d5ac328c684b","fonts/KaTeX_Size1-Regular.woff2":"6b47c40166b6dbe21a5dfca7718413f2147fd2399be1ba605d8ad39cedf25dfe","fonts/KaTeX_Size2-Regular.woff2":"d04c54219f9eaec6d4d4fd42dfb28785975a4794d6b2fc71e566b9cd6db842dd","fonts/KaTeX_Size3-Regular.woff2":"73d591271b1604960cb10bb90fee021670af7297017e0e98480b332d11f51995","fonts/KaTeX_Size4-Regular.woff2":"a4af7d414440a1c1790825cfb700cf9cf43b0f2c4b04f0ebc523011ad9853ec0","fonts/KaTeX_Typewriter-Regular.woff2":"71d517d67827787cfabdf186914cc3358eda539e37931941f2b2fd4a21f68c0b"};
const local=path=>new URL(path,self.registration.scope).href;
async function valid(response,path){
 if(!response?.ok||response.redirected)return false;
 const buffer=await response.clone().arrayBuffer();
 const bytes=new Uint8Array(await crypto.subtle.digest('SHA-256',buffer));
 return Array.from(bytes,b=>b.toString(16).padStart(2,'0')).join('')===digests[path]
}
async function getAsset(url,path){
 const abort=new AbortController(),timer=setTimeout(()=>abort.abort(),25000);
 try{
  const response=await fetch(url+'?build='+digests[path].slice(0,16),{cache:'no-store',signal:abort.signal});
  if(!await valid(response,path))throw Error('resource version mismatch');
  return response
 }finally{clearTimeout(timer)}
}
// 从上一版或未完成的安装中复用通过本版摘要校验的资源。新缓存完整后才接管。
async function fill(cache,pending,sources=[]){
 const writers=await Promise.allSettled(Array.from({length:Math.min(5,pending.length)},async()=>{
  while(pending.length){
   const path=pending.shift(),url=local(path);
   // 断点续装时不把缓存命中再写回同一个键，避免 WebKit 删除正在读取的记录。
   if(sources.length&&await valid(await cache.match(url),path))continue;
   let response;
   for(const source of sources){
    try{
     const saved=await source.match(url);
     if(await valid(saved,path)){response=saved;break}
    }catch{}
   }
   await cache.put(url,response||await getAsset(url,path))
  }
 }))
 // 所有写入结束后才报告失败，防止重试与上一轮写入交错。
 if(writers.some(x=>x.status==='rejected'))throw Error('incomplete update');
 const keys=new Set((await cache.keys()).map(r=>r.url));
 if(files.some(path=>!keys.has(local(path))))throw Error('missing offline asset')
}
const previous=async()=>(await caches.keys()).filter(k=>k.startsWith('gaoshu-app-')&&k!==VERSION);
self.addEventListener('install',e=>e.waitUntil((async()=>{
 const existed=await caches.has(VERSION);
 const cache=await caches.open(VERSION);
 const old=await Promise.all((await previous()).map(k=>caches.open(k)));
 try{await fill(cache,files.slice(),old)}
 catch(error){
  // 仅撤销本次新建的缓存，失败后从仍在运行的完整版本重试。
  if(!existed)await caches.delete(VERSION);
  throw error
 }
 await self.skipWaiting()
})()));
self.addEventListener('activate',e=>e.waitUntil((async()=>{
 await self.clients.claim();
 for(const k of await previous())await caches.delete(k)
})()));
// 一次列出缓存键，不为检查状态逐项读取正文。仅缺件时才修复。
let verification;
async function verify(){
 try{
  const cache=await caches.open(VERSION);
  const keys=new Set((await cache.keys()).map(r=>r.url));
  const missing=files.filter(path=>!keys.has(local(path)));
  if(missing.length)await fill(cache,missing);
  return {ok:true,release}
 }catch{return {ok:false,release}}
}
self.addEventListener('message',e=>{
 if(e.data!=='verify')return;
 verification??=verify().finally(()=>{verification=null});
 e.waitUntil(verification.then(result=>e.ports[0]?.postMessage(result)))
});
self.addEventListener('fetch',e=>{
 if(e.request.method!=='GET'||!e.request.url.startsWith(self.registration.scope))return;
 const path=new URL(e.request.url).pathname.slice(new URL(self.registration.scope).pathname.length)||'index.html';
 if(!files.includes(path))return;
 e.respondWith((async()=>{
  const cache=await caches.open(VERSION),saved=await cache.match(local(path));
  if(saved)return saved;
  const response=await getAsset(local(path),path);
  await cache.put(local(path),response.clone());return response
 })())
})
