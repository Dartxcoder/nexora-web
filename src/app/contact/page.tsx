import ContactForm from "@/components/ContactForm";
import Faq from "@/components/Faq";
import Reveal from "@/components/Reveal";

const email = "bayiki9787@gmail.com"; // put your mail ID here

const next = [["You send the form", "Choose a service and describe your need."], ["We read it", "We may ask a few questions by email."], ["We discuss the plan", "Scope, timeline and cost are agreed before work starts."]];
const founders = [["Priyanshu Chaurasiya", "Founder"], ["Divyanshu Ojha", "Co-founder"]];

export default async function Contact({ searchParams }: { searchParams: Promise<{ service?: string }> }) {
  const { service } = await searchParams;
  return (
    <>
      <section className="px-5 py-20">
        <div className="mx-auto grid max-w-6xl items-start gap-14 md:grid-cols-[1fr_1.1fr]">
          <Reveal>
            <h1 className="text-5xl font-medium tracking-tight md:text-7xl">Let’s talk about your project.</h1>
            <p className="mt-6 max-w-md text-lg text-muted">Share your idea or problem. It helps to mention your goal, who will use the product, what you already have and any date you are working towards.</p>
            <p className="mt-4 text-muted">
              Email: <a href={`mailto:${email}`} className="break-all underline underline-offset-4 hover:text-teal">{email}</a>
            </p>
            <ol className="mt-14 space-y-7 border-l border-line pl-7">
              {next.map(([t, d]) => (
                <li key={t} className="relative">
                  <span className="absolute -left-8 top-2 size-2 rounded-full bg-teal" />
                  <h2 className="text-xl font-medium">{t}</h2>
                  <p className="text-muted">{d}</p>
                </li>
              ))}
            </ol>
          </Reveal>
          <Reveal delay={0.15} className="text-ink"><ContactForm key={service} slug={service} /></Reveal>
        </div>
      </section>
      <section className="mx-auto max-w-6xl px-5 pt-24">
        <h2 className="mb-10 text-4xl font-medium tracking-tight">The people behind Bayiki</h2>
        <div className="grid gap-5 md:grid-cols-2">
          {founders.map(([name, role], i) => (
            <Reveal key={name} delay={i * 0.12}>
              <div className="rounded-3xl border border-line bg-white p-8 transition duration-500 hover:-translate-y-1">
                <p className="text-3xl font-medium">{name}</p>
                <p className="mt-1 text-teal">{role}</p>
              </div>
            </Reveal>
          ))}
        </div>
      </section>
      <Faq />
    </>
  );
}