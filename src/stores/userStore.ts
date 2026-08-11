import { create } from 'zustand';
import {
  DEFAULT_PROFILE,
  type UserProfile,
  profileHasCompletedOnboarding,
} from '../models/UserProfile';

/** Port of lib/providers/user_provider.dart. Profile is in-memory for v0.2. */
export interface UserStore {
  profile: UserProfile;
  hasCompletedOnboarding: boolean;
  updateProfile: (p: Partial<UserProfile>) => void;
}

export const useUserStore = create<UserStore>((set) => ({
  profile: { ...DEFAULT_PROFILE },
  hasCompletedOnboarding: profileHasCompletedOnboarding(DEFAULT_PROFILE),
  updateProfile: (patch) =>
    set((s) => {
      const profile = { ...s.profile, ...patch };
      return { profile, hasCompletedOnboarding: profileHasCompletedOnboarding(profile) };
    }),
}));
