import { Check } from 'lucide-react';
import Section, { SectionHeader } from '../components/Section';
import Button from '../components/Button';

const PLANS = [
  {
    tier: 'START',
    price: "So'rovga asosan",
    sub: 'Kichik bizneslar uchun',
    features: ['1 ta filial', '5 gacha xodim', 'Savdo nazorati', 'Asosiy hisobotlar', 'Email qo\'llab-quvvatlash', 'Oylik yangilanishlar'],
    cta: 'Boshlash',
    highlight: false,
  },
  {
    tier: 'BUSINESS',
    price: "So'rovga asosan",
    sub: "O'suvchi bizneslar uchun",
    features: [
      '5 gacha filial',
      '50 gacha xodim',
      'Barcha asosiy modullar',
      'Kengaytirilgan hisobotlar',
      'Analytics dashboard',
      'Role & Permissions',
      '24/7 qo\'llab-quvvatlash',
      'API integratsiyasi',
    ],
    cta: 'Tanlash',
    highlight: true,
    badge: 'Eng mashhur',
  },
  {
    tier: 'ENTERPRISE',
    price: 'Individual narx',
    sub: 'Yirik kompaniyalar uchun',
    features: [
      'Cheksiz filiallar',
      'Cheksiz xodimlar',
      'Barcha modullar',
      'Custom integratsiyalar',
      'Dedicated support manager',
      'SLA kafolati',
      'Onboarding xizmat',
      'White-label imkoniyat',
    ],
    cta: "Bog'lanish",
    highlight: false,
  },
];

export default function Pricing() {
  return (
    <Section id="narxlar">
      <SectionHeader
        badge="Narxlar"
        title="Biznesingiz uchun mos tarifni tanlang"
        description="Narxlar individual hisoblanadi. Mutaxassisimiz bilan bog'laning."
      />

      <div className="grid lg:grid-cols-3 gap-6 lg:gap-6 items-start">
        {PLANS.map((p) => (
          <div
            key={p.tier}
            className={`relative rounded-2xl p-7 flex flex-col h-full ${
              p.highlight
                ? 'bg-gradient-to-b from-brand-600 to-brand-700 text-white shadow-2xl lg:-translate-y-3'
                : 'bg-white border border-slate-100 shadow-card text-slate-900'
            }`}
          >
            {p.badge && (
              <span className="absolute -top-3.5 left-1/2 -translate-x-1/2 bg-orange-400 text-white text-xs font-bold px-4 py-1.5 rounded-full whitespace-nowrap">
                {p.badge}
              </span>
            )}

            <div
              className={`text-xs font-bold tracking-wider mb-2 ${
                p.highlight ? 'text-brand-100' : 'text-slate-400'
              }`}
            >
              {p.tier}
            </div>
            <div className="text-2xl font-extrabold mb-1">{p.price}</div>
            <div className={`text-sm mb-6 ${p.highlight ? 'text-brand-100' : 'text-slate-500'}`}>{p.sub}</div>

            <div className="flex flex-col gap-3 mb-8 flex-1">
              {p.features.map((f) => (
                <div key={f} className="flex items-center gap-2.5">
                  <Check
                    size={16}
                    strokeWidth={3}
                    className={p.highlight ? 'text-white' : 'text-brand-600'}
                  />
                  <span className={`text-sm ${p.highlight ? 'text-white' : 'text-slate-700'}`}>{f}</span>
                </div>
              ))}
            </div>

            <Button
              variant={p.highlight ? 'secondary' : 'primary'}
              className={`w-full ${p.highlight ? '!text-brand-700' : ''}`}
            >
              {p.cta}
            </Button>
          </div>
        ))}
      </div>
    </Section>
  );
}
