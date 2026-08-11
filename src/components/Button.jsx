export default function Button({
  children,
  variant = 'primary',
  size = 'md',
  className = '',
  ...props
}) {
  const base =
    'inline-flex items-center justify-center gap-2 font-semibold rounded-xl transition-all duration-200 whitespace-nowrap';

  const sizes = {
    sm: 'px-4 py-2 text-sm',
    md: 'px-6 py-3 text-[15px]',
    lg: 'px-7 py-3.5 text-base',
  };

  const variants = {
    primary:
      'bg-brand-500 text-white shadow-soft hover:bg-brand-600 hover:shadow-lg active:scale-[0.98]',
    secondary:
      'bg-white text-slate-900 border border-slate-200 hover:border-slate-300 hover:bg-slate-50 active:scale-[0.98]',
    dark:
      'bg-white/10 text-white border border-white/20 hover:bg-white/20 active:scale-[0.98]',
    ghost:
      'text-slate-600 hover:text-slate-900',
  };

  return (
    <button className={`${base} ${sizes[size]} ${variants[variant]} ${className}`} {...props}>
      {children}
    </button>
  );
}
