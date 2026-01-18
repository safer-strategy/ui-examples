import { useEffect } from 'react';
import { useThemeStore, type ColorTheme } from '../stores/themeStore';

const COLOR_THEME_CLASSES: Record<ColorTheme, string | null> = {
  default: null,
  ocean: 'theme-ocean',
  sunset: 'theme-sunset',
  forest: 'theme-forest',
};

export function useThemeApplication() {
  const { colorTheme, typographyTheme, mode } = useThemeStore();

  useEffect(() => {
    const root = document.documentElement;

    // Apply mode (light/dark)
    root.classList.remove('light', 'dark');
    root.classList.add(mode);

    // Apply color theme
    Object.values(COLOR_THEME_CLASSES).forEach((cls) => {
      if (cls) root.classList.remove(cls);
    });
    const colorClass = COLOR_THEME_CLASSES[colorTheme];
    if (colorClass) root.classList.add(colorClass);

    // Apply typography theme
    root.classList.remove('typography-modern', 'typography-classic');
    root.classList.add(`typography-${typographyTheme}`);
  }, [colorTheme, typographyTheme, mode]);
}
