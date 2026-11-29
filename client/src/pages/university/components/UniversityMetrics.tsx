import React from 'react';
import { FolderOpen, Send, Award, Clock } from 'lucide-react';

interface UniversityMetricsProps {
  metrics: {
    totalOpen: number;
    mySubmitted: number;
    awarded: number;
    underReview: number;
  };
}

export const UniversityMetrics: React.FC<UniversityMetricsProps> = ({ metrics }) => {
  const cards = [
    {
      label: 'Open for Bidding',
      value: metrics.totalOpen,
      hint: 'Published by Directorate',
      icon: FolderOpen,
      bar: 'bg-[#1A3A6B]',
      valueColor: 'text-[#1A3A6B]',
      iconWrap: 'bg-[#1A3A6B]/8 text-[#1A3A6B] ring-1 ring-[#1A3A6B]/15',
      dot: 'bg-[#1A3A6B]',
    },
    {
      label: 'Our Submitted Bids',
      value: metrics.mySubmitted,
      hint: 'Under Directorate review',
      icon: Send,
      bar: 'bg-[#FF6B00]',
      valueColor: 'text-[#FF6B00]',
      iconWrap: 'bg-[#FF6B00]/10 text-[#FF6B00] ring-1 ring-[#FF6B00]/20',
      dot: 'bg-[#FF6B00]',
    },
    {
      label: 'Awarded R&D Grants',
      value: metrics.awarded,
      hint: 'Approved for prototype',
      icon: Award,
      bar: 'bg-emerald-600',
      valueColor: 'text-emerald-700',
      iconWrap: 'bg-emerald-50 text-emerald-600 ring-1 ring-emerald-200',
      dot: 'bg-emerald-500',
    },
    {
      label: 'Pending Evaluation',
      value: metrics.underReview,
      hint: 'Government scrutiny',
      icon: Clock,
      bar: 'bg-amber-500',
      valueColor: 'text-amber-600',
      iconWrap: 'bg-amber-50 text-amber-600 ring-1 ring-amber-200',
      dot: 'bg-amber-500',
    },
  ];

  return (
    <div className="grid grid-cols-2 lg:grid-cols-4 gap-3 sm:gap-4">
      {cards.map((card) => {
        const Icon = card.icon;
        return (
          <div
            key={card.label}
            className="group relative bg-white rounded-2xl border border-slate-200/90 shadow-xs hover:shadow-md hover:-translate-y-0.5 transition-all duration-200 overflow-hidden p-4 sm:p-5"
          >
            <div className={`absolute top-0 inset-x-0 h-1 ${card.bar}`} />
            <div className="flex items-start justify-between gap-2">
              <span className="text-[11px] font-bold text-slate-500 uppercase tracking-wider leading-tight">
                {card.label}
              </span>
              <div className={`w-9 h-9 rounded-xl flex items-center justify-center shrink-0 ${card.iconWrap}`}>
                <Icon size={18} strokeWidth={2.2} aria-hidden="true" />
              </div>
            </div>
            <div className={`text-2xl sm:text-3xl font-black tracking-tight tabular-nums mt-2 ${card.valueColor}`}>
              {card.value}
            </div>
            <div className="flex items-center gap-1.5 mt-1.5">
              <span className={`w-1.5 h-1.5 rounded-full shrink-0 ${card.dot}`} />
              <p className="text-[11px] font-medium text-slate-500 truncate">{card.hint}</p>
            </div>
          </div>
        );
      })}
    </div>
  );
};

