// Firebase project: cayatheshtjain (Firebase console → Project settings → General → Your apps)
// These are public client keys — safe to ship in frontend code. Access is controlled by
// firestore.rules and the Cloud Functions, not by keeping these secret.
// Firebase itself is initialised once in ./firebase.js — don't call initializeApp here.
export const firebaseConfig = {
    apiKey: "AIzaSyCOKPYNSYvqj-V2Fn5haB5b7LV3dmegVG0",
    authDomain: "cayatheshtjain.firebaseapp.com",
    projectId: "cayatheshtjain",
    storageBucket: "cayatheshtjain.firebasestorage.app",
    messagingSenderId: "988588902431",
    appId: "1:988588902431:web:691b3883bfa4702fd0ed2a",
    measurementId: "G-7J24R5ZDRG"
};

// Web Push key for notifications:
// Firebase console → Project settings → Cloud Messaging → Web Push certificates → Generate key pair
// Paste the "Key pair" value here. Push notifications stay off until it is set.
export const VAPID_KEY = "BNx8RR3up78OQUX_JpWBn9KoLumGGANY1oDiv7sbb-N7xHdKSfuIL8Zk-g5MTd9XZrOht2byahGzlYRwy29b12c";
