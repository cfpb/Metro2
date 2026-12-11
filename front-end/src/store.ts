import { create } from 'zustand'

export interface UIState {
  initialDynamicFilterState: boolean
  setInitialDynamicFilterState: () => void
  showDynamicFilterCounts: boolean
  setShowDynamicFilterCounts: (showCounts: boolean) => void
  showFilters: boolean
  setShowFilters: (showFilters: boolean) => void
  resetFilterState: () => void
}

export const useUIStore = create<UIState>()(set => ({
  initialDynamicFilterState: false,
  showDynamicFilterCounts: true,
  showFilters: true,
  setShowFilters: (showFilters: boolean) =>
    set(() => ({
      showFilters: showFilters
    })),
  setShowDynamicFilterCounts: (showCounts: boolean) =>
    set(() => ({
      showDynamicFilterCounts: showCounts
    })),
  setInitialDynamicFilterState: () =>
    set(() => ({
      initialDynamicFilterState: true
    })),
  resetFilterState: () =>
    set(() => ({
      showDynamicFilterCounts: true,
      initialDynamicFilterState: false,
      showFilters: true
    }))
}))
