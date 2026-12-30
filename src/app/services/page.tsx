import Link from "next/link";
import Faq from "@/components/Faq";
import Reveal from "@/components/Reveal";
import { services } from "@/lib/data";

export default function Services() {
  return (
    <>
      <section className="mx-auto max-w-6xl px-5 pb-10 pt-24">
        <h1 className="text-5xl font-medium tracking-tight md:text-7xl">Services</h1>
        <p className="mt-6 max-w-2xl text-lg text-muted">See what each service covers and when it is useful. Choose an option and the contact form opens with it selected.</p>
        <nav className="mt-10 flex flex-wrap gap-3">
          {services.map((s) => <a key={s.slug} href={`#${s.slug}`} className="rounded-full border border-line bg-white px-5 py-2 text-sm transition duration-300 hover:border-teal hover:text-teal">{s.name}</a>)}
        </nav>
      </section>
      <div className="mx-auto max-w-6xl px-5">
        {services.map((s) => (
          <section key={s.slug} id={s.slug} className="scroll-mt-20 border-t border-line py-16">
            <Reveal className="grid gap-10 md:grid-cols-2">
              <div>
                <h2 className="text-4xl font-medium tracking-tight">{s.name}</h2>
                <p className="mt-5 text-lg leading-relaxed text-muted">{s.about}</p>
                <Link href={`/contact?service=${s.slug}`} className="mt-8 inline-block rounded-full bg-night px-7 py-3 font-semibold text-bone transition duration-300 hover:bg-teal">Enquire about {s.name}</Link>
              </div>
              <div className="rounded-3xl border border-line bg-white p-8">
                <p className="text-sm text-muted">Useful when</p>
                <p className="mt-2 text-xl">{s.when}</p>
                <p className="mt-8 text-sm text-muted">You can ask for</p>
                <ul className="mt-2 divide-y divide-line">{s.items.map((t) => <li key={t} className="py-3">{t}</li>)}</ul>
              </div>
            </Reveal>
          </section>
        ))}
      </div>
      <Faq />
    </>
  );
}
