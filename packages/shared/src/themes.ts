export const DEFAULT_THEME_ID = "classic";

export const THEME_NAME = DEFAULT_THEME_ID;

export const THEME_STORAGE_KEY = "pinguin-theme";
export const SUPPORTER_STORAGE_KEY = "pinguin-supporter";

export type ThemeTier = "free" | "supporter";

export interface ThemeColors {
  background: string;
  surface: string;
  surfaceAlt: string;
  border: string;
  text: string;
  textSecondary: string;
  accent: string;
  accentHover: string;
  success: string;
  warning: string;
  error: string;
  info: string;
  sidebar: string;
  sidebarActive: string;
  header: string;
}

export interface ThemeConfig {
  id: string;
  name: string;
  label: string;
  description: string;
  tier: ThemeTier;
  isDark: boolean;
  colors: ThemeColors;
}

const defineTheme = (theme: ThemeConfig): ThemeConfig => theme;

export const CLASSIC_THEME = defineTheme({
  id: "classic",
  name: "classic",
  label: "Bone",
  description: "Warm bone ink on a near-black sheet, for late sessions.",
  tier: "free",
  isDark: true,
  colors: {
    background: "#080706",
    surface: "#14110e",
    surfaceAlt: "#0e0c0a",
    border: "rgba(205, 196, 186, 0.26)",
    text: "#cdc4ba",
    textSecondary: "#b0a9a0",
    accent: "#cdc4ba",
    accentHover: "#f4efe7",
    success: "#7fae8f",
    warning: "#d3a860",
    error: "#d98878",
    info: "#8fa3bd",
    sidebar: "#0a0908",
    sidebarActive: "#14110e",
    header: "#0a0908",
  },
});

const DARK_THEME = defineTheme({
  id: "dark",
  name: "dark",
  label: "Dark",
  description: "A neutral anthracite grey, softer than pure black.",
  tier: "free",
  isDark: true,
  colors: {
    background: "#17181c",
    surface: "#111216",
    surfaceAlt: "#1d1f25",
    border: "rgba(231, 233, 238, 0.14)",
    text: "#e4e6eb",
    textSecondary: "#9aa0ad",
    accent: "#c3c8d4",
    accentHover: "#d7dbe6",
    success: "#8fbf9f",
    warning: "#d8b46a",
    error: "#e08b8b",
    info: "#8aa4c8",
    sidebar: "#101115",
    sidebarActive: "#1d1f25",
    header: "#101115",
  },
});

const LIGHT_THEME = defineTheme({
  id: "light",
  name: "light",
  label: "Paper",
  description: "Warm cream paper and dark ink, for reading in daylight.",
  tier: "free",
  isDark: false,
  colors: {
    background: "#f7f4ec",
    surface: "#fbfaf6",
    surfaceAlt: "#f1ece0",
    border: "rgba(23, 21, 15, 0.14)",
    text: "#17150f",
    textSecondary: "#6b655a",
    accent: "#17150f",
    accentHover: "#0c0b08",
    success: "#2e5b45",
    warning: "#7a5a16",
    error: "#8a3a2c",
    info: "#3c4b5a",
    sidebar: "#f1ece0",
    sidebarActive: "#e7e1d4",
    header: "#f7f4ec",
  },
});

const CATPPUCCIN_THEME = defineTheme({
  id: "catppuccin",
  name: "catppuccin",
  label: "Catppuccin",
  description: "Pastel mocha, gentle on the eyes.",
  tier: "supporter",
  isDark: true,
  colors: {
    background: "#1e1e2e",
    surface: "#181825",
    surfaceAlt: "#313244",
    border: "rgba(205, 214, 244, 0.14)",
    text: "#cdd6f4",
    textSecondary: "#a6adc8",
    accent: "#cba6f7",
    accentHover: "#ddb6f8",
    success: "#a6e3a1",
    warning: "#f9e2af",
    error: "#f38ba8",
    info: "#89b4fa",
    sidebar: "#11111b",
    sidebarActive: "#313244",
    header: "#11111b",
  },
});

