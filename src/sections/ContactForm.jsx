import { useState } from 'react';
import { Phone, Mail, Send, MapPin } from 'lucide-react';
import Badge from '../components/Badge';
import Button from '../components/Button';

const CONTACTS = [
  { icon: Phone, text: '+998 71 200 00 00' },
  { icon: Mail, text: 'info@deepen.uz' },
  { icon: Send, text: '@deepenerp' },
  { icon: MapPin, text: "Toshkent, O'zbekiston" },
];

export default function ContactForm() {
  const [form, setForm] = useState({
    name: '',
    phone: '',
    company: '',
    city: '',
    type: '',
    comment: '',
  });

  const update = (key) => (e) => setForm((f) => ({ ...f, [key]: e.target.value }));

  const handleSubmit = (e) => {
    e.preventDefault();
  };

  return (
    <section id="kontaktlar" className="py-16 sm:py-20 lg:py-24">
      <div className="max-w-[1280px] mx-auto px-5 sm:px-8">
        <div className="grid lg:grid-cols-2 gap-12 items-start">
          <div>
            <Badge>Ariza qoldiring</Badge>
            <h2 className="mt-5 text-[26px] sm:text-[32px] lg:text-[36px] font-extrabold text-slate-900 leading-tight">
              Biznesingizni raqamlashtirishni bugundan boshlang
            </h2>
            <p className="mt-4 text-slate-500 text-[15px] sm:text-base leading-relaxed max-w-md">
              DEEPEN ERP haqida batafsil ma'lumot olish uchun ariza qoldiring. Mutaxassisimiz siz bilan tez
              orada bog'lanadi.
            </p>

            <div className="mt-8 flex flex-col gap-4">
              {CONTACTS.map(({ icon: Icon, text }) => (
                <div key={text} className="flex items-center gap-3">
                  <span className="w-9 h-9 rounded-full bg-brand-50 text-brand-600 flex items-center justify-center shrink-0">
                    <Icon size={16} />
                  </span>
                  <span className="text-slate-700 font-medium text-[15px]">{text}</span>
                </div>
              ))}
            </div>
          </div>

          <form
            onSubmit={handleSubmit}
            className="bg-white border border-slate-100 shadow-card rounded-2xl p-6 sm:p-7 flex flex-col gap-4"
          >
            <div className="grid sm:grid-cols-2 gap-4">
              <Field label="Ism va familiya *">
                <input
                  type="text"
                  placeholder="Alisher Karimov"
                  value={form.name}
                  onChange={update('name')}
                  className={inputClass}
                />
              </Field>
              <Field label="Telefon raqam *">
                <input
                  type="tel"
                  placeholder="+998 90 123 45 67"
                  value={form.phone}
                  onChange={update('phone')}
                  className={inputClass}
                />
              </Field>
            </div>

            <Field label="Kompaniya nomi *">
              <input
                type="text"
                placeholder="Elbrus Mall LLC"
                value={form.company}
                onChange={update('company')}
                className={inputClass}
              />
            </Field>

            <div className="grid sm:grid-cols-2 gap-4">
              <Field label="Shahar">
                <input
                  type="text"
                  placeholder="Toshkent"
                  value={form.city}
                  onChange={update('city')}
                  className={inputClass}
                />
              </Field>
              <Field label="Biznes turi">
                <select value={form.type} onChange={update('type')} className={inputClass}>
                  <option value="">Tanlang</option>
                  <option value="savdo">Savdo markazi</option>
                  <option value="retail">Retail biznes</option>
                  <option value="boshqa">Boshqa</option>
                </select>
              </Field>
            </div>

            <Field label="Izoh">
              <textarea
                placeholder="Qo'shimcha ma'lumotlar..."
                value={form.comment}
                onChange={update('comment')}
                rows={4}
                className={`${inputClass} resize-none`}
              />
            </Field>

            <Button type="submit" variant="primary" className="w-full mt-1">
              Ariza yuborish →
            </Button>
          </form>
        </div>
      </div>
    </section>
  );
}

const inputClass =
  'w-full border border-slate-200 rounded-lg px-3.5 py-2.5 text-[15px] text-slate-800 placeholder:text-slate-400 focus:outline-none focus:ring-2 focus:ring-brand-500/30 focus:border-brand-400 transition-colors';

function Field({ label, children }) {
  return (
    <label className="flex flex-col gap-1.5">
      <span className="text-sm font-medium text-slate-700">{label}</span>
      {children}
    </label>
  );
}
