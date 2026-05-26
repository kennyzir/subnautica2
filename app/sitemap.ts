import { MetadataRoute } from "next";
import { getAllResources, getAllCreatures, getAllRecipes, getAllVehicles } from "@/lib/data";
import { getGameConfig } from "@/lib/gameConfig";

export default function sitemap(): MetadataRoute.Sitemap {
  const config = getGameConfig();
  const baseUrl = config.schema.siteUrl;

  const resources = getAllResources();
  const creatures = getAllCreatures();
  const recipes = getAllRecipes();
  const vehicles = getAllVehicles();

  const staticPages = [
    { url: baseUrl, lastModified: new Date() },
    { url: `${baseUrl}/walkthrough`, lastModified: new Date() },
    { url: `${baseUrl}/resources`, lastModified: new Date() },
    { url: `${baseUrl}/creatures`, lastModified: new Date() },
    { url: `${baseUrl}/crafting`, lastModified: new Date() },
    { url: `${baseUrl}/vehicles`, lastModified: new Date() },
    { url: `${baseUrl}/faq`, lastModified: new Date() },
  ];

  const resourcePages = resources.map((r) => ({
    url: `${baseUrl}/resources/${r.slug}`,
    lastModified: new Date(),
  }));

  const creaturePages = creatures.map((c) => ({
    url: `${baseUrl}/creatures/${c.slug}`,
    lastModified: new Date(),
  }));

  const recipePages = recipes.map((r) => ({
    url: `${baseUrl}/crafting/${r.slug}`,
    lastModified: new Date(),
  }));

  const vehiclePages = vehicles.map((v) => ({
    url: `${baseUrl}/vehicles/${v.slug}`,
    lastModified: new Date(),
  }));

  return [...staticPages, ...resourcePages, ...creaturePages, ...recipePages, ...vehiclePages];
}
