export default function Badge({ children, dot = false, tone = 'blue', className = '' }) {
  const tones = {
    blue: 'bg-brand-50 text-brand-600',
    rose: 'bg-rose-50 text-rose-600',
    dark: 'bg-white/10 text-white border border-white/15',
  };

  return (
    <span
      className={`inline-flex items-center gap-1.5 px-3.5 py-1.5 rounded-full text-sm font-semibold ${tones[tone]} ${className}`}
    >
      {dot && <span className="w-1.5 h-1.5 rounded-full bg-current" />}
      {children}
    </span>
  );
}
