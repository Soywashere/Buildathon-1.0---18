'use server';

import { auth, db } from '@/lib/firebase/config';
import type { UserProfile, UserRole } from '@/lib/types';
import { doc, setDoc } from 'firebase/firestore';

export async function updateUserRoleAndProfile(role: UserRole) {
  const user = auth.currentUser;

  if (!user) {
    throw new Error('User not authenticated');
  }

  const userProfile: UserProfile = {
    id: user.uid,
    name: user.displayName || user.email?.split('@')[0] || 'Anonymous',
    email: user.email!,
    role,
    photoURL: user.photoURL || 'https://picsum.photos/seed/999/200/200',
    bio: '',
    skills: [],
    interests: [],
    xp: 0,
    level: 1,
    badges: [],
  };

  try {
    await setDoc(doc(db, 'users', user.uid), userProfile);
    return { success: true, profile: userProfile };
  } catch (error) {
    console.error('Error creating user profile:', error);
    return { success: false, error: (error as Error).message };
  }
}
