import { create } from 'zustand';
import { persist } from 'zustand/middleware';
import type { Application } from '@/types';

interface ApplicationState {
  applications: Application[];
  addApplication: (application: Application) => void;
}

export const useApplicationStore = create<ApplicationState>()(
  persist(
    (set) => ({
      applications: [],
      addApplication: (application) =>
        set((state) => ({ applications: [...state.applications, application] })),
    }),
    {
      name: 'application-storage',
    }
  )
);
