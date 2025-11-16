"use client";

import { onAuthStateChanged, signInAnonymously, User } from 'firebase/auth';
import { useEffect, useState } from 'react';
import { auth } from '../lib/firebase';

export const useAuth = () => {
  const [user, setUser] = useState<User | null>(null);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    const unsubscribe = onAuthStateChanged(auth, (currentUser) => {
      setUser(currentUser);
      setLoading(false);
    });

    if (auth.currentUser == null) {
      signInAnonymously(auth).catch(() => {
        // Ignore; hook will retry on next mount if needed.
      });
    }
    return () => unsubscribe();
  }, []);

  return { user, loading };
};
