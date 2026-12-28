const VERSION='gaoshu-app-9d142b3274ffd267',files=["index.html","style.css","app.js","judge.js","math.css","manifest.webmanifest","icon-180.png","icon-192.png","icon-512.png","fonts/KaTeX_AMS-Regular.woff2","fonts/KaTeX_Caligraphic-Bold.woff2","fonts/KaTeX_Caligraphic-Regular.woff2","fonts/KaTeX_Fraktur-Bold.woff2","fonts/KaTeX_Fraktur-Regular.woff2","fonts/KaTeX_Main-Bold.woff2","fonts/KaTeX_Main-BoldItalic.woff2","fonts/KaTeX_Main-Italic.woff2","fonts/KaTeX_Main-Regular.woff2","fonts/KaTeX_Math-BoldItalic.woff2","fonts/KaTeX_Math-Italic.woff2","fonts/KaTeX_SansSerif-Bold.woff2","fonts/KaTeX_SansSerif-Italic.woff2","fonts/KaTeX_SansSerif-Regular.woff2","fonts/KaTeX_Script-Regular.woff2","fonts/KaTeX_Size1-Regular.woff2","fonts/KaTeX_Size2-Regular.woff2","fonts/KaTeX_Size3-Regular.woff2","fonts/KaTeX_Size4-Regular.woff2","fonts/KaTeX_Typewriter-Regular.woff2"];
const release='1.0.0.0.3',digests={"index.html":"d2f428b07a9e4df9c6650d08ed4814157fdb7f04ce5d41cd94bf5d1798f44731","style.css":"cebb9f04f752b8ee536bf3959b0bfbd9440b79daab84624cfe92bf0dd1545dd5","app.js":"ce40f5d5117c3d840214b1a3bca3bc898a9ae5e4f4ef46d4e23ee97319a372ac","judge.js":"1a3abe19cdeef60ba3b55da0027a23bda25ff205732b0a13ff19d3733bebbf15","math.css":"326efc183b9ef9f2d1925176f7e22f24cebefe16900677a6e59a4096bb5b992f","manifest.webmanifest":"c66f8d601940144c087552d1293f48bc14b9cd7a9865009a0dbc303b4566eb27","icon-180.png":"62d310c61de03b8a3f44b7e59b83980d89a7a248edfc4d188b81a4532c1a4bdd","icon-192.png":"5bcf3161ad6bcf1ce46640560e70d0386605f3f6dbb997a6f376bcf42c3aaa50","icon-512.png":"738b19a317e22fa6d08a5d0022e5ec1a5b566ac15d6514aede3334c09f448755","fonts/KaTeX_AMS-Regular.woff2":"0cdd387c9590a1a9f9794560022dbb59654a7d86f187aa0c81495ad42d3a7308","fonts/KaTeX_Caligraphic-Bold.woff2":"de7701e42cf1f4cf0b766c03fb27977207eee2f4fd5d76fa82188406da43ea4c","fonts/KaTeX_Caligraphic-Regular.woff2":"5d53e70ad607c2352162dec9e0923fb54ecdafaccbf604cd8dcf7d00facb989b","fonts/KaTeX_Fraktur-Bold.woff2":"74444efd593c005e3f4573b44524704c0af0a937fe911cca9e94068d0d140d3f","fonts/KaTeX_Fraktur-Regular.woff2":"51814d270d06ff0255dba0799994fa4d8c84d11f09951d47595f4abb1f3602dc","fonts/KaTeX_Main-Bold.woff2":"0f60d1b897938ec918c8ce073092411baf9438f6739465693ff18b0f9d20b021","fonts/KaTeX_Main-BoldItalic.woff2":"99cd42a3c072d918f2f44984a807cf7aa16e13545fd0875fc07c6c65f99e715b","fonts/KaTeX_Main-Italic.woff2":"97479ca6cce906abc961ecac96faa5f9ca2e61b8e7670d475826bcdee9a7c267","fonts/KaTeX_Main-Regular.woff2":"c2342cd8b869e01752a9321dc17213fc40d4d04c79688c1d43f2cf316abd7866","fonts/KaTeX_Math-BoldItalic.woff2":"dc47344dbb6cb5b655c8460d561f4df5f501b90c804ad3c6cec65fe322351ab1","fonts/KaTeX_Math-Italic.woff2":"7af58c5ec8f132a2ddde9027c6d7814decce4d3b822a11192a42a20e2e973264","fonts/KaTeX_SansSerif-Bold.woff2":"e99ae51144bf1232efcc1bfe5add36262c6866b0faab24fa75740e1b98577a62","fonts/KaTeX_SansSerif-Italic.woff2":"00b26ac825e2095056396e0553b8ac26d3f8ad158c3826e28b4c45b385c4714a","fonts/KaTeX_SansSerif-Regular.woff2":"68e8c73ef42afd3ccec58bf0fba302cce448938e7fc020a5e31f8a952eee1342","fonts/KaTeX_Script-Regular.woff2":"036d4e95149b69ff9bcc0cd55771efeb25ffa3947293e69acd78d5ac328c684b","fonts/KaTeX_Size1-Regular.woff2":"6b47c40166b6dbe21a5dfca7718413f2147fd2399be1ba605d8ad39cedf25dfe","fonts/KaTeX_Size2-Regular.woff2":"d04c54219f9eaec6d4d4fd42dfb28785975a4794d6b2fc71e566b9cd6db842dd","fonts/KaTeX_Size3-Regular.woff2":"73d591271b1604960cb10bb90fee021670af7297017e0e98480b332d11f51995","fonts/KaTeX_Size4-Regular.woff2":"a4af7d414440a1c1790825cfb700cf9cf43b0f2c4b04f0ebc523011ad9853ec0","fonts/KaTeX_Typewriter-Regular.woff2":"71d517d67827787cfabdf186914cc3358eda539e37931941f2b2fd4a21f68c0b"};
async function getAsset(url,path){
 const response=await fetch(url+'?build='+digests[path].slice(0,16),{cache:'no-store'});
 if(!response.ok||response.redirected)throw Error('resource unavailable');
 const buffer=await response.clone().arrayBuffer();
 const bytes=new Uint8Array(await crypto.subtle.digest('SHA-256',buffer));
 const actual=Array.from(bytes,b=>b.toString(16).padStart(2,'0')).join('');
 if(actual!==digests[path])throw Error('resource version mismatch');
 return response
}
const local=path=>new URL(path,self.registration.scope).href;
async function fill(cache,repair=false){
 let pending=files.slice();
 await Promise.all(Array.from({length:5},async()=>{
  while(pending.length){
   let path=pending.shift(),url=local(path);
   if(repair&&await cache.match(url))continue;
   await cache.put(url,await getAsset(url,path))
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
 e.ports[0]?.postMessage({ok,release})
})())});
self.addEventListener('fetch',e=>{
 if(e.request.method!=='GET'||!e.request.url.startsWith(self.registration.scope))return;
 let path=new URL(e.request.url).pathname.slice(new URL(self.registration.scope).pathname.length)||'index.html';
 if(!files.includes(path))return;
 e.respondWith((async()=>{let cache=await caches.open(VERSION);const saved=await cache.match(local(path));if(saved)return saved;
 const response=await getAsset(local(path),path);
 await cache.put(local(path),response.clone());return response})())
})
