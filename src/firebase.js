import { initializeApp } from 'firebase/app';
import { getMessaging, getToken, onMessage } from 'firebase/messaging';
import { getFunctions, connectFunctionsEmulator } from 'firebase/functions';
import { getAuth, connectAuthEmulator } from 'firebase/auth';
import { getFirestore, connectFirestoreEmulator } from 'firebase/firestore';
import { firebaseConfig, VAPID_KEY } from './firebase-config';

// Local testing (`npm run emulators` + `npm run dev:kyc`) runs everything against the
// offline "demo-kyc" project on this machine, so nothing touches the real Firebase project.
const useEmulator = import.meta.env.VITE_USE_FIREBASE_EMULATOR === 'true';

const app = initializeApp(useEmulator ? { ...firebaseConfig, projectId: 'demo-kyc' } : firebaseConfig);
const messaging = getMessaging(app);

export const auth = getAuth(app);
export const db = getFirestore(app);
// Cloud Functions (same region as functions/index.js)
export const functions = getFunctions(app, 'asia-south1');

if (useEmulator) {
    connectAuthEmulator(auth, 'http://127.0.0.1:9099', { disableWarnings: true });
    connectFirestoreEmulator(db, '127.0.0.1', 8080);
    connectFunctionsEmulator(functions, '127.0.0.1', 5001);
}

export const requestForToken = () => {
    if (!VAPID_KEY) {
        console.info('Push notifications disabled: set VAPID_KEY in src/firebase-config.js');
        return Promise.resolve(null);
    }
    return getToken(messaging, { vapidKey: VAPID_KEY })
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
