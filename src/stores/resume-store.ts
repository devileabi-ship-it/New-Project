import { create } from 'zustand';
import { persist } from 'zustand/middleware';
import type { ParseResumeOutput } from '@/ai/flows/parse-resume';

interface ResumeState {
  analysisResult: ParseResumeOutput | null;
  setAnalysisResult: (result: ParseResumeOutput | null) => void;
  reset: () => void;
}

const initialState = {
    analysisResult: null,
}

export const useResumeStore = create<ResumeState>()(
  persist(
    (set) => ({
      ...initialState,
      setAnalysisResult: (result) => set({ analysisResult: result }),
      reset: () => set(initialState),
    }),
    {
      name: 'resume-analysis-storage', // name of the item in the storage (must be unique)
    }
  )
);
