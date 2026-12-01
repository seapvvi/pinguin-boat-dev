import { describe, expect, it } from "vitest";
import {
  CLASSIC_THEME,
  DEFAULT_THEME_ID,
  FREE_THEMES,
  SUPPORTER_THEMES,
  THEME_LIST,
  getTheme,
  isSupporterTheme,
  isThemeAllowed,
  isThemeName,
  normalizeThemeId,
} from "./themes";

describe("theme registry", () => {
  it("ships three free palettes, classic first", () => {
    expect(FREE_THEMES.map((theme) => theme.id)).toEqual([
      "classic",
      "dark",
      "light",
    ]);
    expect(FREE_THEMES[0]).toBe(CLASSIC_THEME);
    expect(DEFAULT_THEME_ID).toBe("classic");
    expect(FREE_THEMES[0].label).toBe("Bone");
    expect(FREE_THEMES[2].label).toBe("Paper");
  });

  it("keeps three curated community palettes behind the supporter tier", () => {
    expect(SUPPORTER_THEMES.map((theme) => theme.id)).toEqual([
      "catppuccin",
      "dracula",
      "nord",
    ]);
    expect(SUPPORTER_THEMES.every((theme) => theme.tier === "supporter")).toBe(
      true,
    );
    expect(THEME_LIST).toHaveLength(6);
  });

  it("resolves every registered id without collisions", () => {
    const ids = THEME_LIST.map((theme) => theme.id);
    expect(new Set(ids).size).toBe(ids.length);
    for (const id of ids) {
      expect(getTheme(id).id).toBe(id);
    }
  });

  it("normalizes legacy and unknown values", () => {
    expect(normalizeThemeId("halftone")).toBe("classic");
    expect(normalizeThemeId("HALFTONE")).toBe("classic");
    expect(normalizeThemeId("tokyo-night")).toBe("classic");
    expect(normalizeThemeId("not-a-theme")).toBe(DEFAULT_THEME_ID);
    expect(normalizeThemeId(undefined)).toBe(DEFAULT_THEME_ID);
  });

  it("gates supporter themes on the supporter flag", () => {
    expect(isThemeAllowed("classic", false)).toBe(true);
    expect(isThemeAllowed("light", false)).toBe(true);
    expect(isThemeAllowed("catppuccin", false)).toBe(false);
    expect(isThemeAllowed("catppuccin", true)).toBe(true);
    expect(isSupporterTheme("nord")).toBe(true);
    expect(isSupporterTheme("dark")).toBe(false);
  });

  it("validates theme names", () => {
    expect(isThemeName("dark")).toBe(true);
    expect(isThemeName("halftone")).toBe(true);
    expect(isThemeName("nope")).toBe(false);
    expect(isThemeName(42)).toBe(false);
  });
});
