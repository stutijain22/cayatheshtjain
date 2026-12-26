import {
    createUserWithEmailAndPassword,
    signInWithEmailAndPassword,
    signInWithPopup,
    sendPasswordResetEmail,
    verifyPasswordResetCode,
    confirmPasswordReset,
    updateProfile,
    signOut,
    GoogleAuthProvider,
    OAuthProvider,
} from 'firebase/auth';
import { doc, getDoc, setDoc, updateDoc, serverTimestamp } from 'firebase/firestore';
import { auth, db } from './firebase';

/**
 * Firestore profile: users/{uid}
 *   name, email, phone, photoURL, provider, createdAt, lastLoginAt  — written by the user
 *   hasPurchased (bool), purchasedPlan, purchasedAt                 — ONLY server/admin can change
 *                                                                      (enforced in firestore.rules)
 */
const ensureUserProfile = async (user, extra = {}) => {
    try {
        await saveUserProfile(user, extra);
    } catch (err) {
        // Login worked but the profile could not be saved (e.g. Firestore database not created yet,
        // or rules not deployed). Sign out again so the user is not left half logged in.
        await signOut(auth).catch(() => {});
        throw err;
    }
};

const saveUserProfile = async (user, extra) => {
    const ref = doc(db, 'users', user.uid);
    const snap = await getDoc(ref);
    if (!snap.exists()) {
        await setDoc(ref, {
            uid: user.uid,
            name: extra.name || user.displayName || (user.email ? user.email.split('@')[0] : 'User'),
            email: user.email || null,
            phone: extra.phone || user.phoneNumber || null,
            photoURL: user.photoURL || null,
            provider: user.providerData[0]?.providerId || 'password',
            hasPurchased: false,
            purchasedPlan: null,
            purchasedAt: null,
            createdAt: serverTimestamp(),
            lastLoginAt: serverTimestamp(),
        });
    } else {
        await updateDoc(ref, { lastLoginAt: serverTimestamp() });
    }
};

export const signUpWithEmail = async ({ name, email, phone, password }) => {
    const { user } = await createUserWithEmailAndPassword(auth, email, password);
    await updateProfile(user, { displayName: name });
    await ensureUserProfile(user, { name, phone });
    return user;
};

export const signInWithEmail = async (email, password) => {
    const { user } = await signInWithEmailAndPassword(auth, email, password);
    await ensureUserProfile(user);
    return user;
};

export const signInWithGoogle = async () => {
    const provider = new GoogleAuthProvider();
    provider.setCustomParameters({ prompt: 'select_account' });
    const { user } = await signInWithPopup(auth, provider);
    await ensureUserProfile(user);
    return user;
};

export const signInWithApple = async () => {
    const provider = new OAuthProvider('apple.com');
    provider.addScope('email');
    provider.addScope('name');
    const { user } = await signInWithPopup(auth, provider);
    await ensureUserProfile(user);
    return user;
};

// Firebase's free plan can't point its reset email at this site, so the email is sent by our own
// API (kyc-api/netlify/functions/send-reset.mjs) from support@cayatheshtjain.com, linking to /reset-password.
// Without VITE_RESET_API_URL it falls back to Firebase's own email (which opens Firebase's default page).
const RESET_API_URL = import.meta.env.VITE_RESET_API_URL;
export const resetPassword = async (email) => {
    if (!RESET_API_URL) return sendPasswordResetEmail(auth, email, { url: `${window.location.origin}/auth` });
    const res = await fetch(RESET_API_URL, {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ email }),
    }).catch(() => null);
    if (!res) throw Object.assign(new Error('network'), { code: 'auth/network-request-failed' });
    if (!res.ok) {
        const data = await res.json().catch(() => ({}));
        if (data.reason) console.warn('Reset API reason:', data.reason);
        throw Object.assign(new Error(data.error || 'Request failed'), { code: res.status === 400 ? 'auth/invalid-email' : 'reset/unavailable' });
    }
};

// Reset page: check the link (returns the account's email), then save the new password.
export const checkResetCode = (oobCode) => verifyPasswordResetCode(auth, oobCode);
export const completePasswordReset = (oobCode, newPassword) => confirmPasswordReset(auth, oobCode, newPassword);

export const logout = () => signOut(auth);

// Turns Firebase error codes into messages users understand.
export const authErrorMessage = (err) => {
    switch (err?.code) {
        case 'auth/invalid-credential':
        case 'auth/wrong-password':
        case 'auth/user-not-found':
            return 'Incorrect email or password.';
        case 'auth/email-already-in-use':
            return 'An account with this email already exists. Please log in instead.';
        case 'auth/invalid-email':
            return 'Please enter a valid email address.';
        case 'auth/weak-password':
            return 'Password must be at least 6 characters.';
        case 'auth/expired-action-code':
            return 'This reset link has expired.';
        case 'auth/invalid-action-code':
            return 'This reset link is invalid or has already been used.';
        case 'auth/unauthorized-continue-uri':
            return 'This website domain is not authorised in Firebase yet.';
        case 'reset/unavailable':
            return 'Could not send the reset email right now. Please try again in a few minutes.';
        case 'auth/too-many-requests':
            return 'Too many attempts. Please wait a few minutes and try again.';
        case 'auth/popup-closed-by-user':
        case 'auth/cancelled-popup-request':
            return 'Sign-in was cancelled.';
        case 'auth/popup-blocked':
            return 'Your browser blocked the sign-in popup. Please allow popups for this site.';
        case 'auth/account-exists-with-different-credential':
            return 'This email is already registered with a different sign-in method. Please use that method.';
        case 'auth/operation-not-allowed':
            return 'This sign-in method is not enabled yet. Please try another option.';
        case 'auth/unauthorized-domain':
            return 'This website domain is not authorised for sign-in yet.';
        case 'auth/network-request-failed':
            return 'Network error. Please check your connection and try again.';
        // Firestore errors while saving the user profile after login
        case 'permission-denied':
        case 'failed-precondition':
        case 'unavailable':
        case 'not-found':
            return 'Signed in, but your account profile could not be saved. Please try again later or contact support.';
        default:
            return 'Something went wrong. Please try again.';
    }
};
