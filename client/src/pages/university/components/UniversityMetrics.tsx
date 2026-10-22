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
  return (
    <div className="grid grid-cols-2 lg:grid-cols-4 gap-3 sm:gap-4">
      <div className="bg-white p-4 sm:p-5 rounded-2xl border border-slate-200/80 shadow-xs flex items-center justify-between">
        <div>
          <p className="text-[11px] font-bold text-slate-500 uppercase tracking-wider">
            Open for Bidding
          </p>
          <h3 className="text-2xl sm:text-3xl font-extrabold text-[#1A3A6B] mt-1">
            {metrics.totalOpen}
          </h3>
          <p className="text-[11px] text-slate-400 mt-0.5">Published by Directorate</p>
        </div>
        <div className="w-11 h-11 rounded-xl bg-blue-50 text-[#1A3A6B] flex items-center justify-center">
          <FolderOpen size={22} />
        </div>
      </div>

      <div className="bg-white p-4 sm:p-5 rounded-2xl border border-slate-200/80 shadow-xs flex items-center justify-between">
        <div>
          <p className="text-[11px] font-bold text-slate-500 uppercase tracking-wider">
            Our Submitted Bids
          </p>
          <h3 className="text-2xl sm:text-3xl font-extrabold text-[#FF6B00] mt-1">
            {metrics.mySubmitted}
          </h3>
          <p className="text-[11px] text-slate-400 mt-0.5">Under Directorate review</p>
        </div>
        <div className="w-11 h-11 rounded-xl bg-orange-50 text-[#FF6B00] flex items-center justify-center">
          <Send size={22} />
        </div>
      </div>

      <div className="bg-white p-4 sm:p-5 rounded-2xl border border-slate-200/80 shadow-xs flex items-center justify-between">
        <div>
          <p className="text-[11px] font-bold text-slate-500 uppercase tracking-wider">
            Awarded R&D Grants
          </p>
          <h3 className="text-2xl sm:text-3xl font-extrabold text-emerald-600 mt-1">
            {metrics.awarded}
          </h3>
          <p className="text-[11px] text-slate-400 mt-0.5">Approved for prototype</p>
        </div>
        <div className="w-11 h-11 rounded-xl bg-emerald-50 text-emerald-600 flex items-center justify-center">
          <Award size={22} />
        </div>
      </div>

      <div className="bg-white p-4 sm:p-5 rounded-2xl border border-slate-200/80 shadow-xs flex items-center justify-between">
        <div>
          <p className="text-[11px] font-bold text-slate-500 uppercase tracking-wider">
            Pending Evaluation
          </p>
          <h3 className="text-2xl sm:text-3xl font-extrabold text-amber-600 mt-1">
            {metrics.underReview}
          </h3>
          <p className="text-[11px] text-slate-400 mt-0.5">Government scrutiny</p>
        </div>
        <div className="w-11 h-11 rounded-xl bg-amber-50 text-amber-600 flex items-center justify-center">
          <Clock size={22} />
        </div>
      </div>
    </div>
  );
};

