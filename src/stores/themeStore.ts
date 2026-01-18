import { create } from 'zustand';
import { persist } from 'zustand/middleware';

export type ColorTheme = 'default' | 'ocean' | 'sunset' | 'forest';
export type TypographyTheme = 'modern' | 'classic';
export type Mode = 'light' | 'dark';

interface ThemeState {
  colorTheme: ColorTheme;
  typographyTheme: TypographyTheme;
  mode: Mode;
  setColorTheme: (theme: ColorTheme) => void;
  setTypographyTheme: (theme: TypographyTheme) => void;
  setMode: (mode: Mode) => void;
  toggleMode: () => void;
}

export const useThemeStore = create<ThemeState>()(
  persist(
    (set) => ({
      colorTheme: 'default',
      typographyTheme: 'modern',
      mode: 'light',
      setColorTheme: (colorTheme) => set({ colorTheme }),
      setTypographyTheme: (typographyTheme) => set({ typographyTheme }),
      setMode: (mode) => set({ mode }),
      toggleMode: () => set((state) => ({
        mode: state.mode === 'light' ? 'dark' : 'light'
      })),
    }),
    {
      name: 'ui-examples-theme',
    }
  )
);
