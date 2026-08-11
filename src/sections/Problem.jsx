import { ScanLine, User, Store, FileText, Package, Search } from 'lucide-react';
import Section, { SectionHeader } from '../components/Section';

const PROBLEMS = [
  { icon: ScanLine, title: 'Savdolarni nazorat qilish qiyin', sub: "Turli xil formatlar va tarqoq ma'lumotlar" },
  { icon: User, title: 'Xodimlar faoliyatini kuzatish qiyin', sub: "Ish samaradorligini o'lchash imkonsiz" },
  { icon: Store, title: "Filiallar bo'yicha ma'lumotlar tarqoq", sub: 'Har bir filial alohida hisobotlar yuboradi' },
  { icon: FileText, title: "Hisobotlarni qo'lda tayyorlash", sub: 'Ko\'p vaqt va xatolarga olib keladi' },
  { icon: Package, title: 'Ombor nazoratida qiyinchiliklar', sub: "Mahsulot qoldiqlari noto'g'ri hisoblanadi" },
  { icon: Search, title: "Rahbar real vaqtni ko'ra olmaydi", sub: "Qarorlar kechiktirilgan ma'lumot asosida" },
];

export default function Problem() {
  return (
    <Section>
      <SectionHeader
        badge="Muammolar"
        title="Biznesni boshqarish nega murakkab?"
        description="Ko'pgina bizneslar hali ham eskirgan usullar bilan ishlaydi va bu ularga katta zarar etkazadi."
      />

      <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-4">
        {PROBLEMS.map(({ icon: Icon, title, sub }) => (
          <div
            key={title}
            className="flex items-start gap-3.5 bg-rose-50/60 border border-rose-100 rounded-2xl p-5"
          >
            <div className="w-10 h-10 rounded-xl bg-rose-100 flex items-center justify-center text-rose-500 shrink-0">
              <Icon size={19} />
            </div>
            <div>
              <div className="font-bold text-slate-900 text-[15px] leading-snug">{title}</div>
              <div className="text-slate-500 text-sm mt-1">{sub}</div>
            </div>
          </div>
        ))}
      </div>
    </Section>
  );
}
