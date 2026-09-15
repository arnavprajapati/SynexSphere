import React from 'react';
import {
  MapPin,
  Info,
  FileText,
  ImageIcon,
  Building2,
  Clock,
  User as UserIcon,
} from 'lucide-react';
import { type IChallenge } from '../../../services/challengeService';

interface CitizenChallengeCardProps {
  challenge: IChallenge;
  userDisplayName: string;
  onOpenDetail: (challenge: IChallenge) => void;
  onPreviewImage: (imageUrl: string) => void;
}

export const CitizenChallengeCard: React.FC<CitizenChallengeCardProps> = ({
  challenge: ch,
  userDisplayName,
  onOpenDetail,
  onPreviewImage,
}) => {
  const isResolved = ch.status === 'resolved';
  const formattedDate = new Date(ch.createdAt).toLocaleDateString('en-IN', {
    day: 'numeric',
    month: 'short',
    year: 'numeric',
  });

  const calculateDaysAgo = (createdAt: string) => {
    const diffTime = Math.abs(Date.now() - new Date(createdAt).getTime());
    const diffDays = Math.floor(diffTime / (1000 * 60 * 60 * 24));
    return diffDays === 0 ? 'Today' : `${diffDays} Day${diffDays > 1 ? 's ago' : ' ago'}`;
  };

  const daysAgo = calculateDaysAgo(ch.createdAt);

  return (
    <div className="bg-white rounded-2xl border border-gray-200/90 shadow-xs hover:shadow-md transition-all p-6 sm:p-7 relative overflow-hidden">
      {/* Top Meta Ribbon */}
      <div className="flex items-center justify-between gap-3 pb-3 mb-4 border-b border-gray-100">
        <div className="flex items-center gap-2 flex-wrap text-xs">
          {/* Reference ID Pill */}
          <span className="font-mono font-black bg-[#1A3A6B] text-white px-2.5 py-1 rounded-md text-[11px] tracking-wider">
            {ch.referenceId}
          </span>

          {/* Category Tag */}
          <span className="font-semibold bg-slate-100 text-slate-700 px-2.5 py-1 rounded-md text-[11px]">
            {ch.category}
          </span>

          {/* Location Chip */}
          <span className="flex items-center gap-1 text-slate-500 text-[11px] bg-slate-50 px-2.5 py-1 rounded-md font-medium">
            <MapPin className="w-3 h-3 text-[#FF6B00]" />
            <span>
              {ch.district}
              {ch.block ? `, ${ch.block}` : ''}
            </span>
          </span>

          {/* Status Pill */}
          <span
            className={`px-3 py-1 rounded text-xs font-bold border-l-4 ${
              isResolved
                ? 'bg-[#E8F8F5] text-[#196F3D] border-[#196F3D]'
                : 'bg-[#FEF9E7] text-[#9A7D0A] border-[#F4D03F]'
            }`}
          >
            {isResolved ? 'Close' : 'Open'}
          </span>
        </div>

        {/* Top Right 'i' Info Button */}
        <button
          onClick={() => onOpenDetail(ch)}
          title="Information & Audit"
          className="w-7 h-7 rounded-full bg-[#FF6B00] text-white flex items-center justify-center font-bold text-xs hover:bg-[#E55F00] transition-transform hover:scale-110 cursor-pointer shadow-xs shrink-0"
        >
          <Info className="w-4 h-4" />
        </button>
      </div>

      {/* Main Problem Title */}
      <h3 className="text-lg font-bold text-gray-900 mb-4 leading-snug">
        {ch.title}
      </h3>

      {/* Citizen Problem Statement Section */}
      <div className="bg-slate-50/90 border border-slate-200/80 rounded-xl p-4 mb-3.5">
        <div className="flex items-center gap-1.5 text-xs font-bold text-[#1A3A6B] uppercase tracking-wide mb-1.5">
          <FileText className="w-3.5 h-3.5 text-[#1A3A6B]" />
          <span>Citizen Problem Statement:</span>
        </div>
        <p className="text-xs sm:text-sm text-slate-800 leading-relaxed font-normal whitespace-pre-wrap">
          {ch.description}
        </p>

        {/* Attached Cloudinary Images (Max 3) */}
        {ch.images && ch.images.length > 0 && (
          <div className="mt-3 pt-3 border-t border-slate-200/60">
            <div className="text-[11px] font-bold text-slate-500 mb-2 flex items-center gap-1">
              <ImageIcon className="w-3.5 h-3.5 text-[#FF6B00]" />
              <span>Attached Evidence Photos ({ch.images.length}):</span>
            </div>
            <div className="flex items-center gap-2.5 flex-wrap">
              {ch.images.map((imgUrl, imgIdx) => (
                <button
                  key={imgIdx}
                  type="button"
                  onClick={() => onPreviewImage(imgUrl)}
                  className="w-20 h-16 rounded-lg overflow-hidden border border-slate-200 hover:border-[#FF6B00] hover:scale-105 transition-all cursor-pointer shadow-2xs bg-white group relative"
                >
                  <img
                    src={imgUrl}
                    alt={`Evidence ${imgIdx + 1}`}
                    className="w-full h-full object-cover"
                  />
                </button>
              ))}
            </div>
          </div>
        )}
      </div>

      {/* Official Action & Resolution Remarks */}
      <div
        className={`rounded-xl p-4 mb-4 border ${
          isResolved
            ? 'bg-emerald-50/70 border-emerald-200 text-emerald-950'
            : 'bg-amber-50/70 border-amber-200/80 text-amber-950'
        }`}
      >
        <div className="flex items-center gap-1.5 text-xs font-bold uppercase tracking-wide mb-1.5">
          <Building2 className="w-3.5 h-3.5 text-[#FF6B00]" />
          <span>Official State & University Action Remarks:</span>
        </div>
        <p className="text-xs sm:text-sm leading-relaxed font-normal">
          {isResolved
            ? `Dear Citizen, the challenge has been validated and prototype solution deployed in ${ch.district}. Verification confirmed on the State Ledger.`
            : `Dear Citizen, the issue has been recorded under reference ${ch.referenceId} and submitted for district verification and academic matching with state university research labs.`}
        </p>
      </div>

      {/* Card Footer Bar */}
      <div className="flex flex-wrap items-center justify-between text-xs text-slate-500 pt-3 border-t border-gray-100 gap-2 font-medium">
        <div className="flex items-center gap-3">
          <span className="flex items-center gap-1">
            <Clock className="w-3.5 h-3.5 text-slate-400" />
            <span>Dated: {formattedDate} ({daysAgo})</span>
          </span>
        </div>
        <div className="flex items-center gap-1.5">
          <UserIcon className="w-3.5 h-3.5 text-slate-400" />
          <span>
            Logged By: <strong className="text-slate-700">{userDisplayName}</strong>
          </span>
        </div>
      </div>
    </div>
  );
};
