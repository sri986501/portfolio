import { create } from 'zustand';
import { persist } from 'zustand/middleware';

export type PortfolioMode = 'technical' | 'non-technical';

interface PortfolioModeState {
  mode: PortfolioMode;
  setMode: (mode: PortfolioMode) => void;
  toggleMode: () => void;
}

export const usePortfolioMode = create<PortfolioModeState>()(
  persist(
    (set) => ({
      mode: 'technical',
      setMode: (mode) => {
        const nextMode: PortfolioMode = mode === 'non-technical' ? 'non-technical' : 'technical';
        if (typeof window !== 'undefined') {
          try {
            window.localStorage.setItem('portfolio-mode-direct', nextMode);
          } catch (_) {}
        }
        set({ mode: nextMode });
      },
      toggleMode: () =>
        set((state) => {
          const nextMode: PortfolioMode = state.mode === 'technical' ? 'non-technical' : 'technical';
          if (typeof window !== 'undefined') {
            try {
              window.localStorage.setItem('portfolio-mode-direct', nextMode);
            } catch (_) {}
          }
          return { mode: nextMode };
        }),
    }),
    {
      name: 'portfolio-mode-state-v3',
      merge: (persistedState: any, currentState) => {
        let normalizedMode: PortfolioMode = 'technical';
        if (persistedState && typeof persistedState === 'object') {
          if (
            persistedState.mode === 'non-technical' ||
            persistedState.mode === 'creative'
          ) {
            normalizedMode = 'non-technical';
          }
        }
        return {
          ...currentState,
          mode: normalizedMode,
        };
      },
    }
  )
);
