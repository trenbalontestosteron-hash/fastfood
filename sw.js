const V='ff-v5',SHELL=['./','index.html','manifest.webmanifest','icon-192.png','icon-512.png'];
const FB=['https://www.gstatic.com/firebasejs/10.12.2/firebase-app.js','https://www.gstatic.com/firebasejs/10.12.2/firebase-auth.js','https://www.gstatic.com/firebasejs/10.12.2/firebase-firestore.js'];
self.addEventListener('install',e=>{e.waitUntil(caches.open(V).then(c=>Promise.all([c.addAll(SHELL),...FB.map(u=>c.add(u).catch(()=>{}))])).then(()=>self.skipWaiting()))});
self.addEventListener('activate',e=>{e.waitUntil(caches.keys().then(k=>Promise.all(k.filter(x=>x!==V).map(x=>caches.delete(x)))).then(()=>self.clients.claim()))});
self.addEventListener('fetch',e=>{
 const r=e.request,u=new URL(r.url);
 if(r.method!=='GET')return;
 if(u.origin===location.origin&&r.mode==='navigate'){
  e.respondWith((async()=>{const c=await caches.open(V);const m=(await c.match(r,{ignoreSearch:true}))||(await c.match('index.html'));
   const net=fetch(r).then(x=>{if(x.ok)c.put(r,x.clone());return x});
   if(!m)return net;
   return Promise.race([net,new Promise(res=>setTimeout(()=>res(m),2500))]).catch(()=>m)})());
  return;
 }
 if(u.origin===location.origin){
  e.respondWith(caches.open(V).then(c=>c.match(r,{ignoreSearch:true}).then(m=>{
   const f=fetch(r).then(x=>{if(x.ok)c.put(r,x.clone());return x}).catch(()=>m||c.match('index.html'));
   return m||f;
  })));
  return;
 }
 if(u.hostname==='www.gstatic.com'&&u.pathname.includes('/firebasejs/')){
  e.respondWith(caches.match(r).then(m=>m||fetch(r).then(x=>{if(x.ok){const c=x.clone();caches.open(V).then(k=>k.put(r,c))}return x})));
 }
});
