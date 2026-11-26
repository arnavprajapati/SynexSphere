import React from 'react';
import { Link } from 'react-router-dom';
import { LogOut, RefreshCw, Settings, X } from 'lucide-react';

export interface PortalTab {
  id: string;
  label: string;
}

interface PortalShellProps {
  stripTitle: string;
  stripSubtitle: string;
  portalLabel: string;
  tabs: PortalTab[];
  activeTab: string;
  onTabChange: (id: string) => void;
  userLabel: string;
  userCaption: string;
  onProfile: () => void;
  onRefresh: () => void;
  refreshing: boolean;
  onLogout: () => void;
  children: React.ReactNode;
}

export const PortalShell: React.FC<PortalShellProps> = ({
  stripTitle,
  stripSubtitle,
  portalLabel,
  tabs,
  activeTab,
  onTabChange,
  userLabel,
  userCaption,
  onProfile,
  onRefresh,
  refreshing,
  onLogout,
  children,
}) => (
  <div className="min-h-screen bg-[#F5F7FA] flex flex-col font-sans">
    <div className="bg-[#1A3A6B] text-white text-xs px-4 md:px-8 py-2 flex items-center justify-between gap-3">
      <div className="flex items-center gap-2 min-w-0">
        <span className="font-semibold tracking-wide truncate">{stripTitle}</span>
        <span className="opacity-40 hidden md:inline">|</span>
        <span className="text-white/80 hidden md:inline truncate">{stripSubtitle}</span>
      </div>
      <div className="flex items-center gap-4 shrink-0">
        <button
          type="button"
          onClick={onProfile}
          className="hidden sm:flex items-center gap-1.5 text-white/90 hover:text-white hover:underline cursor-pointer"
        >
          <Settings size={13} className="text-[#FF6B00]" aria-hidden="true" />
          <span>Profile</span>
        </button>
        <button
          type="button"
          onClick={onLogout}
          className="flex items-center gap-1 text-white/90 hover:text-white hover:underline cursor-pointer"
        >
          <LogOut size={13} aria-hidden="true" />
          <span>Logout</span>
        </button>
      </div>
    </div>

    <header className="bg-white border-b border-gray-200 sticky top-0 z-30 shadow-xs">
      <div className="max-w-7xl mx-auto px-4 md:px-8 h-16 flex items-center justify-between gap-3">
        <div className="flex items-center gap-4 min-w-0">
          <Link to="/" className="flex items-center gap-2 select-none shrink-0">
            <img
              src="https://res.cloudinary.com/dzz1wmydl/image/upload/v1788554334/synexsphere_nzhky9.png"
              alt=""
              className="h-8 w-auto object-contain"
            />
            <div className="flex flex-col">
              <span className="font-extrabold tracking-tight leading-none text-base">
                <span className="text-[#1A3A6B]">SYNEX</span>
                <span className="text-[#FF6B00]">SPHERE</span>
              </span>
              <span className="text-[7.5px] text-[#1A3A6B] font-bold tracking-wider uppercase">{portalLabel}</span>
            </div>
          </Link>

          <nav aria-label="Sections" className="hidden md:flex items-center gap-1 ml-4 bg-slate-100 p-1 rounded-xl">
            {tabs.map((tab) => (
              <button
                key={tab.id}
                type="button"
                onClick={() => onTabChange(tab.id)}
                aria-current={activeTab === tab.id ? 'page' : undefined}
                className={`px-3.5 py-1.5 rounded-lg text-xs font-bold transition-all cursor-pointer ${
                  activeTab === tab.id ? 'bg-white text-[#1A3A6B] shadow-xs' : 'text-slate-600 hover:text-slate-900'
                }`}
              >
                {tab.label}
              </button>
            ))}
          </nav>
        </div>

        <div className="flex items-center gap-3">
          <button
            type="button"
            onClick={onRefresh}
            disabled={refreshing}
            aria-label="Refresh"
            className="p-2 text-slate-500 hover:text-[#1A3A6B] hover:bg-slate-100 rounded-lg transition-colors cursor-pointer"
          >
            <RefreshCw size={17} className={refreshing ? 'animate-spin text-[#1A3A6B]' : ''} aria-hidden="true" />
          </button>
          <div className="flex items-center gap-2 pl-2 border-l border-slate-200">
            <div className="w-8 h-8 rounded-full bg-[#1A3A6B] text-white flex items-center justify-center font-bold text-xs">
              {userLabel.slice(0, 2).toUpperCase()}
            </div>
            <div className="hidden sm:flex flex-col text-left">
              <span className="text-xs font-bold text-slate-800 line-clamp-1 max-w-[150px]">{userLabel}</span>
              <span className="text-[10px] text-slate-500 font-medium uppercase">{userCaption}</span>
            </div>
          </div>
        </div>
      </div>
    </header>

    <nav aria-label="Sections" className="md:hidden flex bg-white border-b border-slate-200 px-4 py-2 gap-2">
      {tabs.map((tab) => (
        <button
          key={tab.id}
          type="button"
          onClick={() => onTabChange(tab.id)}
          aria-current={activeTab === tab.id ? 'page' : undefined}
          className={`flex-1 py-2 text-xs font-bold rounded-lg ${
            activeTab === tab.id ? 'bg-[#1A3A6B] text-white' : 'bg-slate-100 text-slate-700'
          }`}
        >
          {tab.label}
        </button>
      ))}
    </nav>

    <main className="max-w-7xl mx-auto px-4 md:px-8 py-6 flex-1 w-full space-y-6">{children}</main>
  </div>
);

