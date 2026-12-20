// Cambia VERSION en cada publicación. Las copias de los gastos viven en IndexedDB.
const VERSION = 'cuentas-claras-v2.1.0';
const raiz = new URL('./', self.location.href);
const nombre = VERSION + ':' + raiz.pathname;
const opcionales = ['manifest.webmanifest', 'icons/icon-192.png', 'icons/icon-512.png',
  'icons/maskable-512.png', 'fonts/bricolage.woff2', 'fonts/hanken.woff2'];
const rutas = new Set(opcionales.map(f => new URL(f, raiz).pathname));
let ultimaPagina;

async function actualizar(cache, req) {
  const signal = typeof AbortSignal !== 'undefined' && AbortSignal.timeout ? AbortSignal.timeout(5000) : undefined;
  const r = await fetch(req, { cache: 'no-cache', signal });
  if (!r.ok || r.type !== 'basic' || r.redirected || !/^text\/html\b/i.test(r.headers.get('content-type') || ''))
    throw new Error('Página no disponible');
  const html = await r.clone().text();
  if (!html.includes('Cuentas Claras') || !html.includes('id="main"') || !html.includes('</html>'))
    throw new Error('Página incompleta');
  ultimaPagina = r.clone();
  await cache.put('index.html', r.clone()).catch(err=>{ if(req.mode!=='navigate') throw err; });
  return r;
}

self.addEventListener('install', e => {
  e.waitUntil((async () => {
    const cache = await caches.open(nombre);
    await actualizar(cache, new Request('index.html', { cache: 'reload' }));
    await Promise.allSettled(opcionales.map(f => cache.add(new Request(f, { cache: 'reload' }))));
    await self.skipWaiting();
  })());
});

self.addEventListener('activate', e => {
  e.waitUntil((async () => {
    const viejas = (await caches.keys()).filter(k => k !== nombre && k.startsWith('cuentas-claras-v') &&
      (k.endsWith(':' + raiz.pathname) || k === 'cuentas-claras-v1'));
    await Promise.all(viejas.map(k => caches.delete(k)));
    await self.clients.claim();
  })());
});

self.addEventListener('fetch', e => {
  const req = e.request, url = new URL(req.url);
  if (req.method !== 'GET' || url.origin !== raiz.origin) return;
  const pagina = req.mode === 'navigate' && (url.pathname === raiz.pathname || url.pathname === raiz.pathname + 'index.html');
  if (!pagina && (req.mode === 'navigate' || !rutas.has(url.pathname))) return;
  if (pagina) {
    // La red puede tardar incluso sin cambios. Mantener viva la actualización sin bloquear la vista.
    const cache = caches.open(nombre);
    const red = cache.then(c=>actualizar(c,req)).catch(()=>null);
    e.waitUntil(red.then(()=>{}));
    e.respondWith((async()=>{
      const copia=await cache.then(c=>c.match('index.html')).catch(()=>null) || ultimaPagina?.clone();
      if (copia && typeof setTimeout==='function') {
        const fresca=await Promise.race([red,new Promise(res=>setTimeout(()=>res(null),250))]);
        return fresca || copia;
      }
      return await red || copia || new Response('Conéctate para descargar Cuentas Claras.',{status:503});
    })());
    return;
  }
  e.respondWith((async () => {
    const cache = await caches.open(nombre);
    const copia = await cache.match(req, { ignoreSearch: true });
    if (copia) return copia;
    const r = await fetch(req);
    if (r.ok && r.type === 'basic' && !r.redirected) await cache.put(req, r.clone()).catch(() => {});
    return r;
  })());
});
