import { useRef, useState, type FormEvent } from "react";
import { gsap, useGSAP, prefersReducedMotion } from "@/lib/motion";
import { contact } from "@/content";
import Arrow from "./Arrow";

const field = "w-full rounded-xl border border-ink/15 bg-white px-4 py-3.5 outline-none transition focus:border-accent focus:ring-2 focus:ring-accent/20";

export default function Contact() {
  const root = useRef<HTMLElement>(null);
  const [sent, setSent] = useState(false);

  useGSAP(() => {
    if (prefersReducedMotion()) return;
    gsap.from("[data-field]", { y: 20, opacity: 0, duration: 0.6, stagger: 0.05, scrollTrigger: { trigger: "form", start: "top 80%" } });
  }, { scope: root });

  const onSubmit = (e: FormEvent) => {
    e.preventDefault();
    // TODO: connect to Supabase / email service
    setSent(true);
  };

  return (
    <section id="contact" ref={root} className="bg-paper py-24 md:py-32">
      <div className="container grid gap-14 lg:grid-cols-12">
        <div className="lg:col-span-5">
          <p className="eyebrow">{contact.eyebrow}</p>
          <h2 className="mt-3 text-4xl font-bold md:text-5xl">{contact.title}</h2>
          <p className="mt-6 text-lg text-ink/70">{contact.text}</p>
        </div>

        {sent ? (
          <div className="grid place-items-center rounded-3xl bg-white p-10 text-center text-2xl font-bold lg:col-span-7">شكرًا لك، سنتواصل معك قريبًا.</div>
        ) : (
          <form onSubmit={onSubmit} className="grid gap-5 rounded-3xl bg-white p-6 sm:grid-cols-2 md:p-10 lg:col-span-7">
            <Input label="الاسم الأول" name="first" />
            <Input label="اسم العائلة" name="last" />
            <Input label="الشركة" name="company" />
            <Input label="المسمى الوظيفي" name="title" />
            <Input label="البريد الإلكتروني" name="email" type="email" ltr />
            <Input label="رقم الهاتف" name="phone" type="tel" ltr />
            <Select label="الدولة" name="country" options={contact.countries} />
            <Select label="كيف يمكننا مساعدتك؟" name="topic" options={contact.topics} />
            <label data-field className="flex items-start gap-3 text-sm text-ink/70 sm:col-span-2">
              <input type="checkbox" className="mt-1 h-4 w-4 accent-[#00A38C]" />
              أرغب في تلقي آخر الرؤى والفعاليات، ويمكنني إلغاء الاشتراك في أي وقت.
            </label>
            <button data-field type="submit" className="btn-dark group justify-self-start">إرسال<Arrow /></button>
          </form>
        )}
      </div>
    </section>
  );
}

function Input({ label, name, type = "text", ltr = false }: { label: string; name: string; type?: string; ltr?: boolean }) {
  return (
    <label data-field className="block">
      <span className="mb-2 block text-sm font-medium">{label} <span className="text-accent">*</span></span>
      {/* email/phone typed left-to-right, but aligned to the start like the rest */}
      <input required name={name} type={type} dir={ltr ? "ltr" : undefined} className={`${field} ${ltr ? "text-end" : ""}`} />
    </label>
  );
}

function Select({ label, name, options }: { label: string; name: string; options: string[] }) {
  return (
    <label data-field className="block">
      <span className="mb-2 block text-sm font-medium">{label} <span className="text-accent">*</span></span>
      <select required name={name} defaultValue="" className={field}>
        <option value="" disabled>اختر...</option>
        {options.map((o) => <option key={o}>{o}</option>)}
      </select>
    </label>
  );
}
