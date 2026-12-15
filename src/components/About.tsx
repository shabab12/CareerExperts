import { useRef } from "react";
import { gsap, useGSAP, EASE, prefersReducedMotion } from "@/lib/motion";
import { about } from "@/content";
import RevealText from "./RevealText";
import Arrow from "./Arrow";

export default function About() {
  const root = useRef<HTMLElement>(null);
  useGSAP(() => {
    if (prefersReducedMotion()) return;
    gsap.from("[data-fade]", { y: 30, opacity: 0, duration: 0.9, ease: EASE, stagger: 0.12, scrollTrigger: { trigger: root.current, start: "top 70%" } });
    gsap.fromTo("[data-img] img", { scale: 1.2 }, { scale: 1, ease: "none", scrollTrigger: { trigger: "[data-img]", start: "top bottom", end: "bottom top", scrub: true } });
  }, { scope: root });

  return (
    <section ref={root} className="bg-paper py-24 md:py-32">
      <div className="container grid items-center gap-14 md:grid-cols-12">
        <div className="md:col-span-7">
          <RevealText as="h2" text={about.lead} className="text-4xl font-bold md:text-6xl" />
          <RevealText as="p" text={about.lead2} className="mt-2 text-4xl font-bold text-accent md:text-6xl" />
          <p data-fade className="mt-8 max-w-2xl text-lg text-ink/75">{about.text}</p>
          <div data-fade className="mt-8 flex flex-wrap gap-8">
            {about.links.map((l) => <a key={l} href="#" className="link-arrow border-b-2 border-accent pb-1">{l}<Arrow /></a>)}
          </div>
        </div>
        <div data-img className="aspect-[4/5] overflow-hidden rounded-3xl md:col-span-5">
          <img src={about.image} alt="" loading="lazy" className="h-full w-full object-cover" />
        </div>
      </div>
    </section>
  );
}
