import React from 'react';
import type { IOpenChallenge } from '../../../services/universityService';

interface UniversityEvidenceModalProps {
  challenge: IOpenChallenge | null;
  onClose: () => void;
}

export const UniversityEvidenceModal: React.FC<UniversityEvidenceModalProps> = ({
  challenge,
  onClose,
}) => {
  if (!challenge) return null;

  return (
    <div className="fixed inset-0 z-50 bg-slate-900/60 backdrop-blur-xs flex items-center justify-center p-4">
      <div className="bg-white rounded-2xl max-w-xl w-full p-6 shadow-2xl border border-slate-200 space-y-4 max-h-[85vh] overflow-y-auto">
        <div className="flex items-center justify-between border-b pb-3">
          <span className="text-xs font-mono font-bold text-[#1A3A6B] bg-blue-50 px-2 py-0.5 rounded">
            {challenge.referenceId}
          </span>
          <button
            onClick={onClose}
            className="text-slate-400 hover:text-slate-700 cursor-pointer text-sm font-bold"
          >
            ✕ Close
          </button>
        </div>

        <h3 className="font-bold text-base text-slate-900">{challenge.title}</h3>
        <p className="text-xs text-slate-600 leading-relaxed">{challenge.description}</p>

        {challenge.images && challenge.images.length > 0 && (
          <div className="space-y-1.5">
            <span className="text-xs font-bold text-slate-700">Citizen Evidence Photos:</span>
            <div className="grid grid-cols-2 gap-2">
              {challenge.images.map((img, i) => (
                <img
                  key={i}
                  src={img}
                  alt="Evidence"
                  className="w-full h-36 object-cover rounded-xl border border-slate-200"
                />
              ))}
            </div>
          </div>
        )}
      </div>
    </div>
  );
};

