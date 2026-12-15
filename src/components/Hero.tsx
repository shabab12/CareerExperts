import { useRef } from "react";
import { gsap, useGSAP, EASE, prefersReducedMotion } from "@/lib/motion";
import { hero } from "@/content";
import RevealText from "./RevealText";
import Arrow from "./Arrow";

export default function Hero() {
  const root = useRef<HTMLElement>(null);

  useGSAP(() => {
    if (prefersReducedMotion()) return;
    gsap.from("[data-media]", { scale: 1.15, opacity: 0, duration: 1.8, ease: "power2.out" });
    gsap.from("[data-fade]", { y: 30, opacity: 0, duration: 0.9, ease: EASE, stagger: 0.12, delay: 0.7 });
    // media drifts slower than the page as you scroll away
    gsap.to("[data-media]", { yPercent: 18, ease: "none", scrollTrigger: { trigger: root.current, start: "top top", end: "bottom top", scrub: true } });
  }, { scope: root });

  return (
    <section ref={root} className="relative flex h-[100svh] min-h-[600px] items-end overflow-hidden bg-ink text-white">
      <div data-media className="absolute inset-0">
        {hero.video ? (
          <video className="h-full w-full object-cover" src={hero.video} poster={hero.poster} autoPlay muted loop playsInline />
        ) : (
          <img className="h-full w-full object-cover" src={hero.poster} alt="" />
        )}
      </div>
      <div className="absolute inset-0 bg-gradient-to-t from-ink via-ink/60 to-ink/10" />
      {/* keeps the transparent header readable over bright footage */}
      <div className="absolute inset-x-0 top-0 h-40 bg-gradient-to-b from-ink/80 to-transparent" />

      <div className="container relative pb-20 md:pb-28">
        <p data-fade className="eyebrow mb-4">{hero.eyebrow}</p>
        <RevealText as="h1" text={hero.title} trigger="load" delay={0.3} className="max-w-4xl text-5xl font-bold md:text-7xl lg:text-8xl" />
        <p data-fade className="mt-6 max-w-xl text-lg text-white/80 md:text-xl">{hero.text}</p>
        <a data-fade href="#insights" className="btn-primary group mt-10">{hero.cta}<Arrow /></a>
      </div>
    </section>
  );
}
