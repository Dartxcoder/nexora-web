"use client";
import { useState } from "react";
import { AnimatePresence, motion } from "motion/react";
import { services } from "@/lib/data";

export default function ServiceList() {
  const [open, setOpen] = useState(0);
  return (
    <ul className="border-t border-line">
      {services.map((s, i) => (
        <li key={s.name} className="border-b border-line">
          <button onClick={() => setOpen(open === i ? -1 : i)} aria-expanded={open === i} className="flex w-full cursor-pointer items-center justify-between py-7 text-left transition-colors duration-300 hover:text-teal">
            <span className="text-2xl font-medium tracking-tight md:text-4xl">{s.name}</span>
            <motion.span aria-hidden animate={{ rotate: open === i ? 45 : 0 }} className="text-3xl font-light">+</motion.span>
          </button>
          <AnimatePresence initial={false}>
            {open === i && (
              <motion.div initial={{ height: 0, opacity: 0 }} animate={{ height: "auto", opacity: 1 }} exit={{ height: 0, opacity: 0 }} transition={{ duration: 0.5, ease: [0.22, 1, 0.36, 1] }} className="overflow-hidden">
                <div className="grid gap-6 pb-8 md:grid-cols-2">
                  <p className="max-w-md text-lg text-muted">{s.text}</p>
                  <ul className="space-y-2">{s.items.map((t) => <li key={t} className="border-l-2 border-teal pl-3">{t}</li>)}</ul>
                </div>
              </motion.div>
            )}
          </AnimatePresence>
        </li>
      ))}
    </ul>
  );
}
