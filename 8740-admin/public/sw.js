// Navigation fallback only. Never cache admin pages, API responses or attachments.
self.addEventListener('install', event => event.waitUntil(self.skipWaiting()));
self.addEventListener('activate', event => event.waitUntil(self.clients.claim()));
self.addEventListener('fetch', event => {
  const request = event.request;
  if (request.mode !== 'navigate' || new URL(request.url).origin !== self.location.origin) return;
  event.respondWith(fetch(request).catch(() => new Response(
    '<!doctype html><html lang="en"><meta name="viewport" content="width=device-width,initial-scale=1"><title>ROCKET UP - Offline</title><body style="font-family:system-ui;background:#f6f8f7;color:#17221e;padding:30px"><h1>ROCKET UP</h1><p>Internet connection nahi hai. Connect karke dobara try karein.</p><button onclick="location.reload()">Try again</button></body></html>',
    {status:503, headers:{'Content-Type':'text/html; charset=utf-8','Cache-Control':'no-store'}}
  )));
});
