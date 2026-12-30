"use client";
import { useState } from "react";
import { motion } from "motion/react";
import { faqs } from "@/lib/data";

function Item({ q, a }: { q: string; a: string }) {
  const [open, setOpen] = useState(false);
  return (
    <motion.div onViewportEnter={() => setOpen(true)} viewport={{ once: true, margin: "0px 0px -20% 0px" }} className="border-b border-line">
      <button onClick={() => setOpen(!open)} aria-expanded={open} className="flex w-full cursor-pointer items-center justify-between gap-4 py-6 text-left text-xl font-medium">
        {q}<motion.span aria-hidden animate={{ rotate: open ? 45 : 0 }} className="text-2xl text-teal">+</motion.span>
      </button>
      <motion.div initial={false} animate={{ height: open ? "auto" : 0, opacity: open ? 1 : 0 }} transition={{ duration: 0.7, ease: [0.22, 1, 0.36, 1] }} className="overflow-hidden">
        <p className="pb-6 leading-relaxed text-muted">{a}</p>
      </motion.div>
    </motion.div>
  );
}

export default function Faq() {
  return (
    <section className="mx-auto grid max-w-6xl gap-10 px-5 py-28 md:grid-cols-[1fr_1.5fr]">
      <h2 className="h-fit text-4xl font-medium tracking-tight md:sticky md:top-28">Before you get in touch</h2>
      <div>{faqs.map(([q, a]) => <Item key={q} q={q} a={a} />)}</div>
    </section>
  );
}
