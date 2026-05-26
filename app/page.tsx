import Link from "next/link";
import { getGameConfig } from "@/lib/gameConfig";

export default function HomePage() {
  const config = getGameConfig();

  return (
    <div className="flex flex-col">
      {/* Hero Section */}
      <section className="relative overflow-hidden bg-gradient-to-b from-cyan-950 to-slate-950 py-20 px-4">
        <div className="max-w-6xl mx-auto text-center">
          <div className="inline-block px-3 py-1 mb-4 text-xs font-medium bg-cyan-900/50 text-cyan-300 rounded-full border border-cyan-800">
            Early Access — {config.seo.version}
          </div>
          <h1 className="text-5xl md:text-6xl font-bold text-white mb-6">
            {config.seo.gameName}
            <span className="text-cyan-400"> Wiki & Guide</span>
          </h1>
          <p className="text-xl text-slate-300 max-w-2xl mx-auto mb-8">
            Complete survival guide: walkthroughs, resource locations, crafting recipes, creature bestiary, and vehicle upgrades.
          </p>
          <div className="flex flex-wrap gap-4 justify-center">
            <Link
              href="/walkthrough"
              className="px-6 py-3 bg-cyan-500 hover:bg-cyan-400 text-slate-950 font-bold rounded-lg transition"
            >
              Start Guide →
            </Link>
            <Link
              href="/resources"
              className="px-6 py-3 bg-slate-800 hover:bg-slate-700 text-white font-medium rounded-lg transition border border-slate-700"
            >
              Resources
            </Link>
          </div>
        </div>
      </section>

      {/* Quick Nav Grid */}
      <section className="py-16 px-4 bg-slate-950">
        <div className="max-w-6xl mx-auto">
          <h2 className="text-2xl font-bold text-white mb-8 text-center">Explore the Guide</h2>
          <div className="grid grid-cols-2 md:grid-cols-3 gap-4">
            {config.nav.map((item) => (
              <Link
                key={item.href}
                href={item.href}
                className="p-6 bg-slate-900 hover:bg-slate-800 rounded-xl border border-slate-800 hover:border-cyan-800 transition group"
              >
                <div className="text-3xl mb-2">
                  {item.label === "Walkthrough" && "📖"}
                  {item.label === "Resources" && "⛏️"}
                  {item.label === "Creatures" && "🦈"}
                  {item.label === "Crafting" && "🔧"}
                  {item.label === "Vehicles" && "🚤"}
                  {item.label === "Biomes" && "🌊"}
                </div>
                <div className="font-semibold text-white group-hover:text-cyan-400 transition">
                  {item.label}
                </div>
              </Link>
            ))}
          </div>
        </div>
      </section>

      {/* Featured Sections */}
      <section className="py-16 px-4 bg-slate-900">
        <div className="max-w-6xl mx-auto">
          <h2 className="text-2xl font-bold text-white mb-8">Popular Guides</h2>
          <div className="grid md:grid-cols-3 gap-6">
            <Link
              href="/resources/titanium"
              className="p-6 bg-slate-800 rounded-xl border border-slate-700 hover:border-cyan-600 transition"
            >
              <div className="text-sm text-cyan-400 mb-2">Resource</div>
              <div className="font-semibold text-white mb-1">Titanium Locations</div>
              <div className="text-sm text-slate-400">Most common resource — where to find it</div>
            </Link>
            <Link
              href="/crafting/survival-multitool"
              className="p-6 bg-slate-800 rounded-xl border border-slate-700 hover:border-cyan-600 transition"
            >
              <div className="text-sm text-cyan-400 mb-2">Crafting</div>
              <div className="font-semibold text-white mb-1">Survival Multitool</div>
              <div className="text-sm text-slate-400">First tool — how to craft it</div>
            </Link>
            <Link
              href="/vehicles/prawn-suit"
              className="p-6 bg-slate-800 rounded-xl border border-slate-700 hover:border-cyan-600 transition"
            >
              <div className="text-sm text-cyan-400 mb-2">Vehicle</div>
              <div className="font-semibold text-white mb-1">Prawn Suit Guide</div>
              <div className="text-sm text-slate-400">Drill arm + grappling — the ultimate tool</div>
            </Link>
          </div>
        </div>
      </section>

      {/* FAQ Preview */}
      <section className="py-16 px-4 bg-slate-950">
        <div className="max-w-3xl mx-auto">
          <h2 className="text-2xl font-bold text-white mb-6">Common Questions</h2>
          <div className="space-y-4">
            <div className="p-4 bg-slate-900 rounded-lg border border-slate-800">
              <div className="font-medium text-white mb-1">What is Subnautica 2?</div>
              <div className="text-sm text-slate-400">
                The sequel to Subnautica — an underwater survival game set on an alien ocean planet.
              </div>
            </div>
            <div className="p-4 bg-slate-900 rounded-lg border border-slate-800">
              <div className="font-medium text-white mb-1">How do I extend oxygen?</div>
              <div className="text-sm text-slate-400">
                Craft a Standard Air Tank (2x Titanium, 1x Rubber, 2x Silver) or find Oxygen Tunics in caves.
              </div>
            </div>
            <div className="p-4 bg-slate-900 rounded-lg border border-slate-800">
              <div className="font-medium text-white mb-1">What are Angel Combs?</div>
              <div className="text-sm text-slate-400">
                Special mutations that grant new abilities — essential for accessing deeper areas.
              </div>
            </div>
          </div>
        </div>
      </section>
    </div>
  );
}
