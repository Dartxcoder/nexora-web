"use client";
import Link from "next/link";
import { usePathname } from "next/navigation";
import { useState } from "react";
import { AnimatePresence, motion } from "motion/react";

const links = [["/", "Home"], ["/services", "Services"], ["/contact", "Contact"]];

export default function Header() {
  const [open, setOpen] = useState(false);
  const path = usePathname();
  return (
    <header className="sticky top-0 z-50 border-b border-line bg-bone/90 text-ink backdrop-blur">
      <div className="mx-auto flex h-16 max-w-6xl items-center justify-between px-5">
        <Link href="/" className="text-[30px] font-bold tracking-tight">Bayiki</Link>
        <nav className="hidden gap-9 text-sm md:flex">
          {links.map(([href, label]) => (
            <Link key={href} href={href} className={`relative py-2 transition-colors hover:text-ink ${path === href ? "text-ink" : "text-muted"}`}>
              {label}
              {path === href && <motion.span layoutId="nav" className="absolute inset-x-0 bottom-0 h-px bg-teal" />}
            </Link>
          ))}
        </nav>
        <button type="button" onClick={() => setOpen(!open)} onKeyDown={(e) => e.key === "Escape" && setOpen(false)} aria-expanded={open} aria-controls="menu" aria-label={open ? "Close menu" : "Open menu"} className="-mr-2 flex size-11 cursor-pointer flex-col items-center justify-center gap-1.5 md:hidden">
          <motion.span animate={open ? { rotate: 45, y: 8 } : { rotate: 0, y: 0 }} className="h-0.5 w-6 rounded bg-ink" />
          <motion.span animate={{ opacity: open ? 0 : 1 }} className="h-0.5 w-6 rounded bg-ink" />
          <motion.span animate={open ? { rotate: -45, y: -8 } : { rotate: 0, y: 0 }} className="h-0.5 w-6 rounded bg-ink" />
        </button>
      </div>
      <AnimatePresence>
        {open && (
          <motion.nav id="menu" initial={{ height: 0, opacity: 0 }} animate={{ height: "auto", opacity: 1 }} exit={{ height: 0, opacity: 0 }} transition={{ duration: 0.35 }} className="absolute inset-x-0 top-16 overflow-hidden border-b border-line bg-bone shadow-xl md:hidden">
            {links.map(([href, label]) => (
              <Link key={href} href={href} onClick={() => setOpen(false)} aria-current={path === href ? "page" : undefined} className={`block border-t border-line px-5 py-4 text-lg ${path === href ? "font-semibold text-teal" : ""}`}>{label}</Link>
            ))}
          </motion.nav>
        )}
      </AnimatePresence>
    </header>
  );
}
