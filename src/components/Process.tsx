"use client";
import { useRef } from "react";
import { motion, useScroll, useSpring } from "motion/react";
import Reveal from "./Reveal";

const steps = [
  ["Understand", "We learn how the work is done today and where time is lost."],
  ["Design", "You review the screens and the flow before development starts."],
  ["Build", "We develop in stages, so you can see progress and give feedback."],
  ["Launch", "We test, deploy and hand over the working product."],
];

export default function Process() {
  const ref = useRef<HTMLOListElement>(null);
  const { scrollYProgress } = useScroll({ target: ref, offset: ["start 75%", "end 55%"] });
  const scaleY = useSpring(scrollYProgress, { stiffness: 70, damping: 22 });
  return (
    <ol ref={ref} className="relative space-y-14 pl-10">
      <span className="absolute inset-y-0 left-0 w-px bg-line" />
      <motion.span style={{ scaleY }} className="absolute inset-y-0 left-0 w-px origin-top bg-teal" />
      {steps.map(([title, text]) => (
        <li key={title}>
          <Reveal>
            <h3 className="text-2xl font-medium">{title}</h3>
            <p className="mt-2 max-w-md text-muted">{text}</p>
          </Reveal>
        </li>
      ))}
    </ol>
  );
}
