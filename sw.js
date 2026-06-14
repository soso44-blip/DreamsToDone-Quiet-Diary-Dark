/* Quiet (dark) — offline service worker.
   Only one page exists in this site, so the wrong theme can never load.
   Pages are network-first (so updates always show); offline falls back to the
   cached page. Static assets are cache-first for full offline use. */
const CACHE='quiet-dark-v1';
const ASSETS=['.','index.html','manifest.webmanifest',
  'icon-192.png','icon-512.png','apple-touch-icon.png','favicon.png'];

self.addEventListener('install', function(e){
  e.waitUntil(caches.open(CACHE).then(function(c){ return c.addAll(ASSETS); }).then(function(){ return self.skipWaiting(); }));
});
self.addEventListener('activate', function(e){
  e.waitUntil(caches.keys().then(function(ks){
    return Promise.all(ks.map(function(k){ if(k!==CACHE) return caches.delete(k); }));
  }).then(function(){ return self.clients.claim(); }));
});
self.addEventListener('fetch', function(e){
  var req=e.request;
  if(req.method!=='GET') return;
  if(req.mode==='navigate'){
    e.respondWith((async function(){
      try{
        var res=await fetch(req);
        try{ var u=new URL(req.url); if(u.origin===location.origin && res.ok){ var c=await caches.open(CACHE); c.put(req,res.clone()); } }catch(_){}
        return res;
      }catch(_){
        return (await caches.match(req,{ignoreSearch:true})) || (await caches.match('index.html')) || Response.error();
      }
    })());
    return;
  }
  e.respondWith((async function(){
    var cached=await caches.match(req); if(cached) return cached;
    try{
      var res=await fetch(req);
      try{ var u=new URL(req.url); if(u.origin===location.origin && res.ok){ var c=await caches.open(CACHE); c.put(req,res.clone()); } }catch(_){}
      return res;
    }catch(_){ return Response.error(); }
  })());
});
