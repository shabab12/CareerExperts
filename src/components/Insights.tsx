import { useRef } from "react";
import { gsap, useGSAP, EASE, prefersReducedMotion } from "@/lib/motion";
import { insights } from "@/content";
import Arrow from "./Arrow";

export default function Insights() {
  const root = useRef<HTMLElement>(null);
  useGSAP(() => {
    if (prefersReducedMotion()) return;
    gsap.from("[data-card]", { y: 70, opacity: 0, duration: 0.9, ease: EASE, stagger: 0.12, scrollTrigger: { trigger: root.current, start: "top 70%" } });
  }, { scope: root });

  const [big, ...rest] = insights.cards;
  return (
    <section id="insights" ref={root} className="bg-ink py-24 text-white md:py-32">
      <div className="container">
        <div className="mb-12 flex items-end justify-between gap-6">
          <h2 className="text-3xl font-bold md:text-4xl">{insights.eyebrow}</h2>
          <a href="#" className="link-arrow hidden text-accent md:inline-flex">{insights.all}<Arrow /></a>
        </div>

        <div className="grid gap-5 md:grid-cols-4 md:grid-rows-2">
          <Card {...big} className="md:col-span-2 md:row-span-2" tall />
          {rest.map((c) => <Card key={c.title} {...c} />)}
        </div>

        <a href="#" className="link-arrow mt-10 text-accent md:hidden">{insights.all}<Arrow /></a>
      </div>
    </section>
  );
}

function Card({ tag, title, cta, image, className = "", tall = false }: (typeof insights.cards)[number] & { className?: string; tall?: boolean }) {
  return (
    <a href="#" data-card className={`group relative flex min-h-[320px] flex-col justify-end overflow-hidden rounded-3xl ${tall ? "md:min-h-[660px]" : ""} ${className}`}>
      <img src={image} alt="" loading="lazy" className="absolute inset-0 h-full w-full object-cover transition-transform duration-700 ease-[cubic-bezier(.2,.7,.2,1)] group-hover:scale-[1.06]" />
      <div className="absolute inset-0 bg-gradient-to-t from-ink/95 via-ink/40 to-transparent" />
      <div className="relative p-6 md:p-8">
        <p className="eyebrow mb-2">{tag}</p>
        <h3 className={`font-bold ${tall ? "text-3xl md:text-4xl" : "text-xl"}`}>{title}</h3>
        <span className="link-arrow mt-4 text-sm text-white/80">{cta}<Arrow /></span>
      </div>
    </a>
  );
}
