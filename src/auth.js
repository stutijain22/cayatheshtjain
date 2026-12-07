import {
    createUserWithEmailAndPassword,
    signInWithEmailAndPassword,
    signInWithPopup,
    sendPasswordResetEmail,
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

export const resetPassword = (email) => sendPasswordResetEmail(auth, email);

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
