import { initializeApp } from 'firebase/app';
import { getMessaging, getToken, onMessage, isSupported } from 'firebase/messaging';
import { firebaseConfig, VAPID_KEY } from './firebase-config';

const app = initializeApp(firebaseConfig);

// Push messaging is not available everywhere (e.g. Safari on iPhone outside a home-screen app, or the
// build step that pre-renders pages). Start it only where it is supported, so it can never crash the site.
let messagingPromise;
const getMessagingSafe = () => {
    if (!messagingPromise) {
        messagingPromise = (typeof window === 'undefined' ? Promise.resolve(false) : isSupported())
            .then((ok) => (ok ? getMessaging(app) : null))
            .catch(() => null);
    }
    return messagingPromise;
};

export const requestForToken = () => {
    return getMessagingSafe()
        .then((messaging) => (messaging ? getToken(messaging, { vapidKey: VAPID_KEY }) : null))
        .then((currentToken) => {
            if (currentToken) {
                console.log('Current token for client: ', currentToken);
                // Track the token or send to your server
                return currentToken;
            } else {
                console.log('No registration token available. Request permission to generate one.');
            }
        })
        .catch((err) => {
            console.log('An error occurred while retrieving token. ', err);
        });
};

export const onMessageListener = () =>
    new Promise((resolve) => {
        getMessagingSafe().then((messaging) => {
            if (!messaging) return;
            onMessage(messaging, (payload) => {
                console.log('Message received: ', payload);
                resolve(payload);
            });
        });
    });