interface ModalProps {
  title: string;
  subtitle?: string;
  onClose?: () => void;
  wide?: boolean;
  children: React.ReactNode;
}

export const Modal: React.FC<ModalProps> = ({ title, subtitle, onClose, wide, children }) => (
  <div
    data-lenis-prevent
    className="fixed inset-0 z-50 bg-slate-900/60 backdrop-blur-xs flex items-center justify-center p-4"
    role="dialog"
    aria-modal="true"
    aria-label={title}
  >
    <div
      className={`bg-white rounded-2xl w-full ${wide ? 'max-w-3xl' : 'max-w-lg'} max-h-[90vh] shadow-2xl border border-slate-200 overflow-hidden flex flex-col`}
    >
      <div className="bg-[#1A3A6B] text-white p-4 flex items-start justify-between gap-3 shrink-0">
        <div>
          <h3 className="font-bold text-base">{title}</h3>
          {subtitle && <p className="text-xs text-white/75 mt-0.5">{subtitle}</p>}
        </div>
        {onClose && (
          <button type="button" onClick={onClose} aria-label="Close" className="text-white/70 hover:text-white cursor-pointer">
            <X size={18} aria-hidden="true" />
          </button>
        )}
      </div>
      <div data-lenis-prevent className="p-5 flex-1 min-h-0 overflow-y-auto overscroll-contain">{children}</div>
    </div>
  </div>
);

export const Card: React.FC<{ className?: string; children: React.ReactNode }> = ({ className = '', children }) => (
  <div className={`bg-white rounded-2xl border border-slate-200 shadow-xs ${className}`}>{children}</div>
);

export const EmptyState: React.FC<{ icon: React.ReactNode; title: string; children?: React.ReactNode }> = ({
  icon,
  title,
  children,
}) => (
  <Card className="p-12 text-center space-y-2">
    <div className="text-slate-300 flex justify-center">{icon}</div>
    <h4 className="text-base font-bold text-slate-800">{title}</h4>
    {children && <div className="text-xs text-slate-500 max-w-md mx-auto leading-relaxed">{children}</div>}
  </Card>
);

