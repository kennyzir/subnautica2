import Link from "next/link";
import type { Metadata } from "next";

export const metadata: Metadata = {
  title: "Walkthrough",
  description: "Complete Subnautica 2 walkthrough — step-by-step guide to survive the alien ocean and uncover its mysteries.",
};

const chapters = [
  {
    slug: "lifepod",
    title: "The Lifepod — First Hours",
    description: "Escape the wreckage, use the Fabricator, craft your first tools.",
    icon: "🚨",
    difficulty: "Beginner",
  },
  {
    slug: "early-exploration",
    title: "Early Exploration",
    description: "Find Scanner, build a small base, start gathering resources.",
    icon: "🔍",
    difficulty: "Beginner",
  },
  {
    slug: "angel-comb",
    title: "Angel Comb — First Mutation",
    description: "Locate the Angel Comb, clear the Bloom Infested area, get your first adaptation.",
    icon: "✨",
    difficulty: "Intermediate",
  },
  {
    slug: "base-building",
    title: "Base Building",
    description: "Expand your habitat, set up power, create a permanent home.",
    icon: "🏗️",
    difficulty: "Intermediate",
  },
  {
    slug: "tadpole-pens",
    title: "Tadpole Pens",
    description: "Navigate the volcanic biome, find the ancient structure.",
    icon: "🐛",
    difficulty: "Advanced",
  },
  {
    slug: "deep-exploration",
    title: "Deep Exploration",
    description: "Lava Zone, Lost River, and beyond.",
    icon: "🌋",
    difficulty: "Expert",
  },
];

export default function WalkthroughPage() {
  return (
    <div className="py-12 px-4 bg-slate-950 min-h-screen">
      <div className="max-w-4xl mx-auto">
        <div className="mb-8">
          <h1 className="text-4xl font-bold text-white mb-2">📖 Walkthrough</h1>
          <p className="text-slate-400">Step-by-step survival guide for Subnautica 2 — from your first breath to the deepest depths.</p>
        </div>

        <div className="space-y-4">
          {chapters.map((chapter, index) => (
            <div
              key={chapter.slug}
              className="p-6 bg-slate-900 rounded-xl border border-slate-800 hover:border-cyan-600 transition"
            >
              <div className="flex items-center gap-4">
                <div className="text-3xl">{chapter.icon}</div>
                <div className="flex-1">
                  <div className="flex items-center gap-3 mb-1">
                    <span className="text-xs text-slate-600 font-mono">Chapter {String(index + 1).padStart(2, "0")}</span>
                    <span className={`text-xs px-2 py-0.5 rounded ${
                      chapter.difficulty === "Beginner" ? "bg-green-900/50 text-green-400" :
                      chapter.difficulty === "Intermediate" ? "bg-yellow-900/50 text-yellow-400" :
                      chapter.difficulty === "Advanced" ? "bg-orange-900/50 text-orange-400" :
                      "bg-red-900/50 text-red-400"
                    }`}>
                      {chapter.difficulty}
                    </span>
                  </div>
                  <div className="font-semibold text-white text-lg">{chapter.title}</div>
                  <p className="text-sm text-slate-400 mt-1">{chapter.description}</p>
                </div>
                <div className="text-cyan-400">→</div>
              </div>
            </div>
          ))}
        </div>
      </div>
    </div>
  );
}
