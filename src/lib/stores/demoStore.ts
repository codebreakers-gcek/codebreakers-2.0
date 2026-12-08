import { create } from "zustand";
import type Lenis from "lenis";

export type DemoTheme = "light" | "dark";

export interface DemoStoreState {
  lenis: Lenis | undefined;
  setLenis: (lenis: Lenis | undefined) => void;
  introOut: boolean;
  setIntroOut: (introOut: boolean) => void;
  isMenuOpen: boolean;
  setIsMenuOpen: (isMenuOpen: boolean) => void;
  isLoading: boolean;
  setIsLoading: (isLoading: boolean) => void;
  fluidColor: string;
  setFluidColor: (fluidColor: string) => void;
  isAbout: boolean;
  setIsAbout: (isAbout: boolean) => void;
  theme: DemoTheme;
  setTheme: (theme: DemoTheme) => void;
  toggleTheme: () => void;
}

export const useDemoStore = create<DemoStoreState>((set) => ({
  lenis: undefined,
  setLenis: (lenis) => set({ lenis }),
  introOut: false,
  setIntroOut: (introOut) => set({ introOut }),
  isMenuOpen: false,
  setIsMenuOpen: (isMenuOpen) => set({ isMenuOpen }),
  isLoading: false,
  setIsLoading: (isLoading) => set({ isLoading }),
  fluidColor: "#d7d7d4",
  setFluidColor: (fluidColor) => set({ fluidColor }),
  isAbout: false,
  setIsAbout: (isAbout) => set({ isAbout }),
  theme: "dark",
  setTheme: (theme) => set({ theme }),
  toggleTheme: () =>
    set((state) => {
      const nextTheme: DemoTheme = state.theme === "light" ? "dark" : "light";
      if (typeof window !== "undefined") {
        localStorage.setItem("theme", nextTheme);
        document.documentElement.setAttribute("data-theme", nextTheme);
      }
      return { theme: nextTheme };
    }),
}));
