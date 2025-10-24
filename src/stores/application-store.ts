import { create } from 'zustand';
import type { Application, ApplicationStatus } from '@/types';
import { collection, doc, addDoc, updateDoc, onSnapshot, Unsubscribe, query, where } from 'firebase/firestore';
import { db } from '@/lib/firebase';

interface ApplicationState {
  applications: Application[];
  isLoading: boolean;
  subscribeToApplications: (userId: string, role: 'candidate' | 'hr') => Unsubscribe;
  addApplication: (application: Omit<Application, 'id'>) => Promise<void>;
  updateApplicationStatus: (applicationId: string, status: ApplicationStatus) => Promise<void>;
  reset: () => void;
}

const initialState = {
  applications: [],
  isLoading: true,
};

export const useApplicationStore = create<ApplicationState>((set) => ({
  ...initialState,
  subscribeToApplications: (userId, role) => {
    set({ isLoading: true });
    const collRef = collection(db, 'applications');
    const q = role === 'candidate' 
      ? query(collRef, where('candidateId', '==', userId))
      // In a real app, HR might see applications for jobs they posted, etc.
      // For now, we show all applications to HR users for simplicity.
      : query(collRef);

    const unsubscribe = onSnapshot(q, (querySnapshot) => {
      const applications = querySnapshot.docs.map(doc => ({ id: doc.id, ...doc.data() } as Application));
      set({ applications, isLoading: false });
    }, (error) => {
      console.error("Failed to subscribe to applications:", error);
      set({ isLoading: false });
    });
    return unsubscribe;
  },
  addApplication: async (application) => {
    const collRef = collection(db, 'applications');
    await addDoc(collRef, application);
    // State is updated via the snapshot listener
  },
  updateApplicationStatus: async (applicationId, status) => {
    const docRef = doc(db, 'applications', applicationId);
    await updateDoc(docRef, { status });
    // State is updated via the snapshot listener
  },
  reset: () => set(initialState),
}));