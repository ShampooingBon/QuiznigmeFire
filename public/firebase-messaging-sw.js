/* Service worker des notifications (Firebase Cloud Messaging) : reçoit les notifications lorsque l'application est fermée.
   La configuration PUBLIQUE du SDK Web arrive dans l'adresse du worker (?c=...). Aucune clé privée ici. */
importScripts('https://www.gstatic.com/firebasejs/11.0.2/firebase-app-compat.js');
importScripts('https://www.gstatic.com/firebasejs/11.0.2/firebase-messaging-compat.js');

try {
  const cfg = JSON.parse(decodeURIComponent(new URL(self.location.href).searchParams.get('c') || '{}'));
  if (cfg.apiKey && cfg.projectId && cfg.appId && cfg.messagingSenderId) {
    firebase.initializeApp(cfg);
    const messaging = firebase.messaging();
    // Les messages « notification » sont affichés automatiquement par le navigateur ; ceci couvre les messages « data ».
    messaging.onBackgroundMessage((p) => {
      if (p.notification) return;
      self.registration.showNotification((p.data && p.data.title) || 'Quiznigme Fire 🔥',
        { body: (p.data && p.data.body) || 'Ne laisse pas tes Fire s’éteindre ! 🔥 C’est l’heure de ta leçon du jour.', icon: '/favicon.png' });
    });
  }
} catch (e) { /* configuration absente : rien à faire */ }

self.addEventListener('notificationclick', (event) => {
  event.notification.close();
  event.waitUntil(clients.matchAll({ type: 'window', includeUncontrolled: true }).then((list) => {
    for (const c of list) if ('focus' in c) return c.focus();
    return clients.openWindow('/');
  }));
});
