export type Section = [string, string[]];

export default function LegalPage({ title, intro, sections }: { title: string; intro: string; sections: Section[] }) {
  const id = (i: number) => `section-${i + 1}`;
  return (
    <div className="mx-auto max-w-6xl px-5 py-20">
      <h1 className="text-balance text-4xl font-medium tracking-tight md:text-6xl">{title}</h1>
      <p className="mt-6 max-w-2xl text-lg leading-relaxed text-muted">{intro}</p>
      <p className="mt-3 text-sm text-muted">Last updated: 2 January 2027</p>
      <div className="mt-14 grid gap-12 md:grid-cols-[16rem_1fr]">
        <nav aria-label="On this page" className="h-fit text-sm md:sticky md:top-24 md:max-h-[75vh] md:overflow-auto">
          {sections.map(([h], i) => <a key={h} href={`#${id(i)}`} className="block border-b border-line py-2 hover:text-teal">{i + 1}. {h}</a>)}
        </nav>
        <div>
          {sections.map(([h, points], i) => (
            <section key={h} id={id(i)} className="scroll-mt-24 border-t border-line py-8">
              <h2 className="text-2xl font-medium">{i + 1}. {h}</h2>
              {points.map((t, j) => <p key={j} className="mt-4 leading-relaxed text-muted">{i + 1}.{j + 1} {t}</p>)}
            </section>
          ))}
        </div>
      </div>
    </div>
  );
}
