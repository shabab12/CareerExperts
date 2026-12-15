import { useCallback, useRef } from "react";
import useEmblaCarousel from "embla-carousel-react";
import { ArrowLeft, ArrowRight } from "lucide-react";
import { gsap, useGSAP, prefersReducedMotion } from "@/lib/motion";
import { leadership } from "@/content";
import Arrow from "./Arrow";

export default function Leadership() {
  const root = useRef<HTMLElement>(null);
  // direction: "rtl" makes Embla slide right-to-left
  const [emblaRef, embla] = useEmblaCarousel({ direction: "rtl", align: "start", dragFree: true });
  const prev = useCallback(() => embla?.scrollPrev(), [embla]);
  const next = useCallback(() => embla?.scrollNext(), [embla]);

  useGSAP(() => {
    if (prefersReducedMotion()) return;
    gsap.from("[data-slide]", { y: 40, opacity: 0, duration: 0.7, stagger: 0.07, scrollTrigger: { trigger: root.current, start: "top 75%" } });
  }, { scope: root });

  return (
    <section ref={root} className="overflow-hidden py-24 md:py-32">
      <div className="container">
        <div className="mb-10 flex items-end justify-between">
          <div>
            <p className="eyebrow">{leadership.eyebrow}</p>
            <h2 className="mt-2 text-3xl font-bold md:text-4xl">{leadership.title}</h2>
          </div>
          <div className="flex gap-3">
            {/* in RTL "previous" is on the right and points right */}
            <button onClick={prev} aria-label="السابق" className="grid h-12 w-12 place-items-center rounded-full border border-ink/20 transition-colors hover:bg-ink hover:text-white"><ArrowRight className="h-5 w-5" /></button>
            <button onClick={next} aria-label="التالي" className="grid h-12 w-12 place-items-center rounded-full border border-ink/20 transition-colors hover:bg-ink hover:text-white"><ArrowLeft className="h-5 w-5" /></button>
          </div>
        </div>

        <div ref={emblaRef} className="overflow-visible" dir="rtl">
          <div className="flex gap-5">
            {leadership.items.map((t, i) => (
              <a key={t} href="#" data-slide className="group flex min-h-[220px] w-[78%] shrink-0 flex-col justify-between rounded-3xl bg-paper p-7 transition-colors hover:bg-accent hover:text-white sm:w-[45%] lg:w-[28%]">
                <span className="text-sm text-ink/50 group-hover:text-white/70">{String(i + 1).padStart(2, "0")}</span>
                <h3 className="text-xl font-bold">{t}</h3>
                <Arrow />
              </a>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}
