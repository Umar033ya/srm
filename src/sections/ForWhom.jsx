import { ShoppingBag, ShoppingCart, Share2, Star } from 'lucide-react';
import Section, { SectionHeader } from '../components/Section';

const AUDIENCE = [
  {
    icon: ShoppingBag,
    iconBg: 'bg-blue-50 text-blue-500',
    title: 'Savdo markazlari',
    desc: "Savdo markazidagi barcha jarayonlarni yagona tizim orqali boshqaring. Ijarachi profillari, savdo statistikasi va xizmat ko'rsatuvchilar.",
  },
  {
    icon: ShoppingCart,
    iconBg: 'bg-purple-50 text-purple-500',
    title: 'Retail bizneslar',
    desc: 'Savdo va mahsulotlarni samarali nazorat qiling. Kassa, inventar va mijozlar boshqaruvi yagona platformada.',
  },
  {
    icon: Share2,
    iconBg: 'bg-teal-50 text-teal-500',
    title: 'Multi-branch kompaniyalar',
    desc: "Barcha filiallarni yagona platformaga ulang. Har bir filial alohida, lekin umumiy tabloda konsolidatsiya qilingan.",
  },
  {
    icon: Star,
    iconBg: 'bg-emerald-50 text-emerald-500',
    title: 'Biznes rahbarlari',
    desc: "Muhim ko'rsatkichlarni real vaqt rejimida kuzating. Qaror qabul qilish uchun aniq va dolzarb ma'lumotlar.",
  },
];

export default function ForWhom() {
  return (
    <Section id="kimlar-uchun" className="bg-[#f8f9fd]">
      <SectionHeader badge="Kimlar uchun" title="DEEPEN kimlar uchun?" />

      <div className="grid sm:grid-cols-2 lg:grid-cols-4 gap-4">
        {AUDIENCE.map(({ icon: Icon, iconBg, title, desc }) => (
          <div key={title} className="bg-white border border-slate-100 shadow-card rounded-2xl p-5">
            <div className={`w-11 h-11 rounded-xl flex items-center justify-center mb-4 ${iconBg}`}>
              <Icon size={20} />
            </div>
            <div className="font-bold text-slate-900 text-[15px] mb-1.5">{title}</div>
            <p className="text-slate-500 text-sm leading-relaxed">{desc}</p>
          </div>
        ))}
      </div>
    </Section>
  );
}
