import { create } from 'zustand';

export const useUserStore = create((set) => ({
  count: 1,
  loading: false,
  blogs: [],

  inc: () => set((state) => ({ count: state.count + 1 })),

  initBlogs: (data) => {
    // set({ blogs: data });
    set((state) => ({
      blogs: data,
      count: state.count + 1,
    }));
  },
}));
