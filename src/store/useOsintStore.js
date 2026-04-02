import { create } from 'zustand';

export const useOsintStore = create((set) => ({
  query: '',
  setQuery: (query) => set({ query }),
  
  queryType: null,
  setQueryType: (queryType) => set({ queryType }),

  results: {},
  setResults: (module, data) => set((state) => ({ 
    results: { ...state.results, [module]: data } 
  })),

  isLoading: false,
  setIsLoading: (isLoading) => set({ isLoading }),

  error: null,
  setError: (error) => set({ error }),
  
  clearStore: () => set({ query: '', queryType: null, results: {}, isLoading: false, error: null })
}));
