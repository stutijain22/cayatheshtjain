importScripts('https://www.gstatic.com/firebasejs/9.0.0/firebase-app-compat.js');
importScripts('https://www.gstatic.com/firebasejs/9.0.0/firebase-messaging-compat.js');

// Must match src/firebase-config.js (project: cayatheshtjain)
const firebaseConfig = {
    apiKey: "AIzaSyCOKPYNSYvqj-V2Fn5haB5b7LV3dmegVG0",
    authDomain: "cayatheshtjain.firebaseapp.com",
    projectId: "cayatheshtjain",
    storageBucket: "cayatheshtjain.firebasestorage.app",
    messagingSenderId: "988588902431",
    appId: "1:988588902431:web:691b3883bfa4702fd0ed2a",
};

firebase.initializeApp(firebaseConfig);
const messaging = firebase.messaging();

messaging.onBackgroundMessage((payload) => {
    console.log('[firebase-messaging-sw.js] Received background message ', payload);
    const notificationTitle = payload.notification.title;
    const notificationOptions = {
        body: payload.notification.body,
        icon: '/logo192.png'
    };

    self.registration.showNotification(notificationTitle, notificationOptions);
});
