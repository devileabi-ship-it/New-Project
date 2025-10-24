import { create } from 'zustand';
import type { Application, ApplicationStatus, UserRole } from '@/types';
import { collection, doc, addDoc, updateDoc, onSnapshot, Unsubscribe, query, where } from 'firebase/firestore';
import { db } from '@/lib/firebase';
import { errorEmitter } from '@/firebase/error-emitter';
import { FirestorePermissionError } from '@/firebase/errors';

interface ApplicationState {
  applications: Application[];
  isLoading: boolean;
  subscribeToApplications: (userId: string, role: UserRole) => Unsubscribe;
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
      const contextualError = new FirestorePermissionError({
        path: `applications where candidateId == ${userId}`,
        operation: 'list',
      });
      errorEmitter.emit('permission-error', contextualError);
      set({ isLoading: false, applications: [] });
    });
    return unsubscribe;
  },
  addApplication: async (application) => {
    const collRef = collection(db, 'applications');
    addDoc(collRef, application).catch(error => {
      const contextualError = new FirestorePermissionError({
        path: 'applications',
        operation: 'create',
        requestResourceData: application,
      });
      errorEmitter.emit('permission-error', contextualError);
    });
  },
  updateApplicationStatus: async (applicationId, status) => {
    const docRef = doc(db, 'applications', applicationId);
    const statusUpdate = { status };
    updateDoc(docRef, statusUpdate).catch(error => {
       const contextualError = new FirestorePermissionError({
        path: `applications/${applicationId}`,
        operation: 'update',
        requestResourceData: statusUpdate,
      });
      errorEmitter.emit('permission-error', contextualError);
    });
  },
  reset: () => set(initialState),
}));
