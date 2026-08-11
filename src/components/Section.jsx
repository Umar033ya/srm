export default function Section({ id, className = '', children }) {
  return (
    <section id={id} className={`py-16 sm:py-20 lg:py-24 ${className}`}>
      <div className="max-w-[1280px] mx-auto px-5 sm:px-8">{children}</div>
    </section>
  );
}

export function SectionHeader({ badge, title, description, center = true }) {
  return (
    <div className={`max-w-2xl ${center ? 'mx-auto text-center' : ''} mb-12 sm:mb-14`}>
      {badge && (
        <span className="inline-flex items-center px-3.5 py-1.5 rounded-full text-sm font-semibold bg-brand-50 text-brand-600 mb-4">
          {badge}
        </span>
      )}
      <h2 className="text-[28px] sm:text-[34px] lg:text-[38px] font-extrabold text-slate-900 leading-tight tracking-tight">
        {title}
      </h2>
      {description && (
        <p className="mt-4 text-slate-500 text-[15px] sm:text-base leading-relaxed">{description}</p>
      )}
    </div>
  );
}
