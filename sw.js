const VERSION='gaoshu-app-33a87044ccae41d6',files=["index.html","style.css","app.js","judge.js","math.css","manifest.webmanifest","icon-180.png","icon-192.png","icon-512.png","fonts/KaTeX_AMS-Regular.woff2","fonts/KaTeX_Caligraphic-Bold.woff2","fonts/KaTeX_Caligraphic-Regular.woff2","fonts/KaTeX_Fraktur-Bold.woff2","fonts/KaTeX_Fraktur-Regular.woff2","fonts/KaTeX_Main-Bold.woff2","fonts/KaTeX_Main-BoldItalic.woff2","fonts/KaTeX_Main-Italic.woff2","fonts/KaTeX_Main-Regular.woff2","fonts/KaTeX_Math-BoldItalic.woff2","fonts/KaTeX_Math-Italic.woff2","fonts/KaTeX_SansSerif-Bold.woff2","fonts/KaTeX_SansSerif-Italic.woff2","fonts/KaTeX_SansSerif-Regular.woff2","fonts/KaTeX_Script-Regular.woff2","fonts/KaTeX_Size1-Regular.woff2","fonts/KaTeX_Size2-Regular.woff2","fonts/KaTeX_Size3-Regular.woff2","fonts/KaTeX_Size4-Regular.woff2","fonts/KaTeX_Typewriter-Regular.woff2"];
const local=path=>new URL(path,self.registration.scope).href;
async function fill(cache,repair=false){
 let pending=files.slice();
 await Promise.all(Array.from({length:5},async()=>{
  while(pending.length){
   let path=pending.shift(),url=local(path);
   if(repair&&await cache.match(url))continue;
   let response=await fetch(url,{cache:'reload'});
   if(!response.ok||response.redirected)throw new Error('resource unavailable');
   await cache.put(url,response)
  }
 }))
}
self.addEventListener('install',e=>e.waitUntil((async()=>{await fill(await caches.open(VERSION));await self.skipWaiting()})()));
self.addEventListener('activate',e=>e.waitUntil((async()=>{
 for(const k of await caches.keys())if(k.startsWith('gaoshu-app-')&&k!==VERSION)await caches.delete(k);
 await self.clients.claim()
})()));
self.addEventListener('message',e=>{if(e.data==='verify')e.waitUntil((async()=>{
 let ok=false;
 try{const cache=await caches.open(VERSION);await fill(cache,true);ok=(await cache.keys()).length>=files.length}catch{}
 e.ports[0]?.postMessage({ok})
})())});
self.addEventListener('fetch',e=>{
 if(e.request.method!=='GET'||!e.request.url.startsWith(self.registration.scope))return;
 let path=new URL(e.request.url).pathname.slice(new URL(self.registration.scope).pathname.length)||'index.html';
 if(!files.includes(path))return;
 e.respondWith((async()=>{let cache=await caches.open(VERSION);return await cache.match(local(path))||fetch(e.request)})())
})
