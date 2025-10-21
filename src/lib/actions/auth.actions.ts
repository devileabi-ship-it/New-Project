'use server';

import { z } from 'zod';
import type { UserProfile, UserRole } from '@/types';

// Mock Firebase interaction
// In a real app, this would use firebase-admin SDK or client SDK for auth
const mockUsers: { [email: string]: UserProfile } = {
  'candidate@test.com': { uid: 'candidate123', email: 'candidate@test.com', name: 'Test Candidate', role: 'candidate' },
  'hr@test.com': { uid: 'hr123', email: 'hr@test.com', name: 'Test HR', role: 'hr' },
  'admin@test.com': { uid: 'admin123', email: 'admin@test.com', name: 'Test Admin', role: 'admin' },
};


const loginSchema = z.object({
  email: z.string().email(),
  password: z.string(),
});

export async function signInWithEmail(values: z.infer<typeof loginSchema>): Promise<{ error?: string; role?: UserRole }> {
    try {
        const validated = loginSchema.parse(values);
        const user = mockUsers[validated.email];

        if (user) {
            // In real app, you'd verify password with Firebase Auth
            console.log(`Simulating login for ${validated.email}`);
            return { role: user.role };
        } else {
            return { error: 'Invalid email or password.' };
        }
    } catch (error) {
        if (error instanceof z.ZodError) {
            return { error: 'Invalid input data.' };
        }
        return { error: 'An unexpected error occurred.' };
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

        if (mockUsers[validated.email]) {
            return { error: 'An account with this email already exists.' };
        }
        
        // In a real app, you would:
        // 1. Create user with Firebase Auth: `admin.auth().createUser(...)`
        // 2. Create user profile in Firestore: `db.collection('users').doc(uid).set(...)`
        console.log(`Simulating signup for ${validated.email}`);
        
        const newUser: UserProfile = {
            uid: `newUser_${Date.now()}`,
            email: validated.email,
            name: validated.name,
            role: 'candidate'
        };
        mockUsers[validated.email] = newUser;
        
        return { success: true };
    } catch (error) {
        if (error instanceof z.ZodError) {
            return { error: 'Invalid input data.' };
        }
        return { error: 'An unexpected error occurred.' };
    }
}
