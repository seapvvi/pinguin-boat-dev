interface ModuleItem {
  name: string;
  desc: string;
  category: "modération" | "communauté" | "configuration" | "divertissement";
}

interface FeatureItem {
  icon: "blocks" | "scroll" | "bell";
  title: string;
  desc: string;
}

export const MODULES: ModuleItem[] = [
  { name: "moderation", desc: "bans, mutes et purge", category: "modération" },
  { name: "automod", desc: "spam, liens et mentions", category: "modération" },
  { name: "protection", desc: "anti-raid et sauvegardes", category: "modération" },
  { name: "logs", desc: "journaux par événement", category: "modération" },
  { name: "tickets", desc: "catégories, claim, transcripts", category: "communauté" },
  { name: "welcome", desc: "messages et autorôles", category: "communauté" },
  { name: "suggestions", desc: "board avec votes", category: "communauté" },
  { name: "starboard", desc: "messages mis en avant", category: "communauté" },
  { name: "clans", desc: "groupes et classement", category: "communauté" },
  { name: "invites", desc: "suivi des invitations", category: "communauté" },
  { name: "notifications", desc: "alertes Twitch et YouTube", category: "communauté" },
  { name: "giveaways", desc: "tirages programmés", category: "communauté" },
  { name: "settings", desc: "langue, préfixe, permissions", category: "configuration" },
  { name: "embeds", desc: "messages intégrés variables", category: "configuration" },
  { name: "forms", desc: "formulaires de candidature", category: "configuration" },
  { name: "polls", desc: "sondages à options multiples", category: "configuration" },
  { name: "music", desc: "file d'attente et playlists", category: "divertissement" },
  { name: "levels", desc: "XP et rôles récompense", category: "divertissement" },
  { name: "economy", desc: "solde, daily et boutique", category: "divertissement" },
];

export const FEATURES: FeatureItem[] = [
  {
    icon: "blocks",
    title: "Tout se configure depuis le web",
    desc: "Un interrupteur, des réglages, rien à mémoriser.",
  },
  {
    icon: "scroll",
    title: "Chaque action laisse une trace",
    desc: "Qui, quoi, quand.",
  },
  {
    icon: "bell",
    title: "Silencieux par défaut",
    desc: "Le bot ne parle que là où vous l'autorisez.",
  },
];