const DRACULA_THEME = defineTheme({
  id: "dracula",
  name: "dracula",
  label: "Dracula",
  description: "Violet, rose and cyan on deep slate.",
  tier: "supporter",
  isDark: true,
  colors: {
    background: "#282a36",
    surface: "#21222c",
    surfaceAlt: "#343746",
    border: "rgba(248, 248, 242, 0.14)",
    text: "#f8f8f2",
    textSecondary: "#a4a8b8",
    accent: "#bd93f9",
    accentHover: "#caa8fa",
    success: "#50fa7b",
    warning: "#f1fa8c",
    error: "#ff5555",
    info: "#8be9fd",
    sidebar: "#21222c",
    sidebarActive: "#343746",
    header: "#21222c",
  },
});

const NORD_THEME = defineTheme({
  id: "nord",
  name: "nord",
  label: "Nord",
  description: "Arctic blue-grey, calm and cool.",
  tier: "supporter",
  isDark: true,
  colors: {
    background: "#2e3440",
    surface: "#272c36",
    surfaceAlt: "#3b4252",
    border: "rgba(236, 239, 244, 0.14)",
    text: "#eceff4",
    textSecondary: "#9aa5b8",
    accent: "#88c0d0",
    accentHover: "#9fd0de",
    success: "#a3be8c",
    warning: "#ebcb8b",
    error: "#bf616a",
    info: "#81a1c1",
    sidebar: "#272c36",
    sidebarActive: "#3b4252",
    header: "#272c36",
  },
});

export const FREE_THEMES: ThemeConfig[] = [
  CLASSIC_THEME,
  DARK_THEME,
  LIGHT_THEME,
];

export const SUPPORTER_THEMES: ThemeConfig[] = [
  CATPPUCCIN_THEME,
  DRACULA_THEME,
  NORD_THEME,
];

export const THEME_LIST: ThemeConfig[] = [...FREE_THEMES, ...SUPPORTER_THEMES];

const THEME_MAP = new Map(THEME_LIST.map((theme) => [theme.id, theme]));

const LEGACY_THEME_IDS: Record<string, string> = {
  halftone: "classic",
  classic: "classic",
  dark: "dark",
  light: "light",
  // Retired palettes fall back gracefully instead of breaking saved choices.
  oled: "dark",
  everforest: "classic",
  "tokyo-night": "classic",
  "rose-pine": "classic",
  gruvbox: "classic",
  kanagawa: "classic",
  "one-dark": "classic",
};

export function normalizeThemeId(value: unknown): string {
  if (typeof value !== "string") return DEFAULT_THEME_ID;
  const key = value.trim().toLowerCase();
  return LEGACY_THEME_IDS[key] ?? (THEME_MAP.has(key) ? key : DEFAULT_THEME_ID);
}

export function isThemeName(value: unknown): value is string {
  if (typeof value !== "string") return false;
  const key = value.trim().toLowerCase();
  return key in LEGACY_THEME_IDS || THEME_MAP.has(key);
}

export function getTheme(themeName?: string | null): ThemeConfig {
  return THEME_MAP.get(normalizeThemeId(themeName)) ?? LIGHT_THEME;
}

export function getThemeById(themeId: string): ThemeConfig {
  return getTheme(themeId);
}

export function isThemeAllowed(
  theme: ThemeConfig | string,
  isSupporter: boolean,
): boolean {
  const resolved = typeof theme === "string" ? getTheme(theme) : theme;
  return resolved.tier === "free" || Boolean(isSupporter);
}

export function isSupporterTheme(theme: ThemeConfig | string): boolean {
  return (
    (typeof theme === "string" ? getTheme(theme) : theme).tier === "supporter"
  );
}

export const HALFTONE_THEME = CLASSIC_THEME;

export const THEME_BOOT_SCRIPT = `(function(){try{var raw=localStorage.getItem(${JSON.stringify(
  THEME_STORAGE_KEY,
)});if(!raw){return}var id=String(raw).trim().toLowerCase();if(id==='halftone'){id='classic'}var known=${JSON.stringify(
  THEME_LIST.map((theme) => theme.id),
)};if(known.indexOf(id)===-1){id=${JSON.stringify(
  DEFAULT_THEME_ID,
)}}var supporter=${JSON.stringify(
  SUPPORTER_THEMES.map((theme) => theme.id),
)};if(supporter.indexOf(id)!==-1&&localStorage.getItem(${JSON.stringify(
  SUPPORTER_STORAGE_KEY,
)})!=='1'){id=${JSON.stringify(
  DEFAULT_THEME_ID,
)}}var root=document.documentElement;root.setAttribute('data-theme',id);root.style.colorScheme=id==='${LIGHT_THEME.id}'?'light':'dark'}catch(e){}})();`;
