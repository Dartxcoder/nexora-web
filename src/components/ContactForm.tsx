"use client";
import { useState, type FormEvent } from "react";
import { motion } from "motion/react";
import { services } from "@/lib/data";

const field = "mt-2 w-full border-b border-line bg-transparent py-2 text-lg outline-none transition-colors duration-500 focus:border-teal";

export default function ContactForm({ slug }: { slug?: string }) {
  const [status, setStatus] = useState<"idle" | "sending" | "sent" | "error">("idle");
  const [topic, setTopic] = useState(services.find((x) => x.slug === slug)?.name ?? (slug ? "Something else" : services[0].name));
  const [need, setNeed] = useState("");
  const options = services.find((x) => x.name === topic)?.items ?? [];
  async function send(e: FormEvent<HTMLFormElement>) {
    e.preventDefault();
    const form = e.currentTarget;
    const key = process.env.NEXT_PUBLIC_WEB3FORMS_KEY;
    if (!key) return setStatus("error");
    setStatus("sending");
    try {
      const res = await fetch("https://api.web3forms.com/submit", {
        method: "POST",
        headers: { "Content-Type": "application/json", Accept: "application/json" },
        body: JSON.stringify({ ...Object.fromEntries(new FormData(form)), access_key: key, service: topic, requirement: need, subject: `New Nexora enquiry: ${topic}` }),
      });
      if (!(await res.json()).success) throw new Error();
      form.reset();
      setStatus("sent");
    } catch {
      setStatus("error");
    }
  }
  return (
    <form onSubmit={send} className="space-y-8 rounded-3xl border border-line bg-white p-7 md:p-10">
      <fieldset>
        <legend className="mb-3 text-sm text-muted">What do you need help with?</legend>
        <div className="flex flex-wrap gap-2">
          {[...services, { name: "Something else" }].map((x) => (
            <button type="button" key={x.name} aria-pressed={topic === x.name} onClick={() => { setTopic(x.name); setNeed(""); }} className={`relative cursor-pointer rounded-full border border-line px-4 py-2 text-sm transition-colors duration-500 ${topic === x.name ? "text-white" : "hover:border-teal"}`}>
              {topic === x.name && <motion.span layoutId="topic" className="absolute inset-0 rounded-full bg-teal" />}
              <span className="relative">{x.name}</span>
            </button>
          ))}
        </div>
      </fieldset>
      {options.length > 0 && (
        <label className="block text-sm text-muted">More specifically (optional)
          <select value={need} onChange={(e) => setNeed(e.target.value)} className={field}>
            <option value="">Not sure yet</option>
            {options.map((o) => <option key={o}>{o}</option>)}
          </select>
        </label>
      )}
      <label className="block text-sm text-muted">Name<input name="name" required maxLength={100} className={field} /></label>
      <label className="block text-sm text-muted">Email<input name="email" type="email" required maxLength={150} className={field} /></label>
      <label className="block text-sm text-muted">Phone (optional)<input name="phone" type="tel" inputMode="numeric" pattern="[0-9]{10}" maxLength={10} title="Write a 10 digit number" className={field} /><span className="mt-1 block text-xs">Write a 10 digit number</span></label>
      <label className="block text-sm text-muted">Project details<textarea name="message" placeholder={`Tell us about your ${topic === "Something else" ? "requirement" : topic.toLowerCase() + " requirement"}`} required rows={4} maxLength={3000} className={field} /></label>
      <input type="checkbox" name="botcheck" tabIndex={-1} autoComplete="off" aria-hidden className="hidden" />
      <button disabled={status === "sending"} className="cursor-pointer rounded-full bg-night px-8 py-3 font-semibold text-bone transition duration-300 hover:bg-teal disabled:opacity-60">
        {status === "sending" ? "Sending…" : "Send message"}
      </button>
      <p role="status" className={status === "error" ? "text-red-700" : "text-teal"}>
        {status === "sent" && "Message sent. We’ll reply by email."}
        {status === "error" && "Message not sent. Please try again."}
      </p>
    </form>
  );
}
