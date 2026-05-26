import Link from "next/link";
import type { Metadata } from "next";
import { getAllCreatures } from "@/lib/data";

export const metadata: Metadata = {
  title: "Creatures",
  description: "Subnautica 2 creature bestiary — learn about every creature, from harmless fauna to deadly Leviathans.",
};

export default function CreaturesPage() {
  const creatures = getAllCreatures();

  const dangerColor = (danger: string) => {
    if (danger === "Extreme") return "text-red-400";
    if (danger === "High") return "text-orange-400";
    if (danger === "Medium") return "text-yellow-400";
    return "text-green-400";
  };

  return (
    <div className="py-12 px-4 bg-slate-950 min-h-screen">
      <div className="max-w-6xl mx-auto">
        <div className="mb-8">
          <h1 className="text-4xl font-bold text-white mb-2">🦈 Creature Bestiary</h1>
          <p className="text-slate-400">Every creature in Subnautica 2 — from peaceful fish to terrifying Leviathans.</p>
        </div>

        <div className="grid md:grid-cols-2 gap-4">
          {creatures.map((creature) => (
            <Link
              key={creature.slug}
              href={`/creatures/${creature.slug}`}
              className="p-5 bg-slate-900 rounded-xl border border-slate-800 hover:border-cyan-600 transition group"
            >
              <div className="flex items-start justify-between mb-2">
                <div className="font-semibold text-white group-hover:text-cyan-400 transition">
                  {creature.name}
                </div>
                <span className={`text-xs px-2 py-0.5 bg-slate-800 rounded ${dangerColor(creature.danger)}`}>
                  {creature.danger}
                </span>
              </div>
              <p className="text-sm text-slate-400 mb-2 line-clamp-2">{creature.description}</p>
              <div className="flex gap-4 text-xs text-slate-500">
                <span>Type: {creature.type}</span>
                <span>Location: {creature.location}</span>
              </div>
            </Link>
          ))}
        </div>
      </div>
    </div>
  );
}
