import { X } from 'lucide-react';
import Logo from './Logo';
import Button from './Button';

export default function MobileMenu({ open, onClose, links }) {
  return (
    <div
      className={`fixed inset-0 z-[60] lg:hidden transition-opacity duration-300 ${
        open ? 'opacity-100 pointer-events-auto' : 'opacity-0 pointer-events-none'
      }`}
    >
      <div
        className="absolute inset-0 bg-slate-900/40 backdrop-blur-sm"
        onClick={onClose}
      />
      <div
        className={`absolute top-0 right-0 h-full w-[82%] max-w-sm bg-white shadow-2xl transition-transform duration-300 flex flex-col ${
          open ? 'translate-x-0' : 'translate-x-full'
        }`}
      >
        <div className="flex items-center justify-between h-[76px] px-5 border-b border-slate-100">
          <Logo />
          <button
            className="w-10 h-10 flex items-center justify-center text-slate-600"
            onClick={onClose}
            aria-label="Yopish"
          >
            <X size={24} />
          </button>
        </div>

        <nav className="flex flex-col p-5 gap-1">
          {links.map((l) => (
            <a
              key={l.label}
              href={l.href}
              onClick={onClose}
              className="px-3 py-3 rounded-lg text-[15px] font-medium text-slate-700 hover:bg-slate-50"
            >
              {l.label}
            </a>
          ))}
        </nav>

        <div className="mt-auto p-5 flex flex-col gap-3 border-t border-slate-100">
          <Button variant="secondary" className="w-full" onClick={onClose}>
            Tizimga kirish
          </Button>
          <Button variant="primary" className="w-full" onClick={onClose}>
            Ro'yxatdan o'tish
          </Button>
        </div>
      </div>
    </div>
  );
}
