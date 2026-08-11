import { TrendingUp, Zap, Gift } from 'lucide-react';
import Section, { SectionHeader } from '../components/Section';
import DashboardPreview from '../components/DashboardPreview';
import FloatingCard from '../components/FloatingCard';

export default function ProductShowcase() {
  return (
    <Section className="bg-gradient-to-b from-white to-[#f2f4fd]">
      <SectionHeader
        badge="Mahsulot"
        title="Barcha ma'lumotlar ko'zingiz oldida"
        description="DEEPEN ERP dashboard orqali biznesingizning barcha ko'rsatkichlarini bir joyda ko'ring."
      />

      <div className="relative max-w-4xl mx-auto pt-4 pb-6">
        <DashboardPreview />
        <FloatingCard
          icon={<TrendingUp size={15} />}
          label="+12.5% Savdo"
          tone="green"
          className="left-1/2 -translate-x-1/2 -top-4 sm:-top-5"
        />
        <FloatingCard
          icon={<Zap size={15} />}
          label="98.4% Samaradorlik"
          tone="orange"
          delay
          className="-left-2 sm:-left-8 bottom-8 sm:bottom-14"
        />
        <FloatingCard
          icon={<Gift size={15} />}
          label="18 Filial"
          tone="blue"
          className="-right-2 sm:-right-8 bottom-8 sm:bottom-14"
        />
      </div>
    </Section>
  );
}
