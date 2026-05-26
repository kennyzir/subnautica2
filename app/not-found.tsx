import Link from "next/link";

export default function NotFound() {
  return (
    <div className="min-h-screen bg-slate-950 flex items-center justify-center px-4">
      <div className="text-center">
        <div className="text-8xl mb-4">🦈</div>
        <h1 className="text-4xl font-bold text-white mb-4">404 — Page Not Found</h1>
        <p className="text-slate-400 mb-8">This page swam away into the deep ocean.</p>
        <Link href="/" className="px-6 py-3 bg-cyan-500 hover:bg-cyan-400 text-slate-950 font-bold rounded-lg transition">
          Return to Surface
        </Link>
      </div>
    </div>
  );
}
