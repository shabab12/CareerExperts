import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import { useGSAP } from "@gsap/react";

gsap.registerPlugin(ScrollTrigger, useGSAP);

export const prefersReducedMotion = () =>
  typeof window !== "undefined" && window.matchMedia("(prefers-reduced-motion: reduce)").matches;

/** -1 in RTL, 1 in LTR. Multiply every horizontal x offset by this so motion mirrors. */
export const dirSign = () => (document.documentElement.dir === "rtl" ? -1 : 1);

export const EASE = "power3.out";

export { gsap, ScrollTrigger, useGSAP };
