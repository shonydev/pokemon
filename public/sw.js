
const SHELL='pokemon-react-shell-v1',DATA='pokemon-data-v1';
const FILES=['/pokemon/','/pokemon/index.html','/pokemon/manifest.webmanifest','/pokemon/favicon.svg','/pokemon/icon-192.png','/pokemon/icon-512.png','/pokemon/apple-touch-icon.png','/pokemon/pokemon-og.png'];
self.addEventListener('install',e=>{e.waitUntil(caches.open(SHELL).then(c=>c.addAll(FILES)));self.skipWaiting()});
self.addEventListener('activate',e=>{e.waitUntil(caches.keys().then(keys=>Promise.all(keys.filter(k=>k!==SHELL&&k!==DATA).map(k=>caches.delete(k)))));self.clients.claim()});
self.addEventListener('fetch',e=>{const r=e.request;if(r.method!=='GET')return;const u=new URL(r.url);if(u.origin===location.origin){e.respondWith(fetch(r).then(res=>{if(res.ok)caches.open(SHELL).then(c=>c.put(r,res.clone()));return res}).catch(()=>caches.match(r).then(c=>c||caches.match('/pokemon/index.html'))));return}if(u.hostname==='pokeapi.co'||u.hostname==='raw.githubusercontent.com'){e.respondWith(caches.open(DATA).then(async c=>{const old=await c.match(r);if(old)return old;return fetch(r).then(res=>{if(res.ok||res.type==='opaque')c.put(r,res.clone());return res})}))}});
