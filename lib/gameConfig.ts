import gameConfig from '@/data/game.config.json';

export type NavItem = {
  label: string;
  href: string;
};

export type GameConfig = {
  seo: {
    gameName: string;
    version: string;
    siteName: string;
    description: string;
    keywords: string[];
  };
  nav: NavItem[];
  social: {
    steamUrl: string;
    image: string;
  };
  schema: {
    siteName: string;
    siteUrl: string;
  };
};

export function getGameConfig(): GameConfig {
  return gameConfig as GameConfig;
}

export function getNavItems(): NavItem[] {
  return gameConfig.nav;
}
