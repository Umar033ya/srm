import { Send, Phone, Mail } from 'lucide-react';
import Logo from '../components/Logo';

const COLUMNS = [
  {
    title: 'MAHSULOT',
    links: ['Imkoniyatlar', 'Narxlar', 'FAQ'],
  },
  {
    title: 'KOMPANIYA',
    links: ['Biz haqimizda', 'Kontaktlar'],
  },
  {
    title: 'YORDAM',
    links: ['Yordam markazi', 'Maxfiylik siyosati', 'Foydalanish shartlari'],
  },
];

export default function Footer() {
  return (
    <footer className="bg-[#0a0e1a] pt-16 sm:pt-20 pb-8">
      <div className="max-w-[1280px] mx-auto px-5 sm:px-8">
        <div className="grid sm:grid-cols-2 lg:grid-cols-4 gap-10 pb-10 border-b border-white/10">
          <div>
            <Logo light />
            <p className="mt-4 text-slate-400 text-sm leading-relaxed max-w-xs">
              Savdo markazlari va retail bizneslar uchun zamonaviy ERP platforma.
            </p>
            <div className="mt-5 flex items-center gap-3">
              <SocialIcon icon={Send} />
              <SocialIcon icon={Phone} />
              <SocialIcon icon={Mail} />
            </div>
          </div>

          {COLUMNS.map((col) => (
            <div key={col.title}>
              <div className="text-slate-500 text-xs font-bold tracking-wider mb-4">{col.title}</div>
              <div className="flex flex-col gap-3">
                {col.links.map((l) => (
                  <a key={l} href="#" className="text-slate-300 text-sm hover:text-white transition-colors">
                    {l}
                  </a>
                ))}
              </div>
            </div>
          ))}
        </div>

        <div className="pt-6 text-center text-slate-500 text-sm">
          © {new Date().getFullYear()} DEEPEN. Barcha huquqlar himoyalangan.
        </div>
      </div>
    </footer>
  );
}

function SocialIcon({ icon: Icon }) {
  return (
    <a
      href="#"
      className="w-9 h-9 rounded-full bg-white/5 flex items-center justify-center text-slate-300 hover:bg-white/10 hover:text-white transition-colors"
    >
      <Icon size={15} />
    </a>
  );
}
