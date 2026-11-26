// ============================================================
// MIRACULA — Configuración de Firebase & Cloud Firestore
// ============================================================

(function () {
  'use strict';

  const firebaseConfig = {
    apiKey: "AIzaSyDPFPnaebDxNVTNN_b7pHu_ShmiaNzu5Pw",
    authDomain: "miracula2026.firebaseapp.com",
    projectId: "miracula2026",
    storageBucket: "miracula2026.firebasestorage.app",
    messagingSenderId: "26267385304",
    appId: "1:26267385304:web:3389907591ce4113a086ad",
    measurementId: "G-89E6Q0RKKW"
  };

  window.MiraculaDB = {
    enabled: false,
    db: null,
    analytics: null
  };

  try {
    if (typeof firebase !== 'undefined') {
      if (!firebase.apps.length) {
        firebase.initializeApp(firebaseConfig);
      }
      window.MiraculaDB.db = firebase.firestore();
      window.MiraculaDB.enabled = true;

      // Analytics solo funciona sobre http/https
      if (location.protocol.startsWith('http') && typeof firebase.analytics === 'function') {
        window.MiraculaDB.analytics = firebase.analytics();
      }
    }
  } catch (err) {
    console.warn('Firebase no pudo inicializarse, usando modo local:', err);
  }
})();
