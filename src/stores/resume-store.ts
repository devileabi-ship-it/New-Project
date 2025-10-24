import { create } from 'zustand';
import type { ParseResumeOutput } from '@/ai/flows/parse-resume';
import { doc, setDoc, onSnapshot, Unsubscribe } from 'firebase/firestore';
import { db } from '@/lib/firebase';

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
      console.error("Failed to subscribe to resume:", error);
      set({ isLoading: false });
    });
    return unsubscribe;
  },
  setAnalysisResult: async (userId, result) => {
    if (result) {
      const docRef = doc(db, 'resumes', userId);
      await setDoc(docRef, result);
    }
    // State will be updated by the onSnapshot listener
  },
  reset: () => {
    set(initialState);
  },
}));