export const Badge: React.FC<{ className: string; children: React.ReactNode }> = ({ className, children }) => (
  <span className={`text-[11px] font-bold px-2.5 py-0.5 rounded-full border ${className}`}>{children}</span>
);

const METRIC_TONES = {
  navy: {
    bar: 'bg-[#1A3A6B]',
    value: 'text-[#1A3A6B]',
    icon: 'bg-[#1A3A6B]/8 text-[#1A3A6B] ring-1 ring-[#1A3A6B]/15',
    dot: 'bg-[#1A3A6B]',
  },
  orange: {
    bar: 'bg-[#FF6B00]',
    value: 'text-[#FF6B00]',
    icon: 'bg-[#FF6B00]/10 text-[#FF6B00] ring-1 ring-[#FF6B00]/20',
    dot: 'bg-[#FF6B00]',
  },
  emerald: {
    bar: 'bg-emerald-600',
    value: 'text-emerald-700',
    icon: 'bg-emerald-50 text-emerald-600 ring-1 ring-emerald-200',
    dot: 'bg-emerald-500',
  },
  amber: {
    bar: 'bg-amber-500',
    value: 'text-amber-600',
    icon: 'bg-amber-50 text-amber-600 ring-1 ring-amber-200',
    dot: 'bg-amber-500',
  },
} as const;

export const MetricCard: React.FC<{
  label: string;
  value: React.ReactNode;
  icon: React.ReactNode;
  tone?: keyof typeof METRIC_TONES;
  hint?: string;
}> = ({ label, value, icon, tone = 'navy', hint }) => {
  const styles = METRIC_TONES[tone];
  return (
    <div className="relative bg-white rounded-2xl border border-slate-200/90 shadow-xs hover:shadow-md hover:-translate-y-0.5 transition-all duration-200 overflow-hidden p-4 sm:p-5">
      <div className={`absolute top-0 inset-x-0 h-1 ${styles.bar}`} />
      <div className="flex items-start justify-between gap-2">
        <span className="text-[11px] font-bold text-slate-500 uppercase tracking-wider leading-tight">
          {label}
        </span>
        <div className={`w-9 h-9 rounded-xl flex items-center justify-center shrink-0 ${styles.icon}`}>
          {icon}
        </div>
      </div>
      <div className={`text-2xl sm:text-3xl font-black tracking-tight tabular-nums mt-2 truncate ${styles.value}`}>
        {value}
      </div>
      {hint && (
        <div className="flex items-center gap-1.5 mt-1.5">
          <span className={`w-1.5 h-1.5 rounded-full shrink-0 ${styles.dot}`} />
          <p className="text-[11px] font-medium text-slate-500 truncate">{hint}</p>
        </div>
      )}
    </div>
  );
};

export const inputClass =
  'w-full px-3 py-2 bg-slate-50 border border-slate-200 rounded-xl text-sm text-slate-800 placeholder-slate-400 focus:outline-none focus:border-[#1A3A6B] disabled:opacity-70';
export const labelClass = 'block text-xs font-bold text-slate-700 mb-1';
export const primaryButton =
  'bg-[#1A3A6B] hover:bg-[#0F2A4F] text-white text-xs font-bold px-4 py-2 rounded-xl inline-flex items-center justify-center gap-1.5 shadow-xs transition-colors cursor-pointer disabled:opacity-50 disabled:cursor-not-allowed';
export const accentButton =
  'bg-[#FF6B00] hover:bg-[#E55F00] text-white text-xs font-bold px-4 py-2 rounded-xl inline-flex items-center justify-center gap-1.5 shadow-xs transition-colors cursor-pointer disabled:opacity-50 disabled:cursor-not-allowed';
export const ghostButton =
  'border border-slate-300 text-slate-700 hover:bg-slate-50 text-xs font-bold px-4 py-2 rounded-xl inline-flex items-center justify-center gap-1.5 transition-colors cursor-pointer disabled:opacity-50';
