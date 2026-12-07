import React, { createContext, useContext, useEffect, useState } from 'react';
import { onAuthStateChanged } from 'firebase/auth';
import { doc, onSnapshot } from 'firebase/firestore';
import { auth, db } from '../firebase';

const AuthContext = createContext({ user: null, profile: null, loading: true, hasPurchased: false });

// eslint-disable-next-line react-refresh/only-export-components
export const useAuth = () => useContext(AuthContext);

export const AuthProvider = ({ children }) => {
    const [user, setUser] = useState(null);
    const [profile, setProfile] = useState(null);
    const [loading, setLoading] = useState(true);

    useEffect(() => {
        let unsubProfile = () => {};
        const unsubAuth = onAuthStateChanged(auth, (firebaseUser) => {
            unsubProfile();
            setUser(firebaseUser);
            if (!firebaseUser) {
                setProfile(null);
                setLoading(false);
                return;
            }
            // Live profile: hasPurchased updates instantly when changed in Firebase / by payment
            unsubProfile = onSnapshot(
                doc(db, 'users', firebaseUser.uid),
                (snap) => {
                    setProfile(snap.exists() ? snap.data() : null);
                    setLoading(false);
                },
                (err) => {
                    console.error('Could not load user profile:', err);
                    setLoading(false);
                }
            );
        });
        return () => {
            unsubProfile();
            unsubAuth();
        };
    }, []);

    const displayName = profile?.name || user?.displayName || user?.email?.split('@')[0] || '';

    return (
        <AuthContext.Provider
            value={{
                user,
                profile,
                loading,
                displayName,
                hasPurchased: profile?.hasPurchased === true,
            }}
        >
            {children}
        </AuthContext.Provider>
    );
};
