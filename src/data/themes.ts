export type ThemeId =
  | "nexus"
  | "resq"
  | "cerbo"
  | "solar-ember"
  | "cyber-violet"
  | "arctic-rose";

export interface PortfolioTheme {
  id: ThemeId;
  name: string;
  shortName: string;
  description: string;
  swatches: [string, string, string];
}

export const PORTFOLIO_THEMES: PortfolioTheme[] = [
  {
    id: "nexus",
    name: "NEXUS Futuristic",
    shortName: "NEXUS",
    description: "Deep Space · Electric Cyan · Neon Violet & Ice Blue",
    swatches: ["#00D9FF", "#7865FF", "#B9F5FF"],
  },
  {
    id: "resq",
    name: "Resq Obsidian",
    shortName: "Resq",
    description: "Obsidian Black · Electric Indigo · Periwinkle & Magenta",
    swatches: ["#3E4CF7", "#7380FF", "#E82E6F"],
  },
  {
    id: "cerbo",
    name: "Cerbo Classic",
    shortName: "Cerbo",
    description: "Matte Charcoal · Red-Orange · Cobalt Blue & Cyan",
    swatches: ["#EE4524", "#1B73FF", "#00D4FF"],
  },
  {
    id: "solar-ember",
    name: "Solar Ember",
    shortName: "Ember",
    description: "Warm Carbon · Electric Coral · Bioluminescent Mint",
    swatches: ["#FF6B4A", "#FFB84D", "#34D399"],
  },
  {
    id: "cyber-violet",
    name: "Cyber Violet & Lime",
    shortName: "Violet",
    description: "Deep Plum-Black · Neon Orchid · Acid Lime",
    swatches: ["#D946EF", "#F0ABFC", "#A3E635"],
  },
  {
    id: "arctic-rose",
    name: "Arctic Rose & Gold",
    shortName: "Arctic",
    description: "Midnight Slate · Crimson Rose · Champagne Gold",
    swatches: ["#F43F5E", "#FB7185", "#FBBF24"],
  },
];
