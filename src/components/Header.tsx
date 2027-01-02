"use client";
import Image from "next/image";
import Link from "next/link";
import { usePathname } from "next/navigation";
import { useEffect, useState } from "react";
import { AnimatePresence, motion } from "motion/react";
import logo from "@/assets/logo.png";

const links = [["/", "Home"], ["/services", "Services"], ["/contact", "Contact"]];
const ease = [0.22, 1, 0.36, 1] as const;

export default function Header() {
  const path = usePathname();
  const [open, setOpen] = useState(false);
  const close = () => setOpen(false);

  useEffect(() => {
    if (!open) return;
    const onKey = (e: KeyboardEvent) => e.key === "Escape" && setOpen(false);
    document.documentElement.style.overflow = "hidden";
    window.addEventListener("keydown", onKey);
    return () => {
      document.documentElement.style.overflow = "";
      window.removeEventListener("keydown", onKey);
    };
  }, [open]);

  return (
    <>
      <header className="sticky top-0 z-40 border-b border-line bg-bone/90 text-ink backdrop-blur">
        <div className="mx-auto flex h-16 max-w-6xl items-center gap-2 px-5">
          <button type="button" onClick={() => setOpen(true)} aria-expanded={open} aria-label="Open menu" className="-ml-2 flex size-11 cursor-pointer flex-col items-center justify-center gap-1.5 md:hidden">
            <span className="h-0.5 w-6 rounded bg-ink" />
            <span className="h-0.5 w-6 rounded bg-ink" />
            <span className="h-0.5 w-6 rounded bg-ink" />
          </button>
          <Link href="/" className="flex items-center"><Image src={logo} alt="Bayiki home" priority className="h-9 w-auto" /></Link>
          <nav className="ml-auto hidden gap-7 text-sm md:flex">
            {links.map(([href, label]) => (
              <Link key={href} href={href} className={`relative py-2 transition-colors hover:text-ink ${path === href ? "text-ink" : "text-muted"}`}>
                {label}
                {path === href && <motion.span layoutId="nav" className="absolute inset-x-0 bottom-0 h-px bg-teal" />}
              </Link>
            ))}
          </nav>
        </div>
      </header>

      <AnimatePresence>
        {open && (
          <div className="fixed inset-0 z-50 md:hidden">
            <motion.div onClick={close} initial={{ opacity: 0 }} animate={{ opacity: 1 }} exit={{ opacity: 0 }} transition={{ duration: 0.4 }} className="absolute inset-0 bg-night/50 backdrop-blur-sm" />
            <motion.aside role="dialog" aria-modal="true" aria-label="Menu" data-lenis-prevent initial={{ x: "-100%" }} animate={{ x: 0 }} exit={{ x: "-100%" }} transition={{ duration: 0.5, ease }}
              className="absolute inset-y-0 left-0 flex w-[82%] max-w-xs flex-col overflow-y-auto rounded-r-3xl bg-bone shadow-2xl">
              <div className="flex items-center justify-between border-b border-line p-5">
                <Link href="/" onClick={close}><Image src={logo} alt="Bayiki home" className="h-10 w-auto" /></Link>
                <button type="button" autoFocus onClick={close} aria-label="Close menu" className="grid size-10 cursor-pointer place-items-center rounded-full border border-line text-2xl font-light">×</button>
              </div>
              <nav className="p-3">
                {links.map(([href, label], i) => (
                  <motion.div key={href} initial={{ opacity: 0, x: -18 }} animate={{ opacity: 1, x: 0 }} transition={{ delay: 0.15 + i * 0.06, duration: 0.45, ease }}>
                    <Link href={href} onClick={close} aria-current={path === href ? "page" : undefined}
                      className={`flex items-center justify-between rounded-xl px-4 py-3.5 text-lg transition-colors ${path === href ? "bg-white font-semibold text-teal" : "text-ink active:bg-white"}`}>
                      {label}<span aria-hidden className="text-muted">›</span>
                    </Link>
                  </motion.div>
                ))}
              </nav>
              <div className="mt-auto p-5">
                <Link href="/contact" onClick={close} className="block rounded-full bg-night py-3 text-center font-semibold text-bone">Start a project</Link>
              </div>
            </motion.aside>
          </div>
        )}
      </AnimatePresence>
    </>
  );
}
