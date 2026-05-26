import Link from "next/link";
import { notFound } from "next/navigation";
import type { Metadata } from "next";
import { getCreatureBySlug, getAllCreatures } from "@/lib/data";

interface Props {
  params: Promise<{ slug: string }>;
}

export async function generateStaticParams() {
  const creatures = getAllCreatures();
  return creatures.map((c) => ({ slug: c.slug }));
}

export async function generateMetadata({ params }: Props): Promise<Metadata> {
  const { slug } = await params;
  const creature = getCreatureBySlug(slug);
  if (!creature) return {};
  return {
    title: `${creature.name} — Creature Guide`,
    description: `${creature.name} in Subnautica 2. ${creature.description} Danger: ${creature.danger}.`,
  };
}

export default async function CreaturePage({ params }: Props) {
  const { slug } = await params;
  const creature = getCreatureBySlug(slug);
  if (!creature) notFound();

  const dangerColor = (danger: string) => {
    if (danger === "Extreme") return "bg-red-900/50 text-red-400 border-red-800";
    if (danger === "High") return "bg-orange-900/50 text-orange-400 border-orange-800";
    if (danger === "Medium") return "bg-yellow-900/50 text-yellow-400 border-yellow-800";
    return "bg-green-900/50 text-green-400 border-green-800";
  };

  return (
    <div className="py-12 px-4 bg-slate-950 min-h-screen">
      <div className="max-w-4xl mx-auto">
        <nav className="text-sm text-slate-500 mb-6">
          <Link href="/creatures" className="hover:text-cyan-400">Creatures</Link>
          <span className="mx-2">›</span>
          <span className="text-white">{creature.name}</span>
        </nav>

        <div className="mb-6">
          <div className="flex items-center gap-4 mb-3">
            <h1 className="text-4xl font-bold text-white">{creature.name}</h1>
            <span className={`px-3 py-1 rounded border text-sm ${dangerColor(creature.danger)}`}>
              {creature.danger} Danger
            </span>
          </div>
          <p className="text-lg text-slate-300">{creature.description}</p>
        </div>

        <div className="grid md:grid-cols-2 gap-6">
          <div className="p-6 bg-slate-900 rounded-xl border border-slate-800">
            <h2 className="text-lg font-semibold text-cyan-400 mb-3">📍 Location</h2>
            <p className="text-slate-300 text-sm">{creature.location}</p>
          </div>

          <div className="p-6 bg-slate-900 rounded-xl border border-slate-800">
            <h2 className="text-lg font-semibold text-cyan-400 mb-3">🔬 Type</h2>
            <p className="text-slate-300 text-sm">{creature.type}</p>
          </div>

          {creature.drops.length > 0 && (
            <div className="p-6 bg-slate-900 rounded-xl border border-slate-800">
              <h2 className="text-lg font-semibold text-cyan-400 mb-3">💎 Drops</h2>
              <ul className="space-y-1">
                {creature.drops.map((drop, i) => (
                  <li key={i} className="text-slate-300 text-sm">• {drop}</li>
                ))}
              </ul>
            </div>
          )}
        </div>

        <div className="mt-8 p-6 bg-slate-900 rounded-xl border border-slate-800">
          <h2 className="text-lg font-semibold text-cyan-400 mb-3">❓ FAQ</h2>
          <div className="space-y-4">
            <div>
              <div className="font-medium text-white mb-1">Is {creature.name} dangerous?</div>
              <div className="text-slate-400 text-sm">
                {creature.danger === "None" ? "No, it is harmless." : `Yes, it is ${creature.danger.toLowerCase()} danger.`}
              </div>
            </div>
            <div>
              <div className="font-medium text-white mb-1">Where can I find {creature.name}?</div>
              <div className="text-slate-400 text-sm">{creature.location}</div>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
