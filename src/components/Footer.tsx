import Link from "next/link";
export default function Footer() {
  return (
    <footer className="bg-night px-5 pb-8 pt-20 text-bone">
      <div className="mx-auto max-w-6xl">
        <div className="flex flex-col justify-between gap-8 border-b border-white/15 pb-14 md:flex-row md:items-end">
          <p className="max-w-lg text-3xl font-medium leading-snug tracking-tight">Tell us which work takes too long. We will look at how software can do it.</p>
          <Link href="/contact" className="w-fit rounded-full bg-mint px-7 py-3 font-semibold text-night transition duration-300 hover:bg-white">Start a conversation</Link>
        </div>
        <p className="pt-6 text-sm text-bone/60">© {new Date().getFullYear()} Nexora</p>
      </div>
    </footer>
  );
}
