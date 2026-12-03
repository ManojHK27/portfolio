export type ThemeId =
  | "cerbo-volt"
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
    id: "cerbo-volt",
    name: "Cerbo Volt",
    shortName: "Cerbo",
    description: "Deep Obsidian · Electric Volt-Lime · Indigo & Cyan",
    swatches: ["#C4F82A", "#9B8CFF", "#38BDF8"],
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
