/* Service worker : l'application fonctionne hors ligne une fois chargée. */
var CACHE='mbamakoue-v11';
var FILES=['./','index.html','css/logo.css','css/base.css','css/ecran-large-bulletin.css','css/ajouts.css','css/print.css','js/app.js','js/extras.js','js/fichiers.js','js/ecole.js','manifest.json','assets/icon-192.png','assets/icon-512.png'];
self.addEventListener('install',function(e){e.waitUntil(caches.open(CACHE).then(function(c){return c.addAll(FILES)}).then(function(){return self.skipWaiting()}))});
self.addEventListener('activate',function(e){e.waitUntil(caches.keys().then(function(k){return Promise.all(k.filter(function(x){return x!==CACHE}).map(function(x){return caches.delete(x)}))}).then(function(){return self.clients.claim()}))});
self.addEventListener('fetch',function(e){
  if(e.request.method!=='GET')return;
  var u=new URL(e.request.url);
  if(u.hostname==='cdnjs.cloudflare.com'){ // bibliothèques du lecteur de documents : en cache après la 1re lecture
    e.respondWith(caches.match(e.request).then(function(m){return m||fetch(e.request).then(function(r){var c=r.clone();caches.open(CACHE).then(function(x){x.put(e.request,c)});return r})}));return}
  if(u.origin!==location.origin)return; // polices Google : réseau normal
  e.respondWith(fetch(e.request).then(function(r){var c=r.clone();caches.open(CACHE).then(function(x){x.put(e.request,c)});return r}).catch(function(){return caches.match(e.request).then(function(m){return m||caches.match('index.html')})}));
});
