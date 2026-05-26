import Link from "next/link";
import type { Metadata } from "next";
import { getAllResources } from "@/lib/data";
import { getGameConfig } from "@/lib/gameConfig";

export const metadata: Metadata = {
  title: "Resources",
  description: "Complete list of all resources in Subnautica 2 — locations, crafting uses, and how to find them.",
};

export default function ResourcesPage() {
  const resources = getAllResources();
  const config = getGameConfig();

  return (
    <div className="py-12 px-4 bg-slate-950 min-h-screen">
      <div className="max-w-6xl mx-auto">
        <div className="mb-8">
          <h1 className="text-4xl font-bold text-white mb-2">⛏️ Resource Guide</h1>
          <p className="text-slate-400">Every resource in Subnautica 2 — where to find it and what it's used for.</p>
        </div>

        <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-4">
          {resources.map((resource) => (
            <Link
              key={resource.slug}
              href={`/resources/${resource.slug}`}
              className="p-5 bg-slate-900 rounded-xl border border-slate-800 hover:border-cyan-600 transition group"
            >
              <div className="flex items-start justify-between mb-2">
                <div className="font-semibold text-white group-hover:text-cyan-400 transition">
                  {resource.name}
                </div>
                <span className="text-xs px-2 py-0.5 bg-slate-800 text-slate-400 rounded">
                  {resource.type}
                </span>
              </div>
              <p className="text-sm text-slate-400 mb-3 line-clamp-2">{resource.description}</p>
              <div className="text-xs text-cyan-500">Used in: {resource.usedIn.slice(0, 2).join(", ")}</div>
            </Link>
          ))}
        </div>
      </div>
    </div>
  );
}
