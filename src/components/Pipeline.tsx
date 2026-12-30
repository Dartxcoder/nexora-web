"use client";
import { motion } from "motion/react";

const nodes = [["Incoming call", 40], ["Voice agent", 130], ["Automation", 220], ["Your software", 310]] as const;

export default function Pipeline() {
  return (
    <svg viewBox="0 0 420 390" className="mx-auto w-full max-w-md" role="img" aria-label="A call passes to a voice agent, then automation, then your software">
      {nodes.slice(1).map(([label, y], i) => (
        <g key={label} fill="none">
          <path d={`M210 ${y - 42}V${y}`} stroke="#ffffff30" />
          <path d={`M210 ${y - 42}V${y}`} pathLength={200} stroke="#93d5c0" strokeWidth={3} strokeLinecap="round" className="flow" style={{ animationDelay: `${i * 0.6}s` }} />
        </g>
      ))}
      {nodes.map(([label, y], i) => (
        <motion.g key={label} initial={{ opacity: 0, y: 10 }} animate={{ opacity: 1, y: 0 }} transition={{ delay: 0.3 + i * 0.25, duration: 0.9 }}>
          <rect x="80" y={y} width="260" height="48" rx="24" fill="#12383a" stroke="#ffffff26" />
          <circle cx="108" cy={y + 24} r="5" fill="#93d5c0" />
          <text x="210" y={y + 29} textAnchor="middle" fill="#f3f4ef" fontSize="15">{label}</text>
        </motion.g>
      ))}
    </svg>
  );
}
