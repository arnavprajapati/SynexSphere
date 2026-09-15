import React from 'react';
import {
  ArrowLeft,
  FileText,
  ImageIcon,
  MapPin,
} from 'lucide-react';
import { type IChallenge } from '../../../services/challengeService';

interface CitizenAuditViewProps {
  challenge: IChallenge;
  userDisplayName: string;
  onBack: () => void;
  onPreviewImage: (imageUrl: string) => void;
}

export const CitizenAuditView: React.FC<CitizenAuditViewProps> = ({
  challenge: ch,
  userDisplayName,
  onBack,
  onPreviewImage,
}) => {
  const isResolved = ch.status === 'resolved';
  const isAssigned = ch.status === 'assigned' || ch.status === 'in-progress' || isResolved;
  const isValidated = ch.status !== 'pending' || isAssigned;

  const formattedDate = new Date(ch.createdAt).toLocaleDateString('en-IN', {
    day: 'numeric',
    month: 'short',
    year: 'numeric',
    hour: '2-digit',
    minute: '2-digit',
  });

  return (
    <div className="space-y-6 animate-in fade-in duration-200">
      {/* ── Top Navigation & Meta Header ────────────────────── */}
      <div className="flex items-center justify-between gap-4 flex-wrap pb-2 border-b border-gray-200">
        <button
          onClick={onBack}
          className="inline-flex items-center gap-2 text-xs sm:text-sm font-bold text-[#1A3A6B] hover:text-[#0F2A4F] bg-white px-3.5 py-2 rounded-xl border border-gray-200 hover:bg-gray-50 shadow-2xs transition-all cursor-pointer"
        >
          <ArrowLeft className="w-4 h-4 text-[#FF6B00]" />
          <span>Back to My Submissions</span>
        </button>

        <div className="flex items-center gap-2">
          <span className="text-xs text-slate-500 font-medium">Reference Ledger ID:</span>
          <span className="font-mono text-xs font-black bg-[#1A3A6B] text-white px-2.5 py-1 rounded-md tracking-wider">
            {ch.referenceId}
          </span>
        </div>
      </div>

      {/* ── Problem Overview Banner Card ────────────────────── */}
      <div className="bg-white rounded-2xl border border-gray-200 shadow-xs p-6 sm:p-8">
        <div className="flex items-center justify-between gap-4 flex-wrap pb-4 mb-4 border-b border-gray-100">
          <div className="space-y-1">
            <div className="flex items-center gap-2 flex-wrap">
              <span className="bg-[#FF6B00] text-white text-[10px] font-extrabold uppercase px-2 py-0.5 rounded">
                {ch.category}
              </span>
              <span className="flex items-center gap-1 text-slate-500 text-xs font-medium bg-slate-50 px-2.5 py-0.5 rounded-md">
                <MapPin className="w-3.5 h-3.5 text-[#FF6B00]" />
                <span>
                  {ch.district}
                  {ch.block ? `, ${ch.block}` : ''}
                  {ch.village ? `, ${ch.village}` : ''}
                </span>
              </span>
              <span
                className={`px-2.5 py-0.5 rounded text-xs font-bold ${
                  isResolved
                    ? 'bg-emerald-100 text-emerald-800'
                    : 'bg-amber-100 text-amber-800'
                }`}
              >
                Status: {isResolved ? 'Resolved' : 'Active in Pipeline'}
              </span>
            </div>
            <h1 className="text-xl sm:text-2xl font-black text-slate-900 tracking-tight mt-2">
              {ch.title}
            </h1>
          </div>

          <div className="text-right text-xs text-slate-500">
            <div className="font-semibold text-slate-700">Logged By: {userDisplayName}</div>
            <div className="text-[11px] text-slate-400 mt-0.5">Filed On: {formattedDate}</div>
          </div>
        </div>

        {/* Problem Statement Box */}
        <div className="bg-slate-50 border border-slate-200 rounded-xl p-4 sm:p-5">
          <div className="flex items-center gap-2 text-xs font-bold text-[#1A3A6B] uppercase tracking-wide mb-2">
            <FileText className="w-4 h-4 text-[#1A3A6B]" />
            <span>Citizen Problem Statement:</span>
          </div>
          <p className="text-xs sm:text-sm text-slate-800 leading-relaxed whitespace-pre-wrap">
            {ch.description}
          </p>

          {/* Attached Evidence Thumbnails */}
          {ch.images && ch.images.length > 0 && (
            <div className="mt-4 pt-3 border-t border-slate-200">
              <div className="text-xs font-bold text-slate-600 mb-2 flex items-center gap-1.5">
                <ImageIcon className="w-3.5 h-3.5 text-[#FF6B00]" />
                <span>Attached Field Evidence Photos ({ch.images.length}):</span>
              </div>
              <div className="flex items-center gap-3 flex-wrap">
                {ch.images.map((imgUrl, idx) => (
                  <button
                    key={idx}
                    type="button"
                    onClick={() => onPreviewImage(imgUrl)}
                    className="w-24 h-20 rounded-xl overflow-hidden border-2 border-slate-200 hover:border-[#FF6B00] hover:scale-105 transition-all cursor-pointer shadow-2xs bg-white"
                  >
                    <img src={imgUrl} alt="Evidence" className="w-full h-full object-cover" />
                  </button>
                ))}
              </div>
            </div>
          )}
        </div>
      </div>

      {/* ── Problem-to-Solution Connected Stepper Card ──────── */}
      <div className="bg-white rounded-2xl border border-gray-200 shadow-xs p-6 sm:p-8">
        <div className="pb-5 mb-6 border-b border-gray-100">
          <h2 className="text-lg sm:text-xl font-bold text-slate-900">
            Lifecycle Progress & Next Steps
          </h2>
          <p className="text-xs sm:text-sm text-slate-500 mt-0.5">
            Real-time tracking of each milestone from submission to field deployment.
          </p>
        </div>

        {/* ── Clean Vertical Timeline ─────────────────────────── */}
        <div className="space-y-6 max-w-3xl">
          
          {/* STEP 1: GOVT VALIDATION */}
          <div className="flex items-start gap-4 sm:gap-6">
            <div className="flex flex-col items-center flex-shrink-0">
              <div
                className={`w-9 h-9 rounded-full flex items-center justify-center font-bold text-xs shadow-2xs ${
                  isValidated
                    ? 'bg-emerald-600 text-white'
                    : 'bg-[#FF6B00] text-white ring-4 ring-[#FF6B00]/20'
                }`}
              >
                01
              </div>
              <div className="w-[2px] h-16 sm:h-14 bg-slate-200 my-2" />
            </div>

            <div className="w-16 h-16 sm:w-20 sm:h-20 flex-shrink-0 bg-slate-50 rounded-xl border border-slate-200 p-2 flex items-center justify-center">
              <img
                src="https://res.cloudinary.com/dzz1wmydl/image/upload/v1788620997/1_lc752w.png"
                alt="Govt Validation"
                className="w-full h-full object-contain"
              />
            </div>

            <div className="flex-1 min-w-0 pt-0.5">
              <div className="flex items-center gap-2.5 flex-wrap mb-1">
                <h3 className="text-sm sm:text-base font-bold text-slate-900">
                  1. Government Validation
                </h3>
                <span
                  className={`text-[10px] font-bold px-2 py-0.5 rounded ${
                    isValidated
                      ? 'bg-emerald-100 text-emerald-800'
                      : 'bg-amber-100 text-amber-900'
                  }`}
                >
                  {isValidated ? 'Validated & Open for Bidding' : 'Pending Review'}
                </span>
              </div>
              <p className="text-xs sm:text-sm text-slate-600 leading-relaxed">
                {isValidated
                  ? `Verified by ${ch.district} department and listed on the innovation grid for universities to bid.`
                  : `Logged under reference ${ch.referenceId}. District department will verify and open it for bidding.`}
              </p>
            </div>
          </div>

          {/* STEP 2: UNIVERSITY BIDDING & R&D */}
          <div className="flex items-start gap-4 sm:gap-6">
            <div className="flex flex-col items-center flex-shrink-0">
              <div
                className={`w-9 h-9 rounded-full flex items-center justify-center font-bold text-xs shadow-2xs ${
                  isAssigned
                    ? 'bg-emerald-600 text-white'
                    : isValidated
                    ? 'bg-[#1A3A6B] text-white ring-4 ring-[#1A3A6B]/20'
                    : 'bg-slate-100 text-slate-400 border border-slate-200'
                }`}
              >
                02
              </div>
              <div className="w-[2px] h-16 sm:h-14 bg-slate-200 my-2" />
            </div>

            <div className="w-16 h-16 sm:w-20 sm:h-20 flex-shrink-0 bg-slate-50 rounded-xl border border-slate-200 p-2 flex items-center justify-center opacity-90">
              <img
                src="https://res.cloudinary.com/dzz1wmydl/image/upload/v1788621005/3_bjorbh.png"
                alt="University Bidding"
                className="w-full h-full object-contain"
              />
            </div>

            <div className="flex-1 min-w-0 pt-0.5">
              <div className="flex items-center gap-2.5 flex-wrap mb-1">
                <h3 className="text-sm sm:text-base font-bold text-slate-900">
                  2. University Bidding & R&D
                </h3>
                <span
                  className={`text-[10px] font-bold px-2 py-0.5 rounded ${
                    isAssigned
                      ? 'bg-emerald-100 text-emerald-800'
                      : isValidated
                      ? 'bg-blue-100 text-[#1A3A6B]'
                      : 'bg-slate-100 text-slate-500'
                  }`}
                >
                  {isAssigned
                    ? 'Bid Accepted & Lab Assigned'
                    : isValidated
                    ? 'Open for University Bids'
                    : 'Awaiting Govt Validation'}
                </span>
              </div>
              <p className="text-xs sm:text-sm text-slate-600 leading-relaxed">
                {isAssigned
                  ? 'University research lab is actively developing the prototype solution.'
                  : isValidated
                  ? 'Universities (BIT Mesra, NIT Jamshedpur, etc.) can now submit technical proposals.'
                  : 'Universities can bid once the problem is verified by government.'}
              </p>
            </div>
          </div>

          {/* STEP 3: STARTUP & CSR MENTORSHIP */}
          <div className="flex items-start gap-4 sm:gap-6">
            <div className="flex flex-col items-center flex-shrink-0">
              <div
                className={`w-9 h-9 rounded-full flex items-center justify-center font-bold text-xs shadow-2xs ${
                  isResolved
                    ? 'bg-emerald-600 text-white'
                    : 'bg-slate-100 text-slate-400 border border-slate-200'
                }`}
              >
                03
              </div>
              <div className="w-[2px] h-16 sm:h-14 bg-slate-200 my-2" />
            </div>

            <div className="w-16 h-16 sm:w-20 sm:h-20 flex-shrink-0 bg-slate-50 rounded-xl border border-slate-200 p-2 flex items-center justify-center opacity-80">
              <img
                src="https://res.cloudinary.com/dzz1wmydl/image/upload/v1788621001/2_uvocpf.png"
                alt="Startup Mentorship"
                className="w-full h-full object-contain"
              />
            </div>

            <div className="flex-1 min-w-0 pt-0.5">
              <div className="flex items-center gap-2.5 flex-wrap mb-1">
                <h3 className="text-sm sm:text-base font-bold text-slate-900">
                  3. Startup & CSR Mentorship
                </h3>
                <span
                  className={`text-[10px] font-bold px-2 py-0.5 rounded ${
                    isResolved
                      ? 'bg-emerald-100 text-emerald-800'
                      : 'bg-slate-100 text-slate-500'
                  }`}
                >
                  {isResolved ? 'Completed' : 'Upcoming'}
                </span>
              </div>
              <p className="text-xs sm:text-sm text-slate-600 leading-relaxed">
                {isResolved
                  ? 'Industry partner provided CSR grants and prototype scaling support.'
                  : 'Industry partners provide CSR grants and mentorship during prototype development.'}
              </p>
            </div>
          </div>

          {/* STEP 4: GROUND DEPLOYMENT */}
          <div className="flex items-start gap-4 sm:gap-6">
            <div className="flex flex-col items-center flex-shrink-0">
              <div
                className={`w-9 h-9 rounded-full flex items-center justify-center font-bold text-xs shadow-2xs ${
                  isResolved
                    ? 'bg-emerald-600 text-white'
                    : 'bg-slate-100 text-slate-400 border border-slate-200'
                }`}
              >
                04
              </div>
            </div>

            <div className="w-16 h-16 sm:w-20 sm:h-20 flex-shrink-0 bg-slate-50 rounded-xl border border-slate-200 p-2 flex items-center justify-center opacity-80">
              <img
                src="https://res.cloudinary.com/dzz1wmydl/image/upload/v1788621006/4_mhmumg.png"
                alt="Field Deployment"
                className="w-full h-full object-contain"
              />
            </div>

            <div className="flex-1 min-w-0 pt-0.5">
              <div className="flex items-center gap-2.5 flex-wrap mb-1">
                <h3 className="text-sm sm:text-base font-bold text-slate-900">
                  4. Field Deployment
                </h3>
                <span
                  className={`text-[10px] font-bold px-2 py-0.5 rounded ${
                    isResolved
                      ? 'bg-emerald-100 text-emerald-800'
                      : 'bg-slate-100 text-slate-500'
                  }`}
                >
                  {isResolved ? 'Deployed & Verified' : 'Final Milestone'}
                </span>
              </div>
              <p className="text-xs sm:text-sm text-slate-600 leading-relaxed">
                {isResolved
                  ? `Solution deployed and verified on ground in ${ch.district}.`
                  : `Field photos & Panchayat verification will be displayed here upon completion.`}
              </p>
            </div>
          </div>

        </div>
      </div>
    </div>
  );
};

