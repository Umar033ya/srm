export default function FloatingCard({ icon, label, tone = 'green', className = '', delay = false }) {
  const tones = {
    green: 'text-emerald-500',
    blue: 'text-brand-600',
    orange: 'text-orange-500',
    purple: 'text-violet-600',
  };

  return (
    <div
      className={`absolute bg-white rounded-full shadow-soft px-4 py-2.5 flex items-center gap-2 text-sm font-bold whitespace-nowrap ${
        delay ? 'animate-float-delayed' : 'animate-float'
      } ${className}`}
    >
      {icon && <span className={tones[tone]}>{icon}</span>}
      <span className={tones[tone]}>{label}</span>
    </div>
  );
}
