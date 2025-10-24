'use client';

import { useUser, useFirestore } from '@/firebase';
import { DashboardSidebar } from '@/components/dashboard/sidebar';
import { UserNav } from '@/components/user-nav';
import { motion } from 'framer-motion';
import { Skeleton } from '@/components/ui/skeleton';
import { useRouter, usePathname } from 'next/navigation';
import { useEffect, useState } from 'react';
import { doc, getDoc } from 'firebase/firestore';
import type { UserProfile } from '@/types';
import { useProfileStore } from '@/stores/profile-store';
import { useApplicationStore } from '@/stores/application-store';
import { useResumeStore } from '@/stores/resume-store';


export default function DashboardLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  const { user, isUserLoading } = useUser();
  const router = useRouter();
  const pathname = usePathname();
  const firestore = useFirestore();
  const { setProfile, profile } = useProfileStore();
  const { reset: resetApplicationStore, subscribeToApplications } = useApplicationStore();
  const { reset: resetResumeStore, subscribeToResume } = useResumeStore();
  const { reset: resetProfileStore } = useProfileStore();

  const [userProfile, setUserProfile] =  useState<UserProfile | null>(null);
  const [isProfileLoading, setIsProfileLoading] = useState(true);
  
  useEffect(() => {
    if (!isUserLoading && !user) {
      resetApplicationStore();
      resetResumeStore();
      resetProfileStore();
      router.push('/login');
    }
  }, [user, isUserLoading, router, resetApplicationStore, resetResumeStore, resetProfileStore]);

  useEffect(() => {
    if (user && firestore) {
      const userDocRef = doc(firestore, 'users', user.uid);
      setIsProfileLoading(true);
      getDoc(userDocRef).then(docSnap => {
        if (docSnap.exists()) {
          const profileData = { uid: docSnap.id, ...docSnap.data() } as UserProfile;
          setUserProfile(profileData);
          setProfile(profileData);
        }
        setIsProfileLoading(false);
      });
    }
  }, [user, firestore, setProfile]);

  useEffect(() => {
    if (user && profile && firestore) {
      // If the firebase user exists but the profile in the store is for a different user, reset stores.
      if (user.uid !== profile.uid) {
        resetApplicationStore();
        resetResumeStore();
      }
      
      const unsubResume = subscribeToResume(user.uid);
      const unsubApps = subscribeToApplications(user.uid, profile.role);

      return () => {
        unsubResume();
        unsubApps();
      }
    }
  }, [user, profile, subscribeToResume, subscribeToApplications, resetApplicationStore, resetResumeStore, firestore]);


  const loading = isUserLoading || isProfileLoading;

  if (loading) {
    return (
        <div className="flex min-h-screen w-full flex-col">
            <header className="sticky top-0 z-40 flex h-16 items-center justify-between border-b bg-card px-4 md:px-6">
                <Skeleton className="h-8 w-36" />
                <Skeleton className="h-8 w-8 rounded-full" />
            </header>
            <div className="flex flex-1">
                <aside className="hidden md:block w-64 border-r bg-card p-4">
                    <div className="flex flex-col gap-4">
                        <Skeleton className="h-8 w-full" />
                        <Skeleton className="h-8 w-full" />
                        <Skeleton className="h-8 w-full" />
                        <Skeleton className="h-8 w-full" />
                    </div>
                </aside>
                <main className="flex-1 p-6">
                    <Skeleton className="h-96 w-full" />
                </main>
            </div>
      </div>
    );
  }

  if (!user || !userProfile) {
    // AuthProvider should handle redirect, this is a fallback
    return null;
  }
  
  let role = userProfile.role;
  if (pathname.startsWith('/dashboard/hr')) role = 'hr';
  if (pathname.startsWith('/dashboard/admin')) role = 'admin';


  return (
    <div className="flex min-h-screen w-full flex-col">
      <div className="md:pl-64">
        <header className="sticky top-0 z-40 flex h-16 items-center justify-between border-b bg-card px-4 md:px-6">
          <div className="md:hidden">
            <DashboardSidebar role={role} />
          </div>
          <div className="flex-1 text-right">
            <UserNav />
          </div>
        </header>
        <main className="flex-1 p-4 md:p-6 lg:p-8">
            <motion.div
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.5 }}
            >
                {children}
            </motion.div>
        </main>
      </div>
      <div className="hidden md:block">
        <DashboardSidebar role={role} />
      </div>
    </div>
  );
}
