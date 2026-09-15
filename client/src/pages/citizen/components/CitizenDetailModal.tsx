import React from 'react';
import { X } from 'lucide-react';
import { type IChallenge } from '../../../services/challengeService';

interface CitizenDetailModalProps {
  challenge: IChallenge | null;
  onClose: () => void;
}

export const CitizenDetailModal: React.FC<CitizenDetailModalProps> = ({
  challenge,
  onClose,
}) => {
  if (!challenge) return null;

  return (
    <div className="fixed inset-0 z-50 overflow-y-auto bg-black/60 backdrop-blur-xs flex items-center justify-center p-4 animate-in fade-in duration-150">
      <div className="bg-white rounded-2xl shadow-2xl max-w-lg w-full overflow-hidden border border-gray-100">
        {/* Header */}
        <div className="bg-[#1A3A6B] text-white px-5 py-3.5 flex items-center justify-between">
          <div className="flex items-center gap-2">
            <span className="font-mono bg-[#FF6B00] text-white text-xs font-black px-2 py-0.5 rounded">
              {challenge.referenceId}
            </span>
            <span className="text-xs font-bold">Challenge Audit Record</span>
          </div>
          <button
            onClick={onClose}
            className="text-white/80 hover:text-white p-1 rounded-lg cursor-pointer"
          >
            <X className="w-4 h-4" />
          </button>
        </div>

        <div className="p-6 space-y-4 text-xs">
          <div>
            <span className="text-gray-400 font-semibold uppercase text-[10px]">Subject</span>
            <h4 className="text-sm font-bold text-gray-900 mt-0.5">
              {challenge.title}
            </h4>
          </div>

          <div className="grid grid-cols-2 gap-3 bg-gray-50 p-3 rounded-xl border border-gray-200">
            <div>
              <span className="text-gray-500 text-[10px] font-semibold">Domain Category</span>
              <p className="font-bold text-gray-900">{challenge.category}</p>
            </div>
            <div>
              <span className="text-gray-500 text-[10px] font-semibold">Urgency</span>
              <p className="font-bold text-[#FF6B00] uppercase">{challenge.urgency}</p>
            </div>
            <div>
              <span className="text-gray-500 text-[10px] font-semibold">District Location</span>
              <p className="font-bold text-gray-900">{challenge.district}</p>
            </div>
            <div>
              <span className="text-gray-500 text-[10px] font-semibold">Status</span>
              <p className="font-bold text-emerald-700 uppercase">{challenge.status}</p>
            </div>
          </div>

          <div>
            <span className="text-gray-400 font-semibold uppercase text-[10px]">Problem Statement</span>
            <div className="bg-gray-50 p-3 rounded-xl border border-gray-200 mt-1 text-gray-800 leading-relaxed whitespace-pre-wrap">
              {challenge.description}
            </div>
          </div>

          {challenge.images && challenge.images.length > 0 && (
            <div>
              <span className="text-gray-400 font-semibold uppercase text-[10px]">
                Attached Evidence Photos ({challenge.images.length})
              </span>
              <div className="grid grid-cols-3 gap-2 mt-1.5">
                {challenge.images.map((img, idx) => (
                  <a
                    key={idx}
                    href={img}
                    target="_blank"
                    rel="noreferrer"
                    className="block rounded-lg overflow-hidden border border-gray-200 aspect-video hover:opacity-90"
                  >
                    <img src={img} alt="Evidence" className="w-full h-full object-cover" />
                  </a>
                ))}
              </div>
            </div>
          )}

          <div className="text-[11px] text-gray-500 pt-2 border-t border-gray-100 flex justify-between">
            <span>Submitted: {new Date(challenge.createdAt).toLocaleString('en-IN')}</span>
          </div>
        </div>

        <div className="bg-gray-50 px-5 py-2.5 border-t border-gray-100 flex justify-end">
          <button
            onClick={onClose}
            className="bg-[#1A3A6B] text-white text-xs font-bold px-4 py-1.5 rounded-lg cursor-pointer hover:bg-[#0F2A4F] transition-colors"
          >
            Close Record
          </button>
        </div>
      </div>
    </div>
  );
};
