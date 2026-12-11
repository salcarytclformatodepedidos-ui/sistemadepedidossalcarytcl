const CACHE_NAME = 'tcl-pedidos-v1';
// Agrega aquí todos tus archivos HTML, CSS, JS e imágenes de la interfaz
const ASSETS_TO_CACHE = [
  '/',
  '/index.html',
  '/css/styles.css', // Cambia por la ruta real de tu diseño
  '/js/app.js',      // Cambia por la ruta de tu lógica
  '/icons/icon-192x192.png'
];

// Instalar el Service Worker y guardar la interfaz en caché
self.addEventListener('install', (event) => {
  event.waitUntil(
    caches.open(CACHE_NAME).then((cache) => {
      return cache.addAll(ASSETS_TO_CACHE);
    })
  );
});

// Activar y limpiar cachés antiguas
self.addEventListener('activate', (event) => {
  event.waitUntil(
    caches.keys().then((cacheNames) => {
      return Promise.all(
        cacheNames.map((cache) => {
          if (cache !== CACHE_NAME) {
            return caches.delete(cache);
          }
        })
      );
    })
  );
});

// Estrategia: Cache First (Carga rápido de caché, si no está va a internet)
// Ideal para que la app abra rápido en zonas con mala señal
self.addEventListener('fetch', (event) => {
  event.respondWith(
    caches.match(event.request).then((cachedResponse) => {
      return cachedResponse || fetch(event.request);
    })
  );
});
