import { Zap } from 'lucide-react';
import Badge from '../components/Badge';

const NODES = [
  { label: 'Savdo', top: '10%', left: '50%' },
  { label: 'Analytics', top: '32%', left: '17%' },
  { label: 'Xodimlar', top: '32%', left: '83%' },
  { label: 'Hisobotlar', top: '61%', left: '10%' },
  { label: 'Filiallar', top: '61%', left: '90%' },
  { label: 'Mijozlar', top: '87%', left: '30%' },
  { label: 'Ombor', top: '87%', left: '70%' },
];

export default function SolutionHub() {
  return (
    <section className="bg-[#0a0e1a] py-16 sm:py-20 lg:py-24 relative overflow-hidden">
      <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[600px] h-[600px] bg-brand-600/20 rounded-full blur-[100px] pointer-events-none" />

      <div className="relative max-w-[1280px] mx-auto px-5 sm:px-8 text-center">
        <Badge tone="dark">Yechim</Badge>
        <h2 className="mt-6 text-[26px] sm:text-[34px] lg:text-[38px] font-extrabold text-white leading-tight max-w-3xl mx-auto">
          DEEPEN barcha jarayonlarni bitta tizimga birlashtiradi
        </h2>

        <div className="relative mx-auto mt-16 sm:mt-20 w-full max-w-[620px] aspect-square">
          {/* concentric rings */}
          <div className="absolute inset-[8%] rounded-full border border-white/10" />
          <div className="absolute inset-[24%] rounded-full border border-white/10" />

          {/* center node */}
          <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[26%] aspect-square rounded-2xl bg-gradient-to-br from-brand-400 to-brand-700 shadow-[0_0_50px_rgba(63,93,240,0.5)] flex flex-col items-center justify-center gap-1">
            <Zap size={22} className="text-orange-300 fill-orange-300" />
            <span className="text-white font-extrabold text-sm sm:text-base leading-none">DEEPEN</span>
            <span className="text-brand-100 text-[10px] sm:text-xs">ERP</span>
          </div>

          {/* orbiting nodes */}
          {NODES.map((n) => (
            <div
              key={n.label}
              className="absolute -translate-x-1/2 -translate-y-1/2 bg-[#121729] border border-white/10 rounded-xl px-3 sm:px-4 py-2 sm:py-2.5 text-white text-xs sm:text-sm font-semibold whitespace-nowrap shadow-lg"
              style={{ top: n.top, left: n.left }}
            >
              {n.label}
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
