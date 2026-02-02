import { auth } from '@/services/firebase';
import {
    signOut as firebaseSignOut,
    GoogleAuthProvider,
    onAuthStateChanged,
    signInAnonymously,
    signInWithPopup,
    User
} from 'firebase/auth';
import { useEffect, useState } from 'react';
import { Platform } from 'react-native';

export function useAuth() {
    const [user, setUser] = useState<User | null>(null);
    const [loading, setLoading] = useState(true);

    useEffect(() => {
        const unsubscribe = onAuthStateChanged(auth, async (u) => {
            if (u) {
                setUser(u);
                setLoading(false);
            } else {
                // Best Practice: Sign in anonymously if no user exists
                // This ensures we always have a UID for syncing progress
                try {
                    await signInAnonymously(auth);
                } catch (error) {
                    console.error("Anonymous Sign-In Error:", error);
                    setLoading(false);
                }
            }
        });
        return unsubscribe;
    }, []);

    const signInWithGoogle = async () => {
        if (Platform.OS === 'web') {
            try {
                const provider = new GoogleAuthProvider();
                await signInWithPopup(auth, provider);
            } catch (error) {
                console.error("Google Sign-In Error:", error);
            }
        } else {
            console.warn("Google Sign-In on Native requires Expo Auth config.");
        }
    };

    const signOut = async () => {
        try {
            await firebaseSignOut(auth);
        } catch (error) {
            console.error("Sign-Out Error:", error);
        }
    };

    return { user, loading, signInWithGoogle, signOut };
}
