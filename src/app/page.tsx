import Link from "next/link";
import Pipeline from "@/components/Pipeline";
import Process from "@/components/Process";
import Reveal from "@/components/Reveal";
import ServiceList from "@/components/ServiceList";
import Faq from "@/components/Faq";
import { services } from "@/lib/data";

export default function Home() {
  return (
    <>
      <section className="bg-night px-5 py-20 text-bone md:py-28">
        <div className="mx-auto grid max-w-6xl items-center gap-14 md:grid-cols-[1.15fr_1fr]">
          <Reveal>
            <h1 className="text-5xl font-medium leading-[1.05] tracking-tight md:text-7xl">Systems that keep your business moving.</h1>
            <p className="mt-7 max-w-md text-lg text-bone/70">Nexora builds automation, AI voice agents, web and mobile applications, and custom software.</p>
            <div className="mt-10 flex flex-wrap items-center gap-6">
              <Link href="/contact" className="rounded-full bg-mint px-7 py-3 font-semibold text-night transition duration-300 hover:bg-white">Discuss a project</Link>
              <Link href="/services" className="underline decoration-white/30 underline-offset-8 transition hover:decoration-mint">View services</Link>
            </div>
          </Reveal>
          <Pipeline />
        </div>
      </section>
      <section className="mx-auto max-w-6xl px-5 pt-28">
        <Reveal><h2 className="mb-12 max-w-xl text-4xl font-medium tracking-tight">Does any of this sound familiar?</h2></Reveal>
        <div className="grid border-t border-line md:grid-cols-3">
          {services.slice(0, 3).map((x, i) => (
            <Reveal key={x.name} delay={i * 0.12} className="border-b border-line py-8 md:pr-8">
              <p className="text-2xl leading-snug">{x.when}</p>
              <p className="mt-6 font-semibold text-teal">{x.name}</p>
            </Reveal>
          ))}
        </div>
      </section>
      <section className="mx-auto max-w-6xl px-5 py-28">
        <Reveal><h2 className="mb-12 text-4xl font-medium tracking-tight">What we do</h2></Reveal>
        <ServiceList />
      </section>
      <section className="border-t border-line bg-white px-5 py-28">
        <div className="mx-auto grid max-w-6xl gap-14 md:grid-cols-2">
          <h2 className="h-fit text-4xl font-medium tracking-tight md:sticky md:top-28">How a project runs</h2>
          <Process />
        </div>
      </section>
      <Faq />
    </>
  );
}
