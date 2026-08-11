import { Check } from 'lucide-react';
import Badge from '../components/Badge';

const CHECKS_LEFT = ['Vaqtni tejang', 'Real-time nazorat', 'Aniq hisobotlar', 'Tezkor qarorlar'];
const CHECKS_RIGHT = ['Xarajatlarni kamaytiring', 'Markazlashgan boshqaruv', "Xavfsiz ma'lumotlar", 'Biznesni kengaytirish imkoniyati'];

const STATS = [
  { value: '500+', label: 'Mijozlar', color: 'text-brand-600' },
  { value: '18+', label: 'Filiallar', color: 'text-violet-600' },
  { value: '99.9%', label: 'Uptime', color: 'text-emerald-500' },
  { value: '3x', label: 'Samaradorlik', color: 'text-orange-500' },
];

export default function WhyDeepen() {
  return (
    <section className="bg-[#f8f9fd] py-16 sm:py-20 lg:py-24">
      <div className="max-w-[1280px] mx-auto px-5 sm:px-8">
        <div className="grid lg:grid-cols-2 gap-12 items-center">
          <div>
            <Badge>Afzalliklar</Badge>
            <h2 className="mt-5 text-[26px] sm:text-[32px] lg:text-[36px] font-extrabold text-slate-900 leading-tight">
              Nima uchun DEEPEN?
            </h2>
            <p className="mt-4 text-slate-500 text-[15px] sm:text-base leading-relaxed max-w-md">
              DEEPEN ERP bilan biznesingizni yangi bosqichga olib chiqing. Yuzlab kompaniyalar allaqachon
              DEEPEN orqali o'z operatsiyalarini avtomatlashtirdi.
            </p>

            <div className="mt-7 grid grid-cols-2 gap-x-6 gap-y-3.5">
              {[...CHECKS_LEFT, ...CHECKS_RIGHT].map((c) => (
                <div key={c} className="flex items-center gap-2.5">
                  <span className="w-5 h-5 rounded-full bg-brand-50 text-brand-600 flex items-center justify-center shrink-0">
                    <Check size={12} strokeWidth={3} />
                  </span>
                  <span className="text-slate-700 text-sm font-medium">{c}</span>
                </div>
              ))}
            </div>
          </div>

          <div className="grid grid-cols-2 gap-4">
            {STATS.map((s) => (
              <div key={s.label} className="bg-white border border-slate-100 rounded-2xl p-6 sm:p-7 text-center">
                <div className={`text-3xl sm:text-4xl font-extrabold ${s.color}`}>{s.value}</div>
                <div className="text-slate-500 text-sm mt-1.5 font-medium">{s.label}</div>
              </div>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}
