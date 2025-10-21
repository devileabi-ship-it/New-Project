
'use server';

import { z } from 'zod';
import { auth, db } from '@/lib/firebase';
import { createUserWithEmailAndPassword, signInWithEmailAndPassword, updateProfile } from 'firebase/auth';
import { doc, getDoc, setDoc } from 'firebase/firestore';
import type { UserProfile, UserRole } from '@/types';


const loginSchema = z.object({
  email: z.string().email(),
  password: z.string(),
});

export async function signInWithEmail(values: z.infer<typeof loginSchema>): Promise<{ error?: string; role?: UserRole }> {
    try {
        const validated = loginSchema.parse(values);
        
        // The client SDK handles auth state, so we just need to call it.
        // The AuthProvider on the client will pick up the new auth state.
        const userCredential = await signInWithEmailAndPassword(auth, validated.email, validated.password);
        const user = userCredential.user;

        if (user) {
            const userDocRef = doc(db, 'users', user.uid);
            const userDoc = await getDoc(userDocRef);
            if (userDoc.exists()) {
                return { role: (userDoc.data() as UserProfile).role };
            }
        }
        return { error: 'User profile not found.' };

    } catch (error: any) {
        if (error instanceof z.ZodError) {
            return { error: 'Invalid input data.' };
        }
        // Map Firebase auth errors to user-friendly messages
        switch (error.code) {
            case 'auth/user-not-found':
            case 'auth/wrong-password':
            case 'auth/invalid-credential':
                return { error: 'Invalid email or password.' };
            default:
                console.error("Firebase SignIn Error:", error);
                return { error: 'An unexpected error occurred.' };
        }
    }
}


const signupSchema = z.object({
    name: z.string().min(2),
    email: z.string().email(),
    password: z.string().min(8),
});

export async function signUpWithEmail(values: z.infer<typeof signupSchema>): Promise<{ error?: string; success?: boolean }> {
    try {
        const validated = signupSchema.parse(values);

        const userCredential = await createUserWithEmailAndPassword(auth, validated.email, validated.password);
        const user = userCredential.user;

        if (user) {
            // Update the user's profile with their name
            await updateProfile(user, { displayName: validated.name });

            const userProfile: UserProfile = {
                uid: user.uid,
                email: user.email,
                name: validated.name,
                role: 'candidate',
                isDisabled: false,
            };

            // Create the user document in Firestore
            await setDoc(doc(db, 'users', user.uid), userProfile);
            
            return { success: true };
        }
        return { error: 'Failed to create user.'};
    } catch (error: any) {
        if (error instanceof z.ZodError) {
            return { error: 'Invalid input data.' };
        }
         switch (error.code) {
            case 'auth/email-already-in-use':
                return { error: 'An account with this email already exists.' };
            case 'auth/weak-password':
                 return { error: 'The password is too weak.' };
            default:
                console.error("Firebase SignUp Error:", error);
                return { error: 'An unexpected error occurred during sign up.' };
        }
    }
}
