import Link from "next/link";
import { notFound } from "next/navigation";
import type { Metadata } from "next";
import { getResourceBySlug, getAllResources } from "@/lib/data";

interface Props {
  params: Promise<{ slug: string }>;
}

export async function generateStaticParams() {
  const resources = getAllResources();
  return resources.map((r) => ({ slug: r.slug }));
}

export async function generateMetadata({ params }: Props): Promise<Metadata> {
  const { slug } = await params;
  const resource = getResourceBySlug(slug);
  if (!resource) return {};
  return {
    title: `${resource.name} — Resource Guide`,
    description: `How to find ${resource.name} in Subnautica 2. ${resource.description}`,
  };
}

export default async function ResourcePage({ params }: Props) {
  const { slug } = await params;
  const resource = getResourceBySlug(slug);
  if (!resource) notFound();

  return (
    <div className="py-12 px-4 bg-slate-950 min-h-screen">
      <div className="max-w-4xl mx-auto">
        {/* Breadcrumb */}
        <nav className="text-sm text-slate-500 mb-6">
          <Link href="/resources" className="hover:text-cyan-400">Resources</Link>
          <span className="mx-2">›</span>
          <span className="text-white">{resource.name}</span>
        </nav>

        <div className="mb-6">
          <div className="flex items-center gap-3 mb-2">
            <h1 className="text-4xl font-bold text-white">{resource.name}</h1>
            <span className="px-3 py-1 bg-slate-800 text-slate-400 rounded text-sm">{resource.type}</span>
          </div>
          <p className="text-lg text-slate-300">{resource.description}</p>
        </div>

        <div className="grid md:grid-cols-2 gap-6">
          <div className="p-6 bg-slate-900 rounded-xl border border-slate-800">
            <h2 className="text-lg font-semibold text-cyan-400 mb-3">📍 Locations</h2>
            <ul className="space-y-2">
              {resource.locations.map((loc, i) => (
                <li key={i} className="text-slate-300 text-sm">• {loc}</li>
              ))}
            </ul>
          </div>

          <div className="p-6 bg-slate-900 rounded-xl border border-slate-800">
            <h2 className="text-lg font-semibold text-cyan-400 mb-3">🔧 Used In</h2>
            <ul className="space-y-2">
              {resource.usedIn.map((item, i) => (
                <li key={i} className="text-slate-300 text-sm">• {item}</li>
              ))}
            </ul>
          </div>
        </div>

        {/* FAQ Schema */}
        <div className="mt-8 p-6 bg-slate-900 rounded-xl border border-slate-800">
          <h2 className="text-lg font-semibold text-cyan-400 mb-3">❓ FAQ</h2>
          <div className="space-y-4">
            <div>
              <div className="font-medium text-white mb-1">Where can I find {resource.name}?</div>
              <div className="text-slate-400 text-sm">{resource.locations[0]}</div>
            </div>
            <div>
              <div className="font-medium text-white mb-1">What is {resource.name} used for?</div>
              <div className="text-slate-400 text-sm">{resource.usedIn.slice(0, 2).join(", ")}</div>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
