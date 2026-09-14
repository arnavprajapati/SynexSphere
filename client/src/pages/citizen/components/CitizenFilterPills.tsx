import React from 'react';

interface CitizenFilterPillsProps {
  statusFilter: 'all' | 'open' | 'closed';
  setStatusFilter: (filter: 'all' | 'open' | 'closed') => void;
  totalCount: number;
  openCount: number;
  closedCount: number;
}

export const CitizenFilterPills: React.FC<CitizenFilterPillsProps> = ({
  statusFilter,
  setStatusFilter,
  totalCount,
  openCount,
  closedCount,
}) => {
  return (
    <div className="flex items-center justify-center gap-3 sm:gap-4 flex-wrap pb-1">
      {/* Total Pill */}
      <button
        onClick={() => setStatusFilter('all')}
        className={`flex items-center gap-2 px-5 py-2 rounded-xl text-xs sm:text-sm font-bold transition-all cursor-pointer ${
          statusFilter === 'all'
            ? 'bg-[#1A3A6B] text-white shadow-xs ring-2 ring-[#1A3A6B]/20'
            : 'bg-white text-slate-700 hover:bg-slate-50 border border-slate-200 shadow-2xs'
        }`}
      >
        <span>Total</span>
        <span
          className={`text-xs px-2 py-0.5 rounded-md font-extrabold ${
            statusFilter === 'all'
              ? 'bg-white/20 text-white'
              : 'bg-slate-100 text-slate-800'
          }`}
        >
          {totalCount}
        </span>
      </button>

      {/* Open Pill */}
      <button
        onClick={() => setStatusFilter('open')}
        className={`flex items-center gap-2 px-5 py-2 rounded-xl text-xs sm:text-sm font-bold transition-all cursor-pointer ${
          statusFilter === 'open'
            ? 'bg-[#FF6B00] text-white shadow-xs ring-2 ring-[#FF6B00]/25'
            : 'bg-white text-slate-700 hover:bg-slate-50 border border-slate-200 shadow-2xs'
        }`}
      >
        <span
          className={`w-2 h-2 rounded-full ${
            statusFilter === 'open' ? 'bg-white animate-pulse' : 'bg-[#FF6B00]'
          }`}
        />
        <span>Open</span>
        <span
          className={`text-xs px-2 py-0.5 rounded-md font-extrabold ${
            statusFilter === 'open'
              ? 'bg-white/20 text-white'
              : 'bg-orange-50 text-[#FF6B00]'
          }`}
        >
          {openCount}
        </span>
      </button>

      {/* Closed Pill */}
      <button
        onClick={() => setStatusFilter('closed')}
        className={`flex items-center gap-2 px-5 py-2 rounded-xl text-xs sm:text-sm font-bold transition-all cursor-pointer ${
          statusFilter === 'closed'
            ? 'bg-emerald-700 text-white shadow-xs ring-2 ring-emerald-700/25'
            : 'bg-white text-slate-700 hover:bg-slate-50 border border-slate-200 shadow-2xs'
        }`}
      >
        <span
          className={`w-2 h-2 rounded-full ${
            statusFilter === 'closed' ? 'bg-white' : 'bg-emerald-600'
          }`}
        />
        <span>Closed</span>
        <span
          className={`text-xs px-2 py-0.5 rounded-md font-extrabold ${
            statusFilter === 'closed'
              ? 'bg-white/20 text-white'
              : 'bg-emerald-50 text-emerald-800'
          }`}
        >
          {closedCount}
        </span>
      </button>
    </div>
  );
};
