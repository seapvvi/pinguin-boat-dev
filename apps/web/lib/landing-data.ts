interface ModuleItem {
  name: string;
  category: "moderation" | "community" | "configuration" | "fun";
}

export const MODULES: ModuleItem[] = [
  { name: "moderation", category: "moderation" },
  { name: "automod", category: "moderation" },
  { name: "protection", category: "moderation" },
  { name: "logs", category: "moderation" },
  { name: "tickets", category: "community" },
  { name: "welcome", category: "community" },
  { name: "suggestions", category: "community" },
  { name: "starboard", category: "community" },
  { name: "clans", category: "community" },
  { name: "invites", category: "community" },
  { name: "notifications", category: "community" },
  { name: "giveaways", category: "community" },
  { name: "settings", category: "configuration" },
  { name: "embeds", category: "configuration" },
  { name: "forms", category: "configuration" },
  { name: "polls", category: "configuration" },
  { name: "levels", category: "fun" },
  { name: "economy", category: "fun" },
  { name: "music", category: "fun" },
];

interface FeatureItem {
  glyph: string;
  index: string;
  title: string;
}

export const FEATURES: FeatureItem[] = [
  { glyph: "静", index: "01", title: "Quiet by default" },
  { glyph: "換", index: "02", title: "Change anything" },
  { glyph: "記", index: "03", title: "Every action leaves a trace" },
];
