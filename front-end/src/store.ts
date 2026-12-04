import { create } from 'zustand'

export interface UIState {
  initialDynamicFilterState: boolean
  setInitialDynamicFilterState: () => void
  showDynamicFilterCounts: boolean
  setShowDynamicFilterCounts: (showCounts: boolean) => void
  resetShowDynamicFilterCounts: () => void
}

export const useUIStore = create<UIState>()(set => ({
  initialDynamicFilterState: false,
  showDynamicFilterCounts: true,
  setShowDynamicFilterCounts: (showCounts: boolean) =>
    set(() => ({
      showDynamicFilterCounts: showCounts
    })),
  setInitialDynamicFilterState: () =>
    set(() => ({
      initialDynamicFilterState: true
    })),
  resetShowDynamicFilterCounts: () =>
    set(() => ({
      showDynamicFilterCounts: true,
      initialDynamicFilterState: false
    }))
}))
