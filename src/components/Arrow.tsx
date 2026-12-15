import { ArrowLeft } from "lucide-react";
/** Points toward reading direction: left in RTL. */
export default function Arrow({ className = "" }: { className?: string }) {
  return <ArrowLeft className={`arrow h-5 w-5 rtl:rotate-0 ltr:rotate-180 ${className}`} aria-hidden="true" />;
}
