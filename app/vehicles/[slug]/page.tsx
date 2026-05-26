import Link from "next/link";
import { notFound } from "next/navigation";
import type { Metadata } from "next";
import { getVehicleBySlug, getAllVehicles } from "@/lib/data";

interface Props {
  params: Promise<{ slug: string }>;
}

export async function generateStaticParams() {
  const vehicles = getAllVehicles();
  return vehicles.map((v) => ({ slug: v.slug }));
}

export async function generateMetadata({ params }: Props): Promise<Metadata> {
  const { slug } = await params;
  const vehicle = getVehicleBySlug(slug);
  if (!vehicle) return {};
  return {
    title: `${vehicle.name} — Vehicle Guide`,
    description: `${vehicle.name} in Subnautica 2. ${vehicle.description} Max depth: ${vehicle.depth}.`,
  };
}

export default async function VehiclePage({ params }: Props) {
  const { slug } = await params;
  const vehicle = getVehicleBySlug(slug);
  if (!vehicle) notFound();

  const icon = vehicle.slug === "seamoth" ? "🚤" :
    vehicle.slug === "prawn-suit" ? "🦾" :
    vehicle.slug === "cyclops" ? "🚢" : "🐛";

  return (
    <div className="py-12 px-4 bg-slate-950 min-h-screen">
      <div className="max-w-4xl mx-auto">
        <nav className="text-sm text-slate-500 mb-6">
          <Link href="/vehicles" className="hover:text-cyan-400">Vehicles</Link>
          <span className="mx-2">›</span>
          <span className="text-white">{vehicle.name}</span>
        </nav>

        <div className="mb-6">
          <div className="flex items-center gap-4 mb-3">
            <span className="text-5xl">{icon}</span>
            <div>
              <h1 className="text-4xl font-bold text-white">{vehicle.name}</h1>
              <p className="text-slate-400 mt-1">Max Depth: {vehicle.depth}</p>
            </div>
          </div>
          <p className="text-lg text-slate-300">{vehicle.description}</p>
        </div>

        <div className="grid md:grid-cols-3 gap-4 mb-6">
          <div className="p-4 bg-slate-900 rounded-xl border border-slate-800">
            <div className="text-xs text-slate-500 mb-1">HP</div>
            <div className="text-white font-semibold">{vehicle.hp}</div>
          </div>
          <div className="p-4 bg-slate-900 rounded-xl border border-slate-800">
            <div className="text-xs text-slate-500 mb-1">Movement</div>
            <div className="text-white font-semibold text-sm">{vehicle.movements}</div>
          </div>
          <div className="p-4 bg-slate-900 rounded-xl border border-slate-800">
            <div className="text-xs text-slate-500 mb-1">Arm Slots</div>
            <div className="text-white font-semibold">{vehicle.armSlots}</div>
          </div>
        </div>

        <div className="grid md:grid-cols-2 gap-6">
          <div className="p-6 bg-slate-900 rounded-xl border border-slate-800">
            <h2 className="text-lg font-semibold text-cyan-400 mb-3">🛠️ Build Info</h2>
            <div className="space-y-2 text-sm">
              <div><span className="text-slate-500">Fragments:</span> <span className="text-slate-300">{vehicle.fragments}</span></div>
              <div><span className="text-slate-500">Location:</span> <span className="text-slate-300">{vehicle.buildLocation}</span></div>
              <div><span className="text-slate-500">Cost:</span> <span className="text-slate-300">{vehicle.buildCost}</span></div>
            </div>
          </div>

          <div className="p-6 bg-slate-900 rounded-xl border border-slate-800">
            <h2 className="text-lg font-semibold text-cyan-400 mb-3">⭐ Best Feature</h2>
            <p className="text-slate-300">{vehicle.bestFeature}</p>
          </div>
        </div>

        {vehicle.upgrades.length > 0 && (
          <div className="mt-6 p-6 bg-slate-900 rounded-xl border border-slate-800">
            <h2 className="text-lg font-semibold text-cyan-400 mb-3">⬆️ Upgrades</h2>
            <ul className="space-y-2">
              {vehicle.upgrades.map((up, i) => (
                <li key={i} className="text-slate-300 text-sm">• {up}</li>
              ))}
            </ul>
          </div>
        )}

        <div className="mt-8 p-6 bg-slate-900 rounded-xl border border-slate-800">
          <h2 className="text-lg font-semibold text-cyan-400 mb-3">❓ FAQ</h2>
          <div className="space-y-4">
            <div>
              <div className="font-medium text-white mb-1">What is the best arm loadout for the {vehicle.name}?</div>
              <div className="text-slate-400 text-sm">{vehicle.bestFeature}</div>
            </div>
            <div>
              <div className="font-medium text-white mb-1">How deep can the {vehicle.name} go?</div>
              <div className="text-slate-400 text-sm">{vehicle.depth}</div>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
