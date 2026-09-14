import React from 'react';
import { FolderOpen, PlusCircle, RefreshCw } from 'lucide-react';

interface CitizenTabControlsProps {
  activeTab: 'history' | 'create';
  setActiveTab: (tab: 'history' | 'create') => void;
  onRefresh: () => void;
  refreshing: boolean;
}

export const CitizenTabControls: React.FC<CitizenTabControlsProps> = ({
  activeTab,
  setActiveTab,
  onRefresh,
  refreshing,
}) => {
  return (
    <div className="relative flex items-center justify-center">
      <div className="bg-white p-1.5 rounded-xl border border-gray-200 shadow-2xs inline-flex gap-1">
        <button
          onClick={() => setActiveTab('history')}
          className={`py-2 px-6 rounded-lg text-xs sm:text-sm font-bold transition-all cursor-pointer flex items-center gap-2 ${
            activeTab === 'history'
              ? 'bg-[#1A3A6B] text-white shadow-xs'
              : 'text-gray-600 hover:text-gray-900 hover:bg-gray-50'
          }`}
        >
          <FolderOpen className="w-4 h-4" />
          <span>Track My Submissions</span>
        </button>

        <button
          onClick={() => setActiveTab('create')}
          className={`py-2 px-6 rounded-lg text-xs sm:text-sm font-bold transition-all cursor-pointer flex items-center gap-2 ${
            activeTab === 'create'
              ? 'bg-[#FF6B00] text-white shadow-xs'
              : 'text-gray-600 hover:text-gray-900 hover:bg-gray-50'
          }`}
        >
          <PlusCircle className="w-4 h-4" />
          <span>Submit a Problem</span>
        </button>
      </div>

      <button
        onClick={onRefresh}
        disabled={refreshing}
        title="Refresh Ledger"
        className="hidden sm:flex absolute right-0 items-center gap-1.5 px-3 py-2 bg-white border border-gray-200 rounded-lg text-xs text-gray-600 hover:bg-gray-50 font-semibold cursor-pointer shadow-2xs"
      >
        <RefreshCw className={`w-3.5 h-3.5 ${refreshing ? 'animate-spin' : ''}`} />
        <span>Sync Live</span>
      </button>
    </div>
  );
};
