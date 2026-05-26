import resourcesData from '@/data/resources.json';
import creaturesData from '@/data/creatures.json';
import recipesData from '@/data/recipes.json';
import vehiclesData from '@/data/vehicles.json';
import faqData from '@/data/faq.json';

export type Resource = {
  slug: string;
  name: string;
  description: string;
  locations: string[];
  usedIn: string[];
  image: string;
  type: string;
};

export type Creature = {
  slug: string;
  name: string;
  type: string;
  danger: string;
  description: string;
  drops: string[];
  location: string;
  image: string;
};

export type Recipe = {
  slug: string;
  name: string;
  category: string;
  ingredients: string[];
  output: string;
  description: string;
};

export type Vehicle = {
  slug: string;
  name: string;
  description: string;
  depth: string;
  hp: string;
  movements: string;
  armSlots: number;
  bestFeature: string;
  fragments: string;
  buildLocation: string;
  buildCost: string;
  upgrades: string[];
  image: string;
};

export type FAQ = {
  question: string;
  answer: string;
};

export function getAllResources(): Resource[] {
  return resourcesData as Resource[];
}

export function getResourceBySlug(slug: string): Resource | undefined {
  return (resourcesData as Resource[]).find((r) => r.slug === slug);
}

export function getAllCreatures(): Creature[] {
  return creaturesData as Creature[];
}

export function getCreatureBySlug(slug: string): Creature | undefined {
  return (creaturesData as Creature[]).find((c) => c.slug === slug);
}

export function getAllRecipes(): Recipe[] {
  return recipesData as Recipe[];
}

export function getRecipeBySlug(slug: string): Recipe | undefined {
  return (recipesData as Recipe[]).find((r) => r.slug === slug);
}

export function getAllVehicles(): Vehicle[] {
  return vehiclesData as Vehicle[];
}

export function getVehicleBySlug(slug: string): Vehicle | undefined {
  return (vehiclesData as Vehicle[]).find((v) => v.slug === slug);
}

export function getAllFAQ(): FAQ[] {
  return faqData as FAQ[];
}
