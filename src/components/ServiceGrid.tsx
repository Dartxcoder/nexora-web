import Link from "next/link";
import Reveal from "./Reveal";
import { services } from "@/lib/data";

export default function ServiceGrid({ detailed = false }: { detailed?: boolean }) {
  return (
    <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-4">
      {services.map((s, i) => (
        <Reveal key={s.name} delay={(i % 3) * 0.1} className="h-full">
          <Link href={detailed ? `/contact?service=${s.slug}` : `/services#${s.slug}`} className="group flex h-full flex-col rounded-2xl border border-line bg-white p-7 transition duration-500 hover:-translate-y-1 hover:border-teal hover:shadow-xl hover:shadow-night/5">
            <h3 className="text-2xl font-medium tracking-tight">{s.name}</h3>
            <p className="mt-3 text-muted">{s.text}</p>
            {detailed && <ul className="mt-6 divide-y divide-line border-t border-line text-sm">{s.items.map((t) => <li key={t} className="py-2.5">{t}</li>)}</ul>}
            <span className="mt-auto pt-6 text-sm font-semibold text-teal">{detailed ? "Discuss this" : "Learn more"} <span className="inline-block transition duration-500 group-hover:translate-x-1">→</span></span>
          </Link>
        </Reveal>
      ))}
    </div>
  );
}
