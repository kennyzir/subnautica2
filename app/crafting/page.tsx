import Link from "next/link";
import type { Metadata } from "next";
import { getAllRecipes } from "@/lib/data";

export const metadata: Metadata = {
  title: "Crafting Recipes",
  description: "Complete Subnautica 2 crafting recipes — every item, its ingredients, and how to craft it.",
};

export default function CraftingPage() {
  const recipes = getAllRecipes();

  const categories = [...new Set(recipes.map((r) => r.category))];

  return (
    <div className="py-12 px-4 bg-slate-950 min-h-screen">
      <div className="max-w-6xl mx-auto">
        <div className="mb-8">
          <h1 className="text-4xl font-bold text-white mb-2">🔧 Crafting Recipes</h1>
          <p className="text-slate-400">Every craftable item in Subnautica 2 with full ingredient lists.</p>
        </div>

        {categories.map((category) => (
          <div key={category} className="mb-8">
            <h2 className="text-xl font-semibold text-cyan-400 mb-4">{category}</h2>
            <div className="grid md:grid-cols-2 gap-3">
              {recipes
                .filter((r) => r.category === category)
                .map((recipe) => (
                  <Link
                    key={recipe.slug}
                    href={`/crafting/${recipe.slug}`}
                    className="p-4 bg-slate-900 rounded-lg border border-slate-800 hover:border-cyan-600 transition group"
                  >
                    <div className="font-medium text-white group-hover:text-cyan-400 transition mb-1">
                      {recipe.name}
                    </div>
                    <div className="text-xs text-slate-500">
                      {recipe.ingredients.join(" + ")}
                    </div>
                  </Link>
                ))}
            </div>
          </div>
        ))}
      </div>
    </div>
  );
}
