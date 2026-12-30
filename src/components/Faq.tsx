import Reveal from "./Reveal";
import { faqs } from "@/lib/data";

export default function Faq() {
  return (
    <section className="mx-auto grid max-w-6xl gap-10 px-5 py-28 md:grid-cols-[1fr_1.4fr]">
      <h2 className="text-4xl font-medium tracking-tight">Common questions</h2>
      <Reveal>
        {faqs.map(([q, a]) => (
          <details key={q} className="group border-b border-line py-5">
            <summary className="cursor-pointer text-xl transition-colors hover:text-teal">{q}</summary>
            <p className="mt-3 text-muted">{a}</p>
          </details>
        ))}
      </Reveal>
    </section>
  );
}
