import { BarChart3, Users, Network, Warehouse, FileText, Clock, UserCheck, Bell } from 'lucide-react';
import Section, { SectionHeader } from '../components/Section';

const FEATURES = [
  {
    icon: BarChart3,
    title: 'Savdo nazorati',
    desc: "Savdo jarayonlarini real vaqt rejimida kuzating. Har bir tranzaksiyani, daromadni va savdo tendensiyasini to'liq nazorat qiling.",
  },
  {
    icon: Users,
    title: 'Xodimlar boshqaruvi',
    desc: "Xodimlar faoliyati, rollari va ish jarayonlarini nazorat qiling. Davomat, KPI va samaradorlik hisobotlari.",
  },
  {
    icon: Network,
    title: 'Filiallar boshqaruvi',
    desc: "Bir nechta filiallarni yagona tizimdan boshqaring. Har bir filial ko'rsatkichlarini alohida solishtirib ko'ring.",
  },
  {
    icon: Warehouse,
    title: 'Ombor boshqaruvi',
    desc: "Mahsulotlar, qoldiqlar va harakatlarni nazorat qiling. Avtomatik ogohlantirish va inventar optimallashtirish.",
  },
  {
    icon: FileText,
    title: 'Hisobotlar',
    desc: "Biznes ko'rsatkichlari bo'yicha batafsil hisobotlar oling. Excel, PDF va boshqa formatlarda eksport qiling.",
  },
  {
    icon: Clock,
    title: 'Analytics',
    desc: "Muhim biznes ko'rsatkichlarini grafik va diagrammalar orqali ko'ring. AI-powered tavsiyalar.",
  },
  {
    icon: UserCheck,
    title: 'Role & Permissions',
    desc: 'Har bir xodim uchun alohida huquq va ruxsatlarni belgilang. Granular kirish nazorati.',
  },
  {
    icon: Bell,
    title: 'Notifications',
    desc: "Muhim voqealar va o'zgarishlardan tezkor xabardor bo'ling. SMS, email va push bildirishnomalar.",
  },
];

export default function Features() {
  return (
    <Section id="imkoniyatlar">
      <SectionHeader
        badge="Imkoniyatlar"
        title="Biznesingiz uchun kerak bo'lgan barcha imkoniyatlar"
      />

      <div className="grid sm:grid-cols-2 lg:grid-cols-4 gap-4">
        {FEATURES.map(({ icon: Icon, title, desc }) => (
          <div
            key={title}
            className="bg-white border border-slate-100 shadow-card rounded-2xl p-5 hover:-translate-y-1 hover:shadow-soft transition-all duration-200"
          >
            <div className="w-11 h-11 rounded-xl bg-brand-50 flex items-center justify-center text-brand-500 mb-4">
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
