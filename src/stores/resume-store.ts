import { create } from 'zustand';
import { persist } from 'zustand/middleware';
import type { ParseResumeOutput } from '@/ai/flows/parse-resume';

interface ResumeState {
  analysisResult: ParseResumeOutput | null;
  setAnalysisResult: (result: ParseResumeOutput | null) => void;
}

export const useResumeStore = create<ResumeState>()(
  persist(
    (set) => ({
      analysisResult: null,
      setAnalysisResult: (result) => set({ analysisResult: result }),
    }),
    {
      name: 'resume-analysis-storage', // name of the item in the storage (must be unique)
    }
  )
);
