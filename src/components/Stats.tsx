import { useRef } from "react";
import { gsap, useGSAP, EASE, prefersReducedMotion } from "@/lib/motion";
import { stats } from "@/content";
import Arrow from "./Arrow";

const toArabicDigits = (n: number) => n.toLocaleString("ar-EG");

export default function Stats() {
  const root = useRef<HTMLElement>(null);
  useGSAP(() => {
    const els = root.current!.querySelectorAll<HTMLElement>("[data-count]");
    els.forEach((el) => {
      const target = Number(el.dataset.count);
      if (prefersReducedMotion()) { el.textContent = toArabicDigits(target); return; }
      const o = { v: 0 };
      gsap.to(o, {
        v: target, duration: 2.2, ease: "power2.out",
        onUpdate: () => { el.textContent = toArabicDigits(Math.round(o.v)); },
        scrollTrigger: { trigger: el, start: "top 85%", once: true },
      });
    });
    if (!prefersReducedMotion())
      gsap.from("[data-stat]", { y: 60, opacity: 0, duration: 0.9, ease: EASE, stagger: 0.15, scrollTrigger: { trigger: root.current, start: "top 70%" } });
  }, { scope: root });

  return (
    <section ref={root} className="bg-ink py-24 text-white md:py-32">
      <div className="container">
        <div className="mb-14 flex flex-wrap items-end justify-between gap-6">
          <div>
            <h2 className="max-w-2xl text-3xl font-bold md:text-5xl">{stats.title}</h2>
            <p className="mt-3 text-lg text-white/70">{stats.sub}</p>
          </div>
          <a href="#" className="link-arrow text-accent">{stats.cta}<Arrow /></a>
        </div>
        <div className="grid gap-6 md:grid-cols-3">
          {stats.items.map((s) => (
            <div key={s.text} data-stat className="overflow-hidden rounded-3xl bg-ink-soft">
              <img src={s.image} alt="" loading="lazy" className="aspect-[3/2] w-full object-cover opacity-80" />
              <div className="p-7">
                <p className="text-6xl font-bold text-accent md:text-7xl">
                  <span data-count={s.value}>٠</span>{s.suffix}
                </p>
                <p className="mt-4 text-white/80">{s.text}</p>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
