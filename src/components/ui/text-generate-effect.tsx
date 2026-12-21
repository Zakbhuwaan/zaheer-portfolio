"use client";
// Adapted from Aceternity UI's free text-generate-effect registry source.
// See THIRD_PARTY_NOTICES.md for provenance and accessibility modifications.
import { useEffect } from "react";
import {
  motion,
  stagger,
  useAnimate,
  useInView,
  useReducedMotion,
} from "motion/react";
import { cn } from "@/lib/utils";

export function TextGenerateEffect({
  words,
  className,
  duration = 0.6,
}: {
  words: string;
  className?: string;
  duration?: number;
}) {
  const [scope, animate] = useAnimate();
  const reducedMotion = useReducedMotion();
  const inView = useInView(scope, { once: true });
  useEffect(() => {
    if (!inView || reducedMotion) return;
    const controls = animate(
      ".generated-word",
      { opacity: [0.3, 1], filter: ["blur(3px)", "blur(0px)"] },
      { duration, delay: stagger(0.08) },
    );
    return () => controls.stop();
  }, [animate, duration, inView, reducedMotion]);
  return (
    <motion.span ref={scope} className={cn("generated-text", className)}>
      <span className="sr-only">{words}</span>
      <span aria-hidden="true">
        {words.split(" ").map((word, index) => (
          <motion.span className="generated-word" key={`${word}-${index}`}>
            {word}{" "}
          </motion.span>
        ))}
      </span>
    </motion.span>
  );
}
