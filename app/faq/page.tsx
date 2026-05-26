import { getAllFAQ } from "@/lib/data";
import { FAQSchema } from "@/components/FAQSchema";
import type { Metadata } from "next";

export const metadata: Metadata = {
  title: "FAQ",
  description: "Frequently asked questions about Subnautica 2 — gameplay tips, crafting, creatures, and survival guide.",
};

export default function FAQPage() {
  const faqs = getAllFAQ();

  return (
    <>
      <FAQSchema />
      <div className="py-12 px-4 bg-slate-950 min-h-screen">
        <div className="max-w-3xl mx-auto">
          <div className="mb-8">
            <h1 className="text-4xl font-bold text-white mb-2">❓ FAQ</h1>
            <p className="text-slate-400">Common questions about Subnautica 2 survival guide.</p>
          </div>

          <div className="space-y-4">
            {faqs.map((faq, i) => (
              <div key={i} className="p-6 bg-slate-900 rounded-xl border border-slate-800">
                <div className="font-semibold text-white mb-2">{faq.question}</div>
                <div className="text-slate-400 text-sm leading-relaxed">{faq.answer}</div>
              </div>
            ))}
          </div>
        </div>
      </div>
    </>
  );
}
