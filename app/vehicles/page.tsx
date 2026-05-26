import Link from "next/link";
import type { Metadata } from "next";
import { getAllVehicles } from "@/lib/data";

export const metadata: Metadata = {
  title: "Vehicles",
  description: "Subnautica 2 vehicles guide — Seamoth, Prawn Suit, Cyclops, and Tadpole Submarine with stats, upgrades, and how to build.",
};

export default function VehiclesPage() {
  const vehicles = getAllVehicles();

  return (
    <div className="py-12 px-4 bg-slate-950 min-h-screen">
      <div className="max-w-6xl mx-auto">
        <div className="mb-8">
          <h1 className="text-4xl font-bold text-white mb-2">🚤 Vehicles</h1>
          <p className="text-slate-400">Every vehicle in Subnautica 2 — stats, upgrades, and how to build them.</p>
        </div>

        <div className="grid md:grid-cols-2 gap-6">
          {vehicles.map((vehicle) => (
            <Link
              key={vehicle.slug}
              href={`/vehicles/${vehicle.slug}`}
              className="p-6 bg-slate-900 rounded-xl border border-slate-800 hover:border-cyan-600 transition group"
            >
              <div className="flex items-start justify-between mb-3">
                <div className="text-2xl mb-1">
                  {vehicle.slug === "seamoth" && "🚤"}
                  {vehicle.slug === "prawn-suit" && "🦾"}
                  {vehicle.slug === "cyclops" && "🚢"}
                  {vehicle.slug === "tadpole-sub" && "🐛"}
                </div>
                <span className="text-xs px-2 py-0.5 bg-slate-800 text-slate-400 rounded">
                  Depth: {vehicle.depth}
                </span>
              </div>
              <div className="font-bold text-white text-lg mb-2 group-hover:text-cyan-400 transition">
                {vehicle.name}
              </div>
              <p className="text-sm text-slate-400 mb-3">{vehicle.description}</p>
              <div className="grid grid-cols-2 gap-2 text-xs text-slate-500">
                <div>HP: {vehicle.hp}</div>
                <div>Arm Slots: {vehicle.armSlots}</div>
              </div>
              <div className="mt-3 text-xs text-cyan-500">Best: {vehicle.bestFeature}</div>
            </Link>
          ))}
        </div>
      </div>
    </div>
  );
}
