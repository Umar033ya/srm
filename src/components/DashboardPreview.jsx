import { LayoutGrid, PenLine, User, Building2, BarChart3, Settings, TrendingUp } from 'lucide-react';

const STATS = [
  { label: 'Savdo', value: '₮48.2M', delta: '+12.5%' },
  { label: 'Xodimlar', value: '245', delta: '+3' },
  { label: 'Filiallar', value: '18', delta: 'Faol' },
  { label: 'Buyurtmalar', value: '1,842', delta: '+8.4%' },
];

const MONTHS = ['Yan', 'Fev', 'Mar', 'Apr', 'May', 'Iyn', 'Iyl', 'Avg', 'Sen', 'Okt', 'Noy', 'Dek'];
const HEIGHTS = [30, 38, 34, 44, 40, 48, 42, 50, 46, 62, 74, 92];

const OPERATIONS = [
  { initial: 'E', color: 'bg-teal-600', name: 'Elbrus Mall', place: 'Toshkent', time: '2 daq oldin', amount: '₮2.4M' },
  { initial: 'P', color: 'bg-indigo-700', name: 'Park House', place: 'Samarqand', time: '5 daq oldin', amount: '₮1.8M' },
  { initial: 'M', color: 'bg-purple-700', name: 'MegaPark', place: 'Buxoro', time: '12 daq oldin', amount: '₮3.1M' },
];

const SIDEBAR_ICONS = [PenLine, User, Building2, BarChart3, Settings];

export default function DashboardPreview({ className = '' }) {
  return (
    <div
      className={`bg-[#0b0f19] rounded-2xl sm:rounded-3xl border border-white/10 shadow-2xl overflow-hidden w-full ${className}`}
    >
      {/* Title bar */}
      <div className="flex items-center justify-between px-4 sm:px-5 py-3.5 border-b border-white/10">
        <div className="flex items-center gap-1.5">
          <span className="w-3 h-3 rounded-full bg-red-500" />
          <span className="w-3 h-3 rounded-full bg-yellow-400" />
          <span className="w-3 h-3 rounded-full bg-green-500" />
        </div>
        <div className="bg-white/5 text-slate-400 text-xs px-4 py-1.5 rounded-md">app.deepen.uz</div>
        <div className="w-7 h-7 rounded-full bg-brand-500" />
      </div>

      <div className="flex">
        {/* Sidebar */}
        <div className="hidden sm:flex flex-col items-center gap-4 py-5 px-3 border-r border-white/10">
          <div className="w-9 h-9 rounded-lg bg-brand-500 flex items-center justify-center text-white">
            <LayoutGrid size={18} />
          </div>
          {SIDEBAR_ICONS.map((Icon, i) => (
            <div key={i} className="w-9 h-9 rounded-lg flex items-center justify-center text-slate-500">
              <Icon size={17} />
            </div>
          ))}
        </div>

        {/* Main content */}
        <div className="flex-1 p-4 sm:p-6 min-w-0">
          <div className="flex items-start justify-between mb-5">
            <div>
              <div className="text-slate-500 text-xs font-medium">DEEPEN ERP</div>
              <div className="text-white font-bold text-lg">Bosh panel</div>
            </div>
            <div className="flex items-center gap-1.5 bg-white/5 rounded-lg p-1">
              <span className="bg-brand-500 text-white text-xs font-semibold px-3 py-1.5 rounded-md">Bugun</span>
              <span className="text-slate-400 text-xs font-medium px-3 py-1.5">Hafta</span>
            </div>
          </div>

          {/* Stat cards */}
          <div className="grid grid-cols-2 sm:grid-cols-4 gap-2.5 sm:gap-3 mb-4">
            {STATS.map((s) => (
              <div key={s.label} className="bg-white/[0.04] border border-white/10 rounded-xl p-3">
                <div className="text-slate-400 text-[11px] sm:text-xs mb-1.5">{s.label}</div>
                <div className="text-white font-bold text-base sm:text-lg">{s.value}</div>
                <div className="text-emerald-400 text-[11px] sm:text-xs font-medium">{s.delta}</div>
              </div>
            ))}
          </div>

          {/* Chart */}
          <div className="bg-white/[0.04] border border-white/10 rounded-xl p-3 sm:p-4 mb-4">
            <div className="flex items-center justify-between mb-3">
              <span className="text-slate-300 text-xs sm:text-sm font-medium">Savdo dinamikasi</span>
              <span className="text-slate-500 text-xs">2026</span>
            </div>
            <div className="flex items-end justify-between gap-1 sm:gap-2 h-24">
              {MONTHS.map((m, i) => (
                <div key={m} className="flex-1 flex flex-col items-center gap-1.5">
                  <div
                    className={`w-full rounded-t-sm ${
                      i >= 9 ? 'bg-gradient-to-t from-brand-700 to-brand-400' : 'bg-white/10'
                    }`}
                    style={{ height: `${HEIGHTS[i]}%` }}
                  />
                  <span className="text-slate-600 text-[9px] sm:text-[10px]">{m}</span>
                </div>
              ))}
            </div>
          </div>

          {/* Recent operations */}
          <div className="bg-white/[0.04] border border-white/10 rounded-xl p-3 sm:p-4">
            <div className="text-slate-300 text-xs sm:text-sm font-medium mb-3">Oxirgi operatsiyalar</div>
            <div className="flex flex-col gap-3">
              {OPERATIONS.map((op) => (
                <div key={op.name} className="flex items-center justify-between">
                  <div className="flex items-center gap-2.5 min-w-0">
                    <div
                      className={`w-8 h-8 rounded-full ${op.color} flex items-center justify-center text-white text-xs font-bold shrink-0`}
                    >
                      {op.initial}
                    </div>
                    <div className="min-w-0">
                      <div className="text-white text-sm font-medium truncate">{op.name}</div>
                      <div className="text-slate-500 text-xs truncate">
                        {op.place} · {op.time}
                      </div>
                    </div>
                  </div>
                  <div className="text-emerald-400 text-sm font-semibold shrink-0">{op.amount}</div>
                </div>
              ))}
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
