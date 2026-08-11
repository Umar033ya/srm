import Section, { SectionHeader } from '../components/Section';

const STEPS = [
  {
    n: '01',
    title: "Ro'yxatdan o'ting",
    desc: "DEEPEN platformasida bepul hisob yarating. Bir daqiqadan kam vaqt ketadi.",
  },
  {
    n: '02',
    title: "Biznesingiz haqida ma'lumot bering",
    desc: "Kompaniya, filiallar va xodimlar soni haqida asosiy ma'lumotlarni kiriting.",
  },
  {
    n: '03',
    title: 'Mutaxassisimiz siz bilan bog\'lanadi',
    desc: "24 soat ichida bizning mutaxassisimiz siz bilan bog'lanadi va demo o'tkazadi.",
  },
  {
    n: '04',
    title: "DEEPEN ERP'dan foydalanishni boshlang",
    desc: 'Tizim sozlanadi va siz full boshqaruvni qo\'lingizga olasiz.',
  },
];

export default function Process() {
  return (
    <Section>
      <SectionHeader badge="Jarayon" title="DEEPEN bilan ishlash qanday?" />

      <div className="grid sm:grid-cols-2 lg:grid-cols-4 gap-6 lg:gap-4 relative">
        {STEPS.map((s, i) => (
          <div key={s.n} className="relative">
            {i < STEPS.length - 1 && (
              <div className="hidden lg:block absolute top-6 left-[calc(100%-1rem)] w-[calc(100%-2rem)] h-px bg-slate-200" />
            )}
            <div className="w-12 h-12 rounded-xl bg-brand-500 text-white font-extrabold flex items-center justify-center text-[15px] mb-4 relative z-10">
              {s.n}
            </div>
            <div className="font-bold text-slate-900 text-[15px] leading-snug mb-1.5">{s.title}</div>
            <p className="text-slate-500 text-sm leading-relaxed">{s.desc}</p>
          </div>
        ))}
      </div>
    </Section>
  );
}
