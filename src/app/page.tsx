import Link from "next/link";
import Faq from "@/components/Faq";
import Reveal from "@/components/Reveal";
import ServiceGrid from "@/components/ServiceGrid";
import { services } from "@/lib/data";

const values = [
  ["Understanding first", "We begin with your goal and the people who will use the product, before choosing any technology."],
  ["Visible progress", "Work is developed in stages, so you can see it taking shape and share feedback early."],
  ["Plain communication", "We explain options in simple words, so you can decide without needing a technical background."],
  ["Room to grow", "We plan the structure so that new features can be added when your needs change."],
];

const steps = [["Understand", "We discuss your goal, your users and your current way of working, then note the requirement."], ["Design", "We prepare the user flow and screens. You review them and suggest changes."], ["Build", "Development happens in stages, with your feedback taken along the way."], ["Launch", "We test the product, deploy it and walk you through how to use it."]];

export default function Home() {
  return (
    <>
      <section className="px-5 pb-20 pt-24 text-center md:pt-32">
        <Reveal className="mx-auto max-w-4xl">
          <h1 className="text-5xl font-medium leading-[1.05] tracking-tight md:text-7xl">Technology built <span className="text-teal">around your business.</span></h1>
          <p className="mx-auto mt-7 max-w-xl text-lg text-muted">Bayiki is a technology service provider. We design and develop websites, apps and software, and set up automation and AI agents, based on what your work actually needs.</p>
          <div className="mt-10 flex flex-wrap justify-center gap-4">
            <Link href="/contact" className="rounded-full bg-night px-7 py-3 font-semibold text-bone transition duration-300 hover:bg-teal">Start a project</Link>
            <Link href="/services" className="rounded-full border border-line bg-white px-7 py-3 font-semibold transition duration-300 hover:border-ink">See all services</Link>
          </div>
        </Reveal>
      </section>
      <section className="mx-auto max-w-6xl px-5 pb-24">
        <h2 className="text-4xl font-medium tracking-tight">What we offer</h2>
        <p className="mb-10 mt-4 max-w-2xl text-lg text-muted">Take a single service or combine several in one project, so the parts are planned to work together.</p>
        <ServiceGrid />
      </section>
      <section className="border-y border-line bg-white px-5 py-24">
        <div className="mx-auto max-w-6xl">
          <h2 className="mb-12 max-w-2xl text-balance text-4xl font-medium tracking-tight">What you can expect while working with us</h2>
          <div className="grid gap-x-14 gap-y-10 md:grid-cols-2">
            {values.map(([h, d]) => (
              <Reveal key={h} className="border-l-2 border-teal pl-6">
                <h3 className="text-2xl font-medium">{h}</h3>
                <p className="mt-3 leading-relaxed text-muted">{d}</p>
              </Reveal>
            ))}
          </div>
        </div>
      </section>
      <section className="mx-auto max-w-6xl px-5 py-24">
        <h2 className="mb-8 text-4xl font-medium tracking-tight">Where we can help</h2>
        {services.map((s) => (
          <Reveal key={s.slug}>
            <Link href={`/contact?service=${s.slug}`} className="grid gap-2 border-b border-line py-6 transition-colors duration-300 hover:text-teal md:grid-cols-[1.6fr_1fr]">
              <span className="text-xl">{s.when}</span><span className="font-semibold md:text-right">{s.name} →</span>
            </Link>
          </Reveal>
        ))}
      </section>
      <section className="bg-night px-5 py-24 text-bone">
        <div className="mx-auto max-w-6xl">
          <h2 className="mb-12 text-4xl font-medium tracking-tight">How we work</h2>
          <div className="grid gap-8 sm:grid-cols-2 lg:grid-cols-4">
            {steps.map(([t, d], i) => (
              <Reveal key={t} delay={i * 0.12} className="border-t border-bone/20 pt-6">
                <h3 className="text-2xl text-mint">{t}</h3>
                <p className="mt-3 text-bone/70">{d}</p>
              </Reveal>
            ))}
          </div>
        </div>
      </section>
      <Faq />
    </>
  );
}
