import { create } from 'zustand';
import { persist } from 'zustand/middleware';
import type { Application, ApplicationStatus } from '@/types';

interface ApplicationState {
  applications: Application[];
  addApplication: (application: Application) => void;
  updateApplicationStatus: (applicationId: string, status: ApplicationStatus) => void;
}

export const useApplicationStore = create<ApplicationState>()(
  persist(
    (set) => ({
      applications: [],
      addApplication: (application) =>
        set((state) => ({ applications: [...state.applications, application] })),
      updateApplicationStatus: (applicationId, status) =>
        set((state) => ({
          applications: state.applications.map((app) =>
            app.id === applicationId ? { ...app, status } : app
          ),
        })),
    }),
    {
      name: 'application-storage',
    }
  )
);
