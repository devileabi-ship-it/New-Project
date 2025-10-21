'use client';

import { useEffect, type ReactNode } from 'react';
import { onAuthStateChanged, User } from 'firebase/auth';
import { doc, getDoc } from 'firebase/firestore';
import { auth, db } from '@/lib/firebase';
import { useAuthStore } from '@/stores/auth-store';
import type { UserProfile } from '@/types';
import { usePathname, useRouter } from 'next/navigation';

const publicPaths = ['/', '/login', '/signup'];

export function AuthProvider({ children }: { children: ReactNode }) {
  const { setUser, setLoading, user } = useAuthStore();
  const router = useRouter();
  const pathname = usePathname();

  useEffect(() => {
    const unsubscribe = onAuthStateChanged(auth, async (firebaseUser: User | null) => {
      if (firebaseUser) {
        const userDocRef = doc(db, 'users', firebaseUser.uid);
        const userDoc = await getDoc(userDocRef);
        if (userDoc.exists()) {
          const userProfile = { uid: firebaseUser.uid, ...userDoc.data() } as UserProfile;
          setUser(userProfile);
        } else {
          // This case might happen if a user is created in Auth but not in Firestore
          // For now, we'll just sign them out.
          setUser(null);
          await auth.signOut();
        }
      } else {
        setUser(null);
      }
      setLoading(false);
    });

    return () => unsubscribe();
  }, [setUser, setLoading]);

  useEffect(() => {
    const isPublicPath = publicPaths.includes(pathname);
    const isAuthPath = pathname.startsWith('/login') || pathname.startsWith('/signup');

    if (!useAuthStore.getState().loading) {
      const currentUser = useAuthStore.getState().user;
      if (currentUser && isAuthPath) {
        // If user is logged in and tries to access login/signup, redirect
        switch (currentUser.role) {
          case 'admin':
            router.push('/dashboard/admin');
            break;
          case 'hr':
            router.push('/dashboard/hr');
            break;
          default:
            router.push('/dashboard');
        }
      } else if (!currentUser && !isPublicPath) {
        // If user is not logged in and tries to access a protected page
        router.push('/login');
      }
    }
  }, [pathname, router, user]);

  return <>{children}</>;
}
