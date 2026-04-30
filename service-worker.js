const CACHE_NAME = "coffee-pwa-cache";

const urlsToCache = [

"/",
"index.html",
"style.css",
"app.js",
"offline.html"

];

self.addEventListener("install", event => {

event.waitUntil(

caches.open(CACHE_NAME)

.then(cache => cache.addAll(urlsToCache))

);

});

self.addEventListener("fetch", event => {

event.respondWith(

fetch(event.request)

.catch(() => caches.match("offline.html"))

);

});