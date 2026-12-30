"use client";
import Link from "next/link";
import { usePathname } from "next/navigation";
import { motion } from "motion/react";

export default function Header() {
  const path = usePathname();
  return (
    <header className="sticky top-0 z-50 border-b border-line bg-bone/90 text-ink backdrop-blur">
      <div className="mx-auto flex h-16 max-w-6xl items-center justify-between px-5">
        <Link href="/" className="text-[30px] font-bold tracking-tight">Bayiki</Link>
        <nav className="flex gap-5 text-sm sm:gap-9">
          {[["/", "Home"], ["/services", "Services"], ["/contact", "Contact"]].map(([href, label]) => (
            <Link key={href} href={href} className={`relative py-2 transition-colors hover:text-ink ${path === href ? "text-ink" : "text-muted"}`}>
              {label}
              {path === href && <motion.span layoutId="nav" className="absolute inset-x-0 bottom-0 h-px bg-teal" />}
            </Link>
          ))}
        </nav>
      </div>
    </header>
  );
}
