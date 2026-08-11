import { create } from 'zustand';

/** Tab index — port of lib/providers/navigation_controller.dart. */
export type NavIndex = 0 | 1 | 2 | 3 | 4 | 5 | 6 | 7;

interface NavStore {
  index: NavIndex;
  /** Queued AI prompt — popped by AI screen on first mount. */
  pendingAiMessage: string | null;
  goTo: (i: NavIndex) => void;
  openAiWith: (message?: string) => void;
  consumePendingAiMessage: () => string | null;
}

export const useNavStore = create<NavStore>((set) => ({
  index: 0,
  pendingAiMessage: null,
  goTo: (i) => set({ index: i }),
  openAiWith: (message) => set({ index: 2, pendingAiMessage: message ?? null }),
  consumePendingAiMessage: () => {
    let consumed: string | null = null;
    set((s) => {
      consumed = s.pendingAiMessage;
      return { pendingAiMessage: null };
    });
    return consumed;
  },
}));
