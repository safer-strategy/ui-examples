import { useThemeStore, type ColorTheme, type TypographyTheme } from '../../stores/themeStore';

const COLOR_THEMES: { value: ColorTheme; label: string; preview: string }[] = [
  { value: 'default', label: 'Default', preview: 'bg-indigo-500' },
  { value: 'ocean', label: 'Ocean', preview: 'bg-blue-500' },
  { value: 'sunset', label: 'Sunset', preview: 'bg-orange-500' },
  { value: 'forest', label: 'Forest', preview: 'bg-green-600' },
];

const TYPOGRAPHY_THEMES: { value: TypographyTheme; label: string }[] = [
  { value: 'modern', label: 'Modern (Sans)' },
  { value: 'classic', label: 'Classic (Serif)' },
];

export function ThemeSwitcher() {
  const {
    colorTheme,
    typographyTheme,
    mode,
    setColorTheme,
    setTypographyTheme,
    toggleMode
  } = useThemeStore();

  return (
    <div className="flex flex-col gap-4 p-4 bg-card rounded-lg border border-border shadow-lg">
      {/* Mode Toggle */}
      <div className="flex items-center justify-between">
        <span className="text-sm font-medium text-foreground">Mode</span>
        <button
          onClick={toggleMode}
          className="px-3 py-1 text-sm bg-secondary text-secondary-foreground rounded hover:bg-secondary/80 transition-colors"
        >
          {mode === 'light' ? 'Light' : 'Dark'}
        </button>
      </div>

      {/* Color Theme */}
      <div className="space-y-2">
        <span className="text-sm font-medium text-foreground">Color Theme</span>
        <div className="flex gap-2">
          {COLOR_THEMES.map((theme) => (
            <button
              key={theme.value}
              onClick={() => setColorTheme(theme.value)}
              className={`
                w-8 h-8 rounded-full ${theme.preview} transition-all
                ${colorTheme === theme.value ? 'ring-2 ring-ring ring-offset-2 ring-offset-card' : 'hover:scale-110'}
              `}
              title={theme.label}
            />
          ))}
        </div>
      </div>

      {/* Typography Theme */}
      <div className="space-y-2">
        <span className="text-sm font-medium text-foreground">Typography</span>
        <div className="flex gap-2">
          {TYPOGRAPHY_THEMES.map((theme) => (
            <button
              key={theme.value}
              onClick={() => setTypographyTheme(theme.value)}
              className={`
                px-3 py-1 text-sm rounded border transition-colors
                ${typographyTheme === theme.value
                  ? 'bg-primary text-primary-foreground border-primary'
                  : 'bg-background text-foreground border-border hover:bg-muted'}
              `}
            >
              {theme.label}
            </button>
          ))}
        </div>
      </div>
    </div>
  );
}
