import { useEffect, useRef, useState } from "react";
import { ChevronDown, Menu, X } from "lucide-react";
import { gsap, useGSAP, EASE, prefersReducedMotion } from "@/lib/motion";
import { brand, nav } from "@/content";
import Arrow from "./Arrow";

export default function Header() {
  const header = useRef<HTMLElement>(null);
  const panel = useRef<HTMLDivElement>(null);
  const drawer = useRef<HTMLDivElement>(null);
  const [open, setOpen] = useState<number | null>(null);
  const [mobile, setMobile] = useState(false);
  const [mobileSub, setMobileSub] = useState<number | null>(null);
  const [scrolled, setScrolled] = useState(false);

  // hide on scroll down, show on scroll up
  useEffect(() => {
    let last = window.scrollY;
    const onScroll = () => {
      const y = window.scrollY;
      setScrolled(y > 40);
      if (open !== null || mobile) return;
      const hide = y > last && y > 120;
      gsap.to(header.current, { yPercent: hide ? -100 : 0, duration: 0.35, ease: "power2.out" });
      last = y;
    };
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, [open, mobile]);

  // mega-menu: slide down, columns stagger in
  useGSAP(() => {
    if (open === null || !panel.current || prefersReducedMotion()) return;
    gsap.fromTo(panel.current, { clipPath: "inset(0 0 100% 0)" }, { clipPath: "inset(0 0 0% 0)", duration: 0.45, ease: EASE });
    gsap.from(panel.current.querySelectorAll("[data-col]"), { y: 16, opacity: 0, duration: 0.4, stagger: 0.06, delay: 0.1 });
  }, { dependencies: [open] });

  // mobile drawer slides in from the RIGHT (start side in RTL)
  useGSAP(() => {
    if (!mobile || !drawer.current || prefersReducedMotion()) return;
    gsap.fromTo(drawer.current, { xPercent: 100 }, { xPercent: 0, duration: 0.45, ease: EASE });
  }, { dependencies: [mobile] });

  const solid = scrolled || open !== null;

  return (
    <header
      ref={header}
      onMouseLeave={() => setOpen(null)}
      className={`fixed inset-x-0 top-0 z-50 transition-colors duration-300 ${solid ? "bg-ink/95 backdrop-blur" : "bg-transparent"}`}
    >
      <div className="container flex h-20 items-center justify-between text-white">
        <a href="#" className="text-2xl font-bold">{brand.name}<span className="text-accent">.</span></a>

        <nav className="hidden lg:block" aria-label="القائمة الرئيسية">
          <ul className="flex gap-9">
            {nav.map((item, i) => (
              <li key={item.label}>
                <button
                  onMouseEnter={() => setOpen(i)}
                  onClick={() => setOpen(open === i ? null : i)}
                  aria-expanded={open === i}
                  className={`flex items-center gap-1 py-7 font-medium transition-colors hover:text-accent ${open === i ? "text-accent" : ""}`}
                >
                  {item.label}
                  <ChevronDown className={`h-4 w-4 transition-transform ${open === i ? "rotate-180" : ""}`} />
                </button>
              </li>
            ))}
          </ul>
        </nav>

        <div className="flex items-center gap-4">
          <a href="#contact" className="btn-primary hidden !py-2.5 lg:inline-flex">تواصل معنا</a>
          <button className="lg:hidden" onClick={() => setMobile(true)} aria-label="فتح القائمة"><Menu /></button>
        </div>
      </div>

      {/* Mega-menu */}
      {open !== null && (
        <div ref={panel} className="absolute inset-x-0 top-full hidden border-t border-white/10 bg-ink text-white lg:block">
          <div className="container grid grid-cols-12 gap-10 py-12">
            {nav[open].columns.map((col) => (
              <div key={col.title} data-col className="col-span-3">
                <p className="eyebrow mb-5">{col.title}</p>
                <ul className="space-y-3">
                  {col.links.map((l) => (
                    <li key={l}><a href="#" className="text-white/80 transition-colors hover:text-white">{l}</a></li>
                  ))}
                </ul>
              </div>
            ))}
            <div className="col-span-6 ms-auto grid w-full max-w-xl grid-cols-2 gap-4">
              {nav[open].features.map((f) => (
                <a key={f.title} href="#" data-col className="group rounded-2xl bg-ink-soft p-6 transition-colors hover:bg-accent">
                  <p className="mb-2 text-lg font-bold">{f.title}</p>
                  <p className="mb-6 text-sm text-white/70 group-hover:text-white">{f.text}</p>
                  <Arrow />
                </a>
              ))}
            </div>
          </div>
        </div>
      )}

      {/* Mobile drawer */}
      {mobile && (
        <div className="fixed inset-0 z-50 lg:hidden">
          <div className="absolute inset-0 bg-black/50" onClick={() => setMobile(false)} />
          <div ref={drawer} className="absolute inset-y-0 start-0 flex w-[85%] max-w-sm flex-col bg-ink p-6 text-white">
            <div className="mb-8 flex items-center justify-between">
              <span className="text-2xl font-bold">{brand.name}<span className="text-accent">.</span></span>
              <button onClick={() => setMobile(false)} aria-label="إغلاق القائمة"><X /></button>
            </div>
            <ul className="flex-1 space-y-1 overflow-y-auto">
              {nav.map((item, i) => (
                <li key={item.label} className="border-b border-white/10">
                  <button className="flex w-full items-center justify-between py-4 text-lg" onClick={() => setMobileSub(mobileSub === i ? null : i)}>
                    {item.label}
                    <ChevronDown className={`h-5 w-5 transition-transform ${mobileSub === i ? "rotate-180" : ""}`} />
                  </button>
                  {mobileSub === i && (
                    <ul className="space-y-3 pb-4 ps-3">
                      {item.columns.flatMap((c) => c.links).map((l) => (
                        <li key={l}><a href="#" className="text-white/75">{l}</a></li>
                      ))}
                    </ul>
                  )}
                </li>
              ))}
            </ul>
            <a href="#contact" onClick={() => setMobile(false)} className="btn-primary mt-6 justify-center">تواصل معنا</a>
          </div>
        </div>
      )}
    </header>
  );
}
