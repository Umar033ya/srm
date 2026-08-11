import Badge from '../components/Badge';
import Button from '../components/Button';

export default function FinalCTA() {
  return (
    <section className="relative bg-gradient-to-br from-[#1a1440] via-[#171335] to-[#0e1030] py-20 sm:py-24 overflow-hidden">
      <div className="absolute top-0 left-1/2 -translate-x-1/2 w-[700px] h-[400px] bg-brand-600/25 rounded-full blur-[100px] pointer-events-none" />
      <div className="relative max-w-3xl mx-auto px-5 sm:px-8 text-center">
        <Badge tone="dark">Bugundan boshlang</Badge>
        <h2 className="mt-6 text-[28px] sm:text-[38px] lg:text-[42px] font-extrabold text-white leading-[1.15]">
          Biznesingizni boshqarishni <span className="bg-gradient-to-r from-brand-300 via-violet-300 to-brand-300 bg-clip-text text-transparent">yangi bosqichga</span> olib chiqing
        </h2>
        <p className="mt-5 text-slate-300 text-[15px] sm:text-base leading-relaxed max-w-xl mx-auto">
          DEEPEN bilan savdo, xodimlar va biznes jarayonlaringizni yagona tizim orqali boshqaring.
        </p>
        <div className="mt-8 flex flex-col sm:flex-row items-center justify-center gap-3">
          <Button variant="primary" size="lg">
            Bepul konsultatsiya →
          </Button>
          <Button variant="dark" size="lg">
            Tizimga kirish
          </Button>
        </div>
      </div>
    </section>
  );
}
