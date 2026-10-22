import React from 'react';
import { GraduationCap, RefreshCw, Check } from 'lucide-react';

interface UniversityProfileModalProps {
  isOpen: boolean;
  onClose: () => void;
  form: {
    institutionName: string;
    department: string;
    aisheCode: string;
    phone: string;
    designation: string;
  };
  setForm: React.Dispatch<React.SetStateAction<{
    institutionName: string;
    department: string;
    aisheCode: string;
    phone: string;
    designation: string;
  }>>;
  onSave: (e: React.FormEvent) => Promise<void>;
  saving: boolean;
  canDismiss?: boolean;
}

export const UniversityProfileModal: React.FC<UniversityProfileModalProps> = ({
  isOpen,
  onClose,
  form,
  setForm,
  onSave,
  saving,
  canDismiss = false,
}) => {
  if (!isOpen) return null;

  return (
    <div className="fixed inset-0 z-50 bg-slate-900/60 backdrop-blur-xs flex items-center justify-center p-4">
      <div className="bg-white rounded-2xl max-w-lg w-full shadow-2xl border border-slate-200 overflow-hidden animate-in fade-in zoom-in duration-200">
        <div className="bg-[#1A3A6B] text-white p-5 flex items-center justify-between">
          <div className="flex items-center gap-2.5">
            <div className="w-9 h-9 rounded-xl bg-white/10 flex items-center justify-center text-[#FF6B00]">
              <GraduationCap size={20} />
            </div>
            <div>
              <h3 className="font-bold text-sm sm:text-base">Register Institutional Profile</h3>
              <p className="text-[11px] text-white/70">Enter your College / University details for official records</p>
            </div>
          </div>
          {canDismiss && (
            <button
              onClick={onClose}
              className="text-white/70 hover:text-white text-xs font-bold cursor-pointer"
            >
              ✕
            </button>
          )}
        </div>

        <form onSubmit={onSave} className="p-6 space-y-4 text-xs sm:text-sm">
          <div>
            <label className="block text-xs font-bold text-slate-700 mb-1">
              College / University Name <span className="text-red-500">*</span>
            </label>
            <input
              type="text"
              required
              value={form.institutionName}
              onChange={(e) => setForm({ ...form, institutionName: e.target.value })}
              placeholder="e.g. BIT Mesra, NIT Jamshedpur, IIT (ISM) Dhanbad"
              className="w-full px-3.5 py-2.5 bg-white border border-slate-300 rounded-xl text-slate-900 focus:outline-none focus:border-[#1A3A6B]"
            />
            <p className="text-[11px] text-slate-400 mt-1">
              This institution name will appear on all submitted research bids and grant allocations.
            </p>
          </div>

          <div>
            <label className="block text-xs font-bold text-slate-700 mb-1">
              Nodal Department / Research Center
            </label>
            <input
              type="text"
              value={form.department}
              onChange={(e) => setForm({ ...form, department: e.target.value })}
              placeholder="e.g. Center for Innovation / Dept. of CSE"
              className="w-full px-3.5 py-2.5 bg-white border border-slate-300 rounded-xl text-slate-900 focus:outline-none focus:border-[#1A3A6B]"
            />
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
            <div>
              <label className="block text-xs font-bold text-slate-700 mb-1">
                AISHE Code (Optional)
              </label>
              <input
                type="text"
                value={form.aisheCode}
                onChange={(e) => setForm({ ...form, aisheCode: e.target.value })}
                placeholder="U-0205"
                className="w-full px-3.5 py-2.5 bg-white border border-slate-300 rounded-xl text-slate-900 focus:outline-none focus:border-[#1A3A6B]"
              />
            </div>

            <div>
              <label className="block text-xs font-bold text-slate-700 mb-1">
                Contact Phone
              </label>
              <input
                type="text"
                value={form.phone}
                onChange={(e) => setForm({ ...form, phone: e.target.value })}
                placeholder="+91 9876543210"
                className="w-full px-3.5 py-2.5 bg-white border border-slate-300 rounded-xl text-slate-900 focus:outline-none focus:border-[#1A3A6B]"
              />
            </div>
          </div>

          <div className="pt-3">
            <button
              type="submit"
              disabled={saving || !form.institutionName.trim()}
              className="w-full py-2.5 bg-[#1A3A6B] hover:bg-[#0F2A4F] text-white font-bold rounded-xl text-xs sm:text-sm shadow-md transition-all flex items-center justify-center gap-2 cursor-pointer disabled:opacity-50"
            >
              {saving ? (
                <>
                  <RefreshCw size={15} className="animate-spin" />
                  <span>Saving Profile...</span>
                </>
              ) : (
                <>
                  <Check size={16} />
                  <span>Save & Access University Portal</span>
                </>
              )}
            </button>
          </div>
        </form>
      </div>
    </div>
  );
};

