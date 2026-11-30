"use strict"

// Every site hosted at GitHub Pages under your GitHub account share the same origin, and the cache storage is one per origin. That means: The cache name for every site must always have a distinctive prefix before the version number ("my-gh-site-A-1.0.0"), such  that a service worker won't delete the cache of another one of your GitHub Pages by accident.

const CACHE_PREFIX = "doctrina-catolica"
const CURRENT_CACHE = `${CACHE_PREFIX}-1.0.0`

// In development, sw_scope is: http://localhost:4000/doctrina-catolica/
// In production, sw_scope is: https://materialknight.github.io/doctrina-catolica/

const sw_scope = self.registration.scope

// The service worker should not be cached!

const CORE_ASSETS = [
   sw_scope,
   sw_scope.concat("info"),
   sw_scope.concat("manifest.json"),
   sw_scope.concat("assets/main.css"),
   sw_scope.concat("assets/minima-social-icons.svg"),
   sw_scope.concat("assets/css/custom.css"),
   sw_scope.concat("assets/images/favicon.png"),
   sw_scope.concat("assets/images/icon_chrome.png"),
   sw_scope.concat("assets/images/icon_edge.png"),
   sw_scope.concat("assets/images/QR_BTC.jpeg"),
   sw_scope.concat("assets/js/bible-toc.js"),
   sw_scope.concat("assets/js/font.js"),
   sw_scope.concat("assets/js/index.js"),
   sw_scope.concat("assets/js/toc.js")
]

self.addEventListener("install", cache_Core_Assets)
self.addEventListener("activate", delete_Previous_Cache)
self.addEventListener("fetch", network_First)

// Functions:

function cache_Core_Assets(install_Ev) {

   skipWaiting()

   install_Ev.waitUntil(

      caches
         .open(CURRENT_CACHE)
         .then(cache => cache.addAll(CORE_ASSETS))
         .then(() => console.log("Core assets installed successfully!"))
         .catch(err => console.error(err))
   )
}

function delete_Previous_Cache(activate_Ev) {

   activate_Ev.waitUntil(

      caches
         .keys()
         .then(keys => {

            const pending_Deletions = keys
               .filter(key => key.startsWith(CACHE_PREFIX) && key !== CURRENT_CACHE)
               .map(key => caches.delete(key))

            return Promise.all(pending_Deletions)
         })
         .then(() => clients.claim())
   )
}

function network_First(fetch_Ev) {

   if (fetch_Ev.request.method !== "GET")
   {
      return // Let the browser handle non-GET requests.
   }

   const response_Promise = fetch(fetch_Ev.request)
      .then(network_Response => {

         if (network_Response.ok) // Avoid caching 404 responses.
         {
            const response_Clone = network_Response.clone()

            const caching = caches
               .open(CURRENT_CACHE)
               .then(cache => cache.put(fetch_Ev.request, response_Clone))

            fetch_Ev.waitUntil(caching)
         }

         return network_Response
      })
      .catch(() => {

         console.warn(`Could not fetch ${fetch_Ev.request.url} from the network, retrieving from cache.`)

         return caches
            .open(CURRENT_CACHE)
            .then(cache => cache.match(fetch_Ev.request))
      })

   fetch_Ev.respondWith(response_Promise)
}
