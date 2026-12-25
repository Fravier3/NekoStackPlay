
const key='neko-play-'+ '8bde32e05c64973b',files=["180.png","192.png","512.png","app.webmanifest","fonts.txt","index.html","mask.png","neko.svg","tokyo.webp","assets/index-GzOo1iPI.js","assets/index-eiEGZhtI.css","assets/lilita-one-latin-400-normal-87r-Z-Re.woff2","assets/lilita-one-latin-400-normal-DXkechA3.woff","assets/nunito-latin-800-normal-D-J0wlBY.woff","assets/nunito-latin-800-normal-Dz8SOQK_.woff2"]
self.oninstall=e=>e.waitUntil(caches.open(key).then(c=>c.addAll(files.map(f=>new Request(f,{cache:'reload'})))).then(()=>self.skipWaiting()))
self.onactivate=e=>e.waitUntil((async()=>{await clients.claim();const old=(await caches.keys()).filter(k=>k.startsWith('neko-play-')&&k!==key);await Promise.all(old.slice(0,-1).map(k=>caches.delete(k)))})())
self.onfetch=e=>{
 if(e.request.method!=='GET'||!e.request.url.startsWith(self.registration.scope))return
 e.respondWith(caches.open(key).then(c=>c.match(e.request.mode==='navigate'?'index.html':e.request,{ignoreVary:true})).then(r=>r||fetch(e.request)))
}
