const C='mp-v19',CDNJS='https://cdnjs.cloudflare.com/ajax/libs/',FB='https://www.gstatic.com/firebasejs/10.12.2/firebase-';
const APP=['./','index.html','manifest.json','icon-192.png','icon-512.png','latar-safinah.jpg','latar-belakang.jpg'];
const LIB=[CDNJS+'html2canvas/1.4.1/html2canvas.min.js',CDNJS+'jspdf/2.5.1/jspdf.umd.min.js',CDNJS+'pdf.js/3.11.174/pdf.min.js',CDNJS+'pdf.js/3.11.174/pdf.worker.min.js',
 FB+'app.js',FB+'auth.js',FB+'firestore-lite.js',
 'https://fonts.googleapis.com/css2?family=Amiri:wght@400;700&family=Noto+Naskh+Arabic:wght@400;600&display=swap'];
self.addEventListener('install',e=>e.waitUntil(caches.open(C).then(async c=>{await c.addAll(APP);await Promise.allSettled(LIB.map(u=>c.add(u)))}).then(()=>self.skipWaiting())));
self.addEventListener('activate',e=>e.waitUntil(caches.keys().then(k=>Promise.all(k.filter(n=>n.startsWith('mp-')&&n!==C).map(n=>caches.delete(n)))).then(()=>self.clients.claim())));
self.addEventListener('fetch',e=>{
 const r=e.request;if(r.method!=='GET')return;
 const u=new URL(r.url),own=u.origin===location.origin;
 const lib=['cdnjs.cloudflare.com','cdn.jsdelivr.net','www.gstatic.com','fonts.googleapis.com','fonts.gstatic.com'].includes(u.hostname);
 if(!own&&!lib)return;
 const put=res=>{if(res.ok||res.type==='opaque'){const copy=res.clone();caches.open(C).then(c=>c.put(r,copy))}return res};
 /* file aplikasi: ambil yang terbaru, pakai simpanan bila offline; pustaka: pakai simpanan dulu */
 e.respondWith(own?fetch(r,{cache:'no-cache'}).then(put).catch(()=>caches.match(r,{ignoreSearch:true})):caches.match(r).then(m=>m||fetch(r).then(put)));
});
