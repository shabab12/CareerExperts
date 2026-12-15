# موقع أفق للاستشارات (RTL)

موقع عربي بالكامل من اليمين لليسار، مبني بـ Vite + React + TypeScript + Tailwind (نفس بيئة Lovable)،
مع حركة GSAP ScrollTrigger وتمرير ناعم بـ Lenis.

## التشغيل
```
npm install
npm run dev
```
ثم افتح http://localhost:8080

## أين أعدّل؟
- **كل النصوص والصور:** `src/content.ts`
- **الألوان والخط:** `tailwind.config.ts`
- **فيديو الواجهة:** ضع ملف `hero.mp4` في `public/` واكتب `video: "/hero.mp4"` في `content.ts`
- **الحركة:** كل قسم في `src/components/` يحتوي حركته داخل `useGSAP`

## قواعد RTL المتبعة
- خصائص Tailwind المنطقية فقط: `ms- me- ps- pe- start- end-` (لا `ml- mr- left- right-`)
- كل حركة أفقية تُضرب في `dirSign()` من `src/lib/motion.ts` لتنعكس تلقائيًا
- تقسيم العناوين بالكلمات لا بالحروف (حتى لا تنكسر الحروف العربية)
- `prefers-reduced-motion` يوقف كل الحركة
