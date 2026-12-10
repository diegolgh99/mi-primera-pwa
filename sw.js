// =====================================================
// SERVICE WORKER: el "mesero" que decide si trae los
// archivos de la caché (despensa) o de internet (cocina)
// =====================================================

// Nombre de la caché. Cada vez que cambies tu app, sube el número (v2, v3...)
// para que el navegador descargue la versión nueva.
const CACHE_NAME = 'mis-tareas-v2';

// Archivos que se guardan para que la app funcione sin internet
const ARCHIVOS = [
  './',
  './index.html',
  './manifest.json',
  './icons/icon-192.png',
  './icons/icon-512.png'
];

// 1. INSTALACIÓN: se ejecuta una sola vez. Guarda los archivos en la caché.
self.addEventListener('install', (event) => {
  event.waitUntil(
    caches.open(CACHE_NAME).then((cache) => cache.addAll(ARCHIVOS))
  );
  self.skipWaiting(); // activa esta versión de inmediato
});

// 2. ACTIVACIÓN: borra las cachés viejas de versiones anteriores.
self.addEventListener('activate', (event) => {
  event.waitUntil(
    caches.keys().then((nombres) =>
      Promise.all(
        nombres
          .filter((nombre) => nombre !== CACHE_NAME)
          .map((nombre) => caches.delete(nombre))
      )
    )
  );
  self.clients.claim();
});

// 3. FETCH: cada vez que la app pide un archivo, pasa por aquí.
// Estrategia "primero la caché": si está guardado lo entrega;
// si no, lo busca en internet.
self.addEventListener('fetch', (event) => {
  event.respondWith(
    caches.match(event.request).then((respuestaGuardada) => {
      return respuestaGuardada || fetch(event.request);
    })
  );
});
