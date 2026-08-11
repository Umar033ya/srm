import { useState } from 'react';
import { Menu, X } from 'lucide-react';
import Logo from './Logo';
import Button from './Button';
import MobileMenu from './MobileMenu';

const LINKS = [
  { label: 'Bosh sahifa', href: '#hero' },
  { label: 'Imkoniyatlar', href: '#imkoniyatlar' },
  { label: 'Biz haqimizda', href: '#kimlar-uchun' },
  { label: 'Narxlar', href: '#narxlar' },
  { label: 'FAQ', href: '#faq' },
  { label: 'Kontaktlar', href: '#kontaktlar' },
];

export default function NavBar() {
  const [open, setOpen] = useState(false);

  return (
    <header className="sticky top-0 z-50 bg-white/90 backdrop-blur-md border-b border-slate-100">
      <div className="max-w-[1280px] mx-auto px-5 sm:px-8 h-[76px] flex items-center justify-between">
        <a href="#hero">
          <Logo />
        </a>

        <nav className="hidden lg:flex items-center gap-8">
          {LINKS.map((l) => (
            <a
              key={l.label}
              href={l.href}
              className="text-[15px] text-slate-600 hover:text-slate-900 font-medium transition-colors"
            >
              {l.label}
            </a>
          ))}
        </nav>

        <div className="hidden lg:flex items-center gap-3">
          <Button variant="secondary" size="sm">
            Tizimga kirish
          </Button>
          <Button variant="primary" size="sm">
            Ro'yxatdan o'tish
          </Button>
        </div>

        <button
          className="lg:hidden w-10 h-10 flex items-center justify-center text-slate-700"
          onClick={() => setOpen(true)}
          aria-label="Menyuni ochish"
        >
          <Menu size={26} />
        </button>
      </div>

      <MobileMenu open={open} onClose={() => setOpen(false)} links={LINKS} />
    </header>
  );
}
