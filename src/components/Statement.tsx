import { useRef } from "react";
import { gsap, useGSAP, prefersReducedMotion } from "@/lib/motion";
import { statement } from "@/content";
import RevealText from "./RevealText";
import Arrow from "./Arrow";

export default function Statement() {
  const root = useRef<HTMLElement>(null);
  useGSAP(() => {
    if (prefersReducedMotion()) return;
    // window opens up, then image parallaxes inside it
    gsap.fromTo("[data-frame]", { clipPath: "inset(12% 8% 12% 8% round 32px)" }, {
      clipPath: "inset(0% 0% 0% 0% round 0px)", ease: "none",
      scrollTrigger: { trigger: "[data-frame]", start: "top 90%", end: "top 20%", scrub: true },
    });
    gsap.fromTo("[data-frame] img", { yPercent: -10, scale: 1.15 }, {
      yPercent: 10, scale: 1, ease: "none",
      scrollTrigger: { trigger: "[data-frame]", start: "top bottom", end: "bottom top", scrub: true },
    });
  }, { scope: root });

  return (
    <section ref={root} className="py-24 md:py-32">
      <div className="container mb-14 text-center">
        <RevealText as="h2" text={statement.title} className="mx-auto max-w-4xl text-3xl font-bold md:text-5xl" />
        <a href="#" className="link-arrow mt-8 text-accent">{statement.cta}<Arrow /></a>
      </div>
      <div data-frame className="relative h-[80svh] overflow-hidden">
        <picture>
          <source media="(max-width: 767px)" srcSet={statement.mobile} />
          <img src={statement.desktop} alt="" loading="lazy" className="absolute inset-0 h-full w-full object-cover" />
        </picture>
      </div>
    </section>
  );
}
