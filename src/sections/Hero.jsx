import { TrendingUp, Users } from 'lucide-react';
import Badge from '../components/Badge';
import Button from '../components/Button';
import DashboardPreview from '../components/DashboardPreview';
import FloatingCard from '../components/FloatingCard';

const STATS = ['500+ mijoz', '18+ filial', '24/7 qo\'llab-quvvatlash'];

export default function Hero() {
  return (
    <section id="hero" className="relative overflow-hidden bg-gradient-to-b from-[#eef2fd] via-[#f2f4fd] to-white">
      {/* decorative grid/gradient */}
      <div
        className="absolute inset-0 opacity-[0.35] pointer-events-none"
        style={{
          backgroundImage:
            'linear-gradient(to right, #c7d2fe22 1px, transparent 1px), linear-gradient(to bottom, #c7d2fe22 1px, transparent 1px)',
          backgroundSize: '48px 48px',
        }}
      />
      <div className="absolute -top-40 right-0 w-[560px] h-[560px] bg-brand-100/60 rounded-full blur-3xl pointer-events-none" />

      <div className="relative max-w-[1280px] mx-auto px-5 sm:px-8 pt-14 sm:pt-20 pb-20 sm:pb-28">
        <div className="grid lg:grid-cols-2 gap-12 lg:gap-8 items-center">
          {/* Left column */}
          <div className="animate-fade-up">
            <Badge dot>Zamonaviy ERP Platform</Badge>

            <h1 className="mt-6 text-[38px] sm:text-[48px] lg:text-[54px] font-extrabold leading-[1.08] tracking-tight text-slate-900">
              Savdo biznesingizni
              <br />
              <span className="text-brand-500">bitta tizimdan</span>
              <br />
              boshqaring
            </h1>

            <p className="mt-6 text-slate-500 text-[16px] sm:text-[17px] leading-relaxed max-w-lg">
              DEEPEN — savdo markazlari va retail biznes uchun zamonaviy ERP tizimi. Savdolar, xodimlar,
              filiallar, omborlar va hisobotlarni yagona platformadan nazorat qiling.
            </p>

            <div className="mt-8 flex flex-col sm:flex-row gap-3">
              <Button variant="primary" size="lg">
                Bepul konsultatsiya →
              </Button>
              <Button variant="secondary" size="lg">
                Tizimga kirish
              </Button>
            </div>

            <div className="mt-10 flex flex-wrap items-center gap-x-6 gap-y-2">
              {STATS.map((s) => (
                <div key={s} className="flex items-center gap-2 text-sm text-slate-600 font-medium">
                  <span className="w-1.5 h-1.5 rounded-full bg-brand-500" />
                  {s}
                </div>
              ))}
            </div>
          </div>

          {/* Right column - dashboard */}
          <div className="relative lg:pt-4">
            <DashboardPreview />
            <FloatingCard
              icon={<TrendingUp size={15} />}
              label="+12.5% Savdo"
              tone="green"
              className="-left-2 sm:-left-6 top-[38%]"
            />
            <FloatingCard
              icon={<Users size={15} />}
              label="245 Faol xodim"
              tone="blue"
              delay
              className="-right-1 sm:-right-6 bottom-6 sm:bottom-10"
            />
          </div>
        </div>
      </div>
    </section>
  );
}
