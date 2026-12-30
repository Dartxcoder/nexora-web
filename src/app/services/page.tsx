import Link from "next/link";
import Reveal from "@/components/Reveal";
import { services } from "@/lib/data";

const slug = (s: string) => s.toLowerCase().replaceAll(" ", "-");

export default function Services() {
  return (
    <>
      <section className="bg-night px-5 py-24 text-bone">
        <Reveal className="mx-auto max-w-6xl">
          <h1 className="max-w-3xl text-5xl font-medium tracking-tight md:text-7xl">One team for the whole system.</h1>
          <p className="mt-6 max-w-lg text-lg text-bone/70">Pick the part you need, or combine them.</p>
          <nav className="mt-12 flex flex-wrap gap-3">
            {services.map((s) => <a key={s.name} href={`#${slug(s.name)}`} className="rounded-full border border-white/20 px-5 py-2 text-sm transition duration-300 hover:border-mint hover:text-mint">{s.name}</a>)}
          </nav>
        </Reveal>
      </section>
      <div className="mx-auto max-w-6xl px-5 py-16">
        {services.map((s) => (
          <section key={s.name} id={slug(s.name)} className="scroll-mt-20 border-b border-line py-16">
            <Reveal className="grid gap-10 md:grid-cols-2">
              <div>
                <h2 className="text-4xl font-medium tracking-tight">{s.name}</h2>
                <p className="mt-4 max-w-md text-lg text-muted">{s.text}</p>
                <Link href="/contact" className="mt-8 inline-block font-semibold text-teal underline underline-offset-8">Ask about this</Link>
              </div>
              <div className="rounded-3xl border border-line bg-white p-8 transition duration-500 hover:shadow-xl hover:shadow-night/5">
                <p className="text-sm text-muted">Useful when</p>
                <p className="mt-2 text-2xl leading-snug">{s.when}</p>
                <ul className="mt-8 divide-y divide-line border-t border-line">{s.items.map((t) => <li key={t} className="py-3">{t}</li>)}</ul>
              </div>
            </Reveal>
          </section>
        ))}
      </div>
    </>
  );
}
