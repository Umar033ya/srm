const ITEMS = [
  { emoji: '⏱️', title: '24/7 Monitoring', sub: 'Uzluksiz kuzatuv' },
  { emoji: '📊', title: 'Real-time Analytics', sub: 'Jonli tahlil' },
  { emoji: '🏢', title: 'Multi-branch', sub: "Ko'p filial boshqaruv" },
  { emoji: '🔒', title: 'Xavfsiz ma\'lumotlar', sub: 'Enterprise darajada' },
];

export default function TrustStrip() {
  return (
    <section className="bg-[#f2f4fd] pt-[50px]">
      <div className="max-w-[1280px] mx-auto px-5 sm:px-8 pb-16 sm:pb-20">
        <p className="text-center text-xs sm:text-sm font-bold tracking-wider text-slate-400 mb-8">
          BIZNESINGIZNI BOSHQARISHNI SODDALASHTIRING
        </p>
        <div className="grid grid-cols-2 lg:grid-cols-4 gap-4">
          {ITEMS.map((item) => (
            <div
              key={item.title}
              className="bg-white rounded-2xl border border-slate-100 shadow-card px-5 py-6 text-center hover:-translate-y-0.5 transition-transform"
            >
              <div className="text-2xl mb-3">{item.emoji}</div>
              <div className="font-bold text-slate-900 text-[15px]">{item.title}</div>
              <div className="text-slate-400 text-sm mt-0.5">{item.sub}</div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
