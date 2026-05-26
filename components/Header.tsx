import Link from "next/link";
import { getNavItems } from "@/lib/gameConfig";

export default function Header() {
  const navItems = getNavItems();

  return (
    <header className="border-b border-slate-800 bg-slate-950 sticky top-0 z-50">
      <div className="max-w-6xl mx-auto px-4 py-4">
        <div className="flex items-center justify-between">
          <Link href="/" className="text-xl font-bold text-cyan-400 hover:text-cyan-300 transition">
            🏠 {navItems[0]?.label || "Subnautica 2"}
          </Link>
          <nav className="hidden md:flex gap-6">
            {navItems.map((item) => (
              <Link
                key={item.href}
                href={item.href}
                className="text-slate-300 hover:text-cyan-400 transition text-sm font-medium"
              >
                {item.label}
              </Link>
            ))}
          </nav>
          <div className="md:hidden text-slate-400 text-sm">☰ Menu</div>
        </div>
      </div>
    </header>
  );
}
