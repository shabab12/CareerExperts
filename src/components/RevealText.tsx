import { useRef, type ElementType } from "react";
import { gsap, useGSAP, EASE, prefersReducedMotion } from "@/lib/motion";

type Props = {
  text: string;
  as?: ElementType;
  className?: string;
  /** "load" animates immediately (hero); "scroll" waits for the viewport */
  trigger?: "load" | "scroll";
  delay?: number;
};

/** Splits text by WORDS (never letters — that breaks Arabic joins) and lifts each word in. */
export default function RevealText({ text, as: Tag = "h2", className, trigger = "scroll", delay = 0 }: Props) {
  const ref = useRef<HTMLElement>(null);

  useGSAP(() => {
    if (prefersReducedMotion() || !ref.current) return;
    const words = ref.current.querySelectorAll(".rw > span");
    gsap.from(words, {
      yPercent: 110,
      opacity: 0,
      duration: 0.9,
      ease: EASE,
      stagger: 0.05,
      delay,
      scrollTrigger: trigger === "scroll" ? { trigger: ref.current, start: "top 85%" } : undefined,
    });
  }, { scope: ref });

  return (
    <Tag ref={ref} className={className} aria-label={text}>
      {text.split(" ").map((w, i) => (
        <span key={i} className="rw" aria-hidden="true">
          <span>{w}</span>
          {" "}
        </span>
      ))}
    </Tag>
  );
}
