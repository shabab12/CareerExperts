import { brand, footer } from "@/content";

export default function Footer() {
  return (
    <footer className="bg-ink py-16 text-white">
      <div className="container">
        <div className="flex flex-wrap items-center justify-between gap-8 border-b border-white/10 pb-10">
          <a href="#" className="text-3xl font-bold">{brand.name}<span className="text-accent">.</span></a>
          <div className="flex items-center gap-6">
            <span className="text-white/60">تابعنا</span>
            {footer.social.map((s) => (
              <a key={s} href="#" className="text-sm text-white/80 transition-colors hover:text-accent"><bdi>{s}</bdi></a>
            ))}
          </div>
        </div>
        <div className="flex flex-wrap items-center justify-between gap-6 pt-8 text-sm text-white/60">
          <p>© <bdi>{new Date().getFullYear()}</bdi> {brand.full}. جميع الحقوق محفوظة.</p>
          <ul className="flex flex-wrap gap-6">
            {footer.legal.map((l) => <li key={l}><a href="#" className="hover:text-white">{l}</a></li>)}
          </ul>
        </div>
      </div>
    </footer>
  );
}
