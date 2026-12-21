// Firebase project: cayatheshtjain (Firebase console → Project settings → General → Your apps)
// These are public client keys — safe to ship in frontend code. Access is controlled by
// firestore.rules and the Cloud Functions, not by keeping these secret.
// Firebase itself is initialised once in ./firebase.js — don't call initializeApp here.
// export const firebaseConfig = {
//     apiKey: "AIzaSyCOKPYNSYvqj-V2Fn5haB5b7LV3dmegVG0",
//     authDomain: "cayatheshtjain.firebaseapp.com",
//     projectId: "cayatheshtjain",
//     storageBucket: "cayatheshtjain.firebasestorage.app",
//     messagingSenderId: "988588902431",
//     appId: "1:988588902431:web:691b3883bfa4702fd0ed2a",
//     measurementId: "G-7J24R5ZDRG"
// };

export const firebaseConfig = {
  apiKey: "AIzaSyCYMTjkwvwLCnmV35cbOwXzRwVFXYmM64g",
  authDomain: "cayatheshtjain-7e64b.firebaseapp.com",
  projectId: "cayatheshtjain-7e64b",
  storageBucket: "cayatheshtjain-7e64b.firebasestorage.app",
  messagingSenderId: "563214496529",
  appId: "1:563214496529:web:68913aa7ee218e3e75d2b0"
};

// Web Push key for notifications:
// Firebase console → Project settings → Cloud Messaging → Web Push certificates → Generate key pair
// Paste the "Key pair" value here. Push notifications stay off until it is set.
export const VAPID_KEY = "BJydV3dNIwdELc44nP3jCFeuGO8qpxrQo9qbj27-Pq3I2GKt8xPrg2aL4YCQVsjUiHqE2euJnp9JtGCXadY3o3Y";
