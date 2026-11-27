import React from 'react';
import { Check, ExternalLink } from 'lucide-react';
import { STAGES, type ProgressUpdate, type TeamStage } from '../../types/collaboration';

export const StageTracker: React.FC<{ stage: TeamStage; started: boolean }> = ({ stage, started }) => {
  const current = started ? STAGES.findIndex((s) => s.value === stage) : -1;
  return (
    <ol className="flex items-center gap-1 overflow-x-auto pb-1" aria-label="Project stage">
      {STAGES.map((item, index) => {
        const done = index < current;
        const active = index === current;
        return (
          <li key={item.value} className="flex items-center gap-1 shrink-0" aria-current={active ? 'step' : undefined}>
            <span
              className={`w-6 h-6 rounded-full flex items-center justify-center text-[10px] font-bold ${
                done
                  ? 'bg-emerald-600 text-white'
                  : active
                  ? 'bg-[#FF6B00] text-white'
                  : 'bg-slate-200 text-slate-500'
              }`}
            >
              {done ? <Check size={12} aria-hidden="true" /> : index + 1}
            </span>
            <span className={`text-xs font-semibold ${active ? 'text-[#1A3A6B]' : 'text-slate-500'}`}>{item.label}</span>
            {index < STAGES.length - 1 && <span className="w-6 h-px bg-slate-300 mx-1" aria-hidden="true" />}
          </li>
        );
      })}
    </ol>
  );
};

export const ProgressTimeline: React.FC<{ updates: ProgressUpdate[] }> = ({ updates }) => {
  if (updates.length === 0) {
    return <p className="text-xs text-slate-500">No progress updates posted yet.</p>;
  }

  const ordered = [...updates].reverse();
  return (
    <ol className="space-y-3">
      {ordered.map((update, index) => (
        <li key={update._id ?? index} className="p-3.5 bg-slate-50 border border-slate-200 rounded-xl">
          <div className="flex flex-wrap items-center justify-between gap-2">
            <span className="text-[11px] font-bold uppercase text-[#1A3A6B] bg-blue-50 border border-blue-100 px-2 py-0.5 rounded">
              {STAGES.find((s) => s.value === update.stage)?.label ?? update.stage}
            </span>
            <span className="text-[11px] text-slate-500">
              {new Date(update.createdAt).toLocaleDateString('en-IN', { day: 'numeric', month: 'short', year: 'numeric' })}
            </span>
          </div>
          <h5 className="text-sm font-bold text-slate-900 mt-1.5">{update.title}</h5>
          {update.note && <p className="text-xs text-slate-600 mt-1 whitespace-pre-wrap leading-relaxed">{update.note}</p>}
          <div className="mt-2 flex items-center gap-2">
            <div
              className="flex-1 h-1.5 bg-slate-200 rounded-full overflow-hidden"
              role="progressbar"
              aria-valuenow={update.percent}
              aria-valuemin={0}
              aria-valuemax={100}
              aria-label="Stage completion"
            >
              <div className="h-full bg-emerald-600" style={{ width: `${update.percent}%` }} />
            </div>
            <span className="text-[11px] font-bold text-slate-700">{update.percent}%</span>
          </div>
          <div className="mt-2 flex flex-wrap items-center justify-between gap-2 text-[11px] text-slate-500">
            <span>Posted by {update.authorName || 'Team'}</span>
            {update.link && (
              <a
                href={update.link}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-1 font-bold text-[#1A3A6B] hover:underline"
              >
                <ExternalLink size={12} aria-hidden="true" />
                Evidence link
              </a>
            )}
          </div>
        </li>
      ))}
    </ol>
  );
};
