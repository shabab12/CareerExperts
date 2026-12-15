import { useRef } from "react";
import { gsap, useGSAP, EASE, dirSign, prefersReducedMotion } from "@/lib/motion";
import { partner } from "@/content";
import RevealText from "./RevealText";
import Arrow from "./Arrow";

export default function Partner() {
  const root = useRef<HTMLElement>(null);
  useGSAP(() => {
    if (prefersReducedMotion()) return;
    // image enters from the END side (left in RTL)
    gsap.from("[data-img]", { x: 140 * dirSign(), opacity: 0, duration: 1.2, ease: EASE, scrollTrigger: { trigger: root.current, start: "top 70%" } });
    gsap.from("[data-fade]", { y: 24, opacity: 0, duration: 0.8, stagger: 0.1, scrollTrigger: { trigger: root.current, start: "top 70%" } });
  }, { scope: root });

  return (
    <section ref={root} className="overflow-hidden bg-paper py-24 md:py-32">
      <div className="container grid items-center gap-12 md:grid-cols-2">
        <div>
          <RevealText as="h2" text={partner.title} className="text-4xl font-bold md:text-5xl" />
          <p data-fade className="mt-5 text-lg text-ink/70">{partner.text}</p>
          <a data-fade href="#" className="btn-dark group mt-8">{partner.cta}<Arrow /></a>
        </div>
        <div data-img className="aspect-square overflow-hidden rounded-3xl">
          <img src={partner.image} alt="" loading="lazy" className="h-full w-full object-cover" />
        </div>
      </div>
    </section>
  );
}
