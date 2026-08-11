export default function Logo({ light = false }) {
  return (
    <div className="flex items-center gap-2.5">
      <div className="w-9 h-9 rounded-lg bg-brand-500 flex items-center justify-center text-white font-bold text-lg shrink-0">
        D
      </div>
      <span className={`font-bold text-[19px] tracking-tight ${light ? 'text-white' : 'text-slate-900'}`}>
        DEEPEN
      </span>
    </div>
  );
}
