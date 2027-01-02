import Link from "next/link";
export default function Footer() {
  return (
    <footer className="bg-night px-5 pb-8 pt-20 text-bone">
      <div className="mx-auto max-w-6xl">
        <div className="flex flex-col justify-between gap-8 border-b border-bone/15 pb-14 md:flex-row md:items-end">
          <p className="max-w-lg text-3xl font-medium leading-snug tracking-tight">Whatever you need built in code, tell us about it.</p>
          <Link href="/contact" className="w-fit rounded-full bg-mint px-7 py-3 font-semibold text-night">Start a conversation</Link>
        </div>
        <div className="flex flex-wrap justify-between gap-4 pt-6 text-sm text-bone/70">
          <p>© {new Date().getFullYear()} Bayiki</p>
          <nav className="flex gap-5"><Link href="/terms" className="hover:text-bone">Terms and Conditions</Link><Link href="/disclaimer" className="hover:text-bone">Disclaimer</Link></nav>
        </div>
      </div>
    </footer>
  );
}
