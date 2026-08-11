/** UserProfile — mirrors lib/models/user_profile.dart. */
export interface UserProfile {
  name: string;
  /** AHS / HTL / HAK / HLW / Mittelschule. */
  schoolType: string;
  className: string;
  /** Austrian Bundesland. */
  state: string;
}

export const DEFAULT_PROFILE: UserProfile = {
  name: 'Lukas',
  schoolType: 'AHS',
  className: '',
  state: '',
};

export function profileHasCompletedOnboarding(p: UserProfile): boolean {
  return p.name.trim().length > 0;
}
