import { create } from 'zustand';
import type { ParseResumeOutput } from '@/ai/flows/parse-resume';
import { doc, setDoc, onSnapshot, Unsubscribe } from 'firebase/firestore';
import { db } from '@/lib/firebase';
import { errorEmitter } from '@/firebase/error-emitter';
import { FirestorePermissionError } from '@/firebase/errors';

interface ResumeState {
  analysisResult: ParseResumeOutput | null;
  isLoading: boolean;
  subscribeToResume: (userId: string) => Unsubscribe;
  setAnalysisResult: (userId: string, result: ParseResumeOutput | null) => Promise<void>;
  reset: () => void;
}

const initialState = {
  analysisResult: null,
  isLoading: true,
};

export const useResumeStore = create<ResumeState>((set, get) => ({
  ...initialState,
  subscribeToResume: (userId) => {
    set({ isLoading: true });
    const docRef = doc(db, 'resumes', userId);
    const unsubscribe = onSnapshot(docRef, (docSnap) => {
      if (docSnap.exists()) {
        set({ analysisResult: docSnap.data() as ParseResumeOutput, isLoading: false });
      } else {
        set({ analysisResult: null, isLoading: false });
      }
    }, (error) => {
      const contextualError = new FirestorePermissionError({
        path: `resumes/${userId}`,
        operation: 'get',
      });
      errorEmitter.emit('permission-error', contextualError);
      set({ isLoading: false, analysisResult: null });
    });
    return unsubscribe;
  },
  setAnalysisResult: async (userId, result) => {
    if (result) {
      const docRef = doc(db, 'resumes', userId);
      setDoc(docRef, result).catch(error => {
        const contextualError = new FirestorePermissionError({
          path: `resumes/${userId}`,
          operation: 'write',
          requestResourceData: result,
        });
        errorEmitter.emit('permission-error', contextualError);
      });
    }
  },
  reset: () => {
    set(initialState);
  },
}));
