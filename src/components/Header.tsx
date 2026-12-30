"use client";
import Link from "next/link";
import { usePathname } from "next/navigation";
import { motion } from "motion/react";

export default function Header() {
  const path = usePathname();
  return (
    <header className="sticky top-0 z-50 border-b border-white/10 bg-night/95 text-bone backdrop-blur">
      <div className="mx-auto flex h-16 max-w-6xl items-center justify-between px-5">
        <Link href="/" className="text-lg font-semibold tracking-tight">Nexora</Link>
        <nav className="flex gap-5 text-sm sm:gap-9">
          {[["/", "Home"], ["/services", "Services"], ["/contact", "Contact"]].map(([href, label]) => (
            <Link key={href} href={href} className={`relative py-2 transition-colors hover:text-white ${path === href ? "text-white" : "text-bone/60"}`}>
              {label}
              {path === href && <motion.span layoutId="nav" className="absolute inset-x-0 bottom-0 h-px bg-mint" />}
            </Link>
          ))}
        </nav>
      </div>
    </header>
  );
}
