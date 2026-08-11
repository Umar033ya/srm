import { useState } from 'react';
import { ChevronDown } from 'lucide-react';
import Section, { SectionHeader } from '../components/Section';

const FAQS = [
  {
    q: 'DEEPEN ERP kimlar uchun?',
    a: "DEEPEN ERP savdo markazlari, retail bizneslar, ko'p filiali kompaniyalar va ularning rahbarlari uchun mo'ljallangan. Kichik biznesdan yirik korporatsiyalargacha ishlaydi.",
  },
  { 
    q: 'Tizimni qanday ishlatishni o\'rganaman?',
    a:"Biz yangi mijozlar uchun bepul onboarding va trening o'tkazamiz. Video qo'llanmalar, hujjatlar va 24/7 support xizmati ham mavjud."
   },
  {
     q: 'Bir nechta filialni boshqarish mumkinmi?',
     a:"Ha, DEEPEN ERP asosiy afzalligi shu. Siz yagona dashboarddan barcha filiallaringizni real vaqt rejimida kuzatishingiz mumkin."
  },
  { 
    q: 'Xodimlar uchun alohida permissions berish mumkinmi?',
    a:"Ha, granular role-based access control tizimi mavjud. Har bir xodim uchun aniq qaysi modullar va funksiyalar ko'rinishini sozlay olasiz."
  },
  { 
    q: "Ma'lumotlar xavfsizligi qanday ta'minlanadi?",
    a:"Barcha ma'lumotlar AES-256 shifrlash bilan himoyalangan. Serverlar Germaniya va Singaporeda, GDPR talablariga mos. Kunlik backup va audit log mavjud."
  },
  { 
    q: 'Demo versiyasi mavjudmi?',
    a:"Ha, bepul 14 kunlik trial davri taqdim etiladi. Shuningdek, mutaxassisimiz bilan shaxsiy demo seansini band qilishingiz mumkin."
  },
  {
     q: 'Narxlar qanday belgilanadi?' ,
     a: "Narxlar filiallar soni, xodimlar soni va kerakli modullar asosida individual hisoblanadi. Aniq narx olish uchun ariza qoldiring."
    },
];

export default function FAQ() {
  const [openIndex, setOpenIndex] = useState(0);

  return (
    <Section id="faq" className="bg-[#f8f9fd]">
      <SectionHeader badge="FAQ" title="Ko'p beriladigan savollar" />

      <div className="max-w-3xl mx-auto flex flex-col gap-3">
        {FAQS.map((item, i) => {
          const isOpen = openIndex === i;
          return (
            <div
              key={item.q}
              className={`rounded-xl border transition-colors ${
                isOpen ? 'bg-brand-50/60 border-brand-100' : 'bg-white border-slate-100'
              }`}
            >
              <button
                className="w-full flex items-center justify-between gap-4 px-5 py-4 text-left"
                onClick={() => setOpenIndex(isOpen ? -1 : i)}
              >
                <span className="font-bold text-slate-900 text-[15px]">{item.q}</span>
                <ChevronDown
                  size={18}
                  className={`text-slate-400 shrink-0 transition-transform duration-200 ${
                    isOpen ? 'rotate-180' : ''
                  }`}
                />
              </button>
              {isOpen && item.a && (
                <div className="px-5 pb-4 text-slate-500 text-sm leading-relaxed">{item.a}</div>
              )}
            </div>
          );
        })}
      </div>
    </Section>
  );
}
