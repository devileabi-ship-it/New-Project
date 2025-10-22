'use client';

import { useFirebase } from '@/firebase/provider';
import type { User } from 'firebase/auth';

/**
 * Describes the authentication state of the user.
 */
export interface UserHookResult {
  /** The authenticated user object, or null if not authenticated. */
  user: User | null;
  /** True while the initial authentication check is in progress. */
  isUserLoading: boolean;
  /** An error object if the auth state listener failed. */
  userError: Error | null;
}

/**
 * Hook for accessing the authenticated user's state.
 *
 * This provides the User object, loading status, and any auth errors,
 * abstracting away the direct context usage for cleaner component code.
 *
 * @returns {UserHookResult} An object containing the user's authentication state.
 */
export function useUser(): UserHookResult {
  // Leverages the main useFirebase hook to get user-related state from the context.
  const { user, isUserLoading, userError } = useFirebase();
  return { user, isUserLoading, userError };
}
