// Service worker do app EDEME (apucarana.edusan.com.br)
// Só existe para o navegador permitir instalar como app.
// Não guarda arquivos e não intercepta pedidos: o site funciona igual ao navegador.
self.addEventListener('install', function () { self.skipWaiting(); });
self.addEventListener('activate', function (e) { e.waitUntil(self.clients.claim()); });
