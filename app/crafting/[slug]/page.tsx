import Link from "next/link";
import { notFound } from "next/navigation";
import type { Metadata } from "next";
import { getRecipeBySlug, getAllRecipes } from "@/lib/data";

interface Props {
  params: Promise<{ slug: string }>;
}

export async function generateStaticParams() {
  const recipes = getAllRecipes();
  return recipes.map((r) => ({ slug: r.slug }));
}

export async function generateMetadata({ params }: Props): Promise<Metadata> {
  const { slug } = await params;
  const recipe = getRecipeBySlug(slug);
  if (!recipe) return {};
  return {
    title: `${recipe.name} — Crafting Recipe`,
    description: `${recipe.name} crafting recipe in Subnautica 2. Ingredients: ${recipe.ingredients.join(", ")}`,
  };
}

export default async function RecipePage({ params }: Props) {
  const { slug } = await params;
  const recipe = getRecipeBySlug(slug);
  if (!recipe) notFound();

  return (
    <div className="py-12 px-4 bg-slate-950 min-h-screen">
      <div className="max-w-4xl mx-auto">
        <nav className="text-sm text-slate-500 mb-6">
          <Link href="/crafting" className="hover:text-cyan-400">Crafting</Link>
          <span className="mx-2">›</span>
          <span className="text-white">{recipe.name}</span>
        </nav>

        <div className="mb-6">
          <div className="flex items-center gap-3 mb-2">
            <h1 className="text-4xl font-bold text-white">{recipe.name}</h1>
            <span className="px-3 py-1 bg-slate-800 text-slate-400 rounded text-sm">{recipe.category}</span>
          </div>
          <p className="text-lg text-slate-300">{recipe.description}</p>
        </div>

        <div className="grid md:grid-cols-2 gap-6">
          <div className="p-6 bg-slate-900 rounded-xl border border-slate-800">
            <h2 className="text-lg font-semibold text-cyan-400 mb-4">🧪 Ingredients</h2>
            <ul className="space-y-3">
              {recipe.ingredients.map((ing, i) => (
                <li key={i} className="flex items-center gap-2 text-slate-300">
                  <span className="w-2 h-2 bg-cyan-500 rounded-full"></span>
                  {ing}
                </li>
              ))}
            </ul>
          </div>

          <div className="p-6 bg-slate-900 rounded-xl border border-slate-800">
            <h2 className="text-lg font-semibold text-cyan-400 mb-4">🎯 Output</h2>
            <p className="text-slate-300">{recipe.output}</p>
          </div>
        </div>

        <div className="mt-8 p-6 bg-slate-900 rounded-xl border border-slate-800">
          <h2 className="text-lg font-semibold text-cyan-400 mb-3">❓ FAQ</h2>
          <div className="space-y-4">
            <div>
              <div className="font-medium text-white mb-1">What are the ingredients for {recipe.name}?</div>
              <div className="text-slate-400 text-sm">{recipe.ingredients.join(", ")}</div>
            </div>
            <div>
              <div className="font-medium text-white mb-1">What does {recipe.name} do?</div>
              <div className="text-slate-400 text-sm">{recipe.output}</div>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
