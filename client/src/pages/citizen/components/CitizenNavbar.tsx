import React from 'react';
import { Link } from 'react-router-dom';
import { Shield, PlusCircle, LogOut } from 'lucide-react';

interface CitizenNavbarProps {
  userDisplayName: string;
  userInitials: string;
  onLogout: () => void;
  onReportClick: () => void;
}

export const CitizenNavbar: React.FC<CitizenNavbarProps> = ({
  userDisplayName,
  userInitials,
  onLogout,
  onReportClick,
}) => {
  return (
    <>
      {/* ── Top Government Header Strip ─────────────────────── */}
      <div className="bg-[#1A3A6B] text-white text-[11px] px-4 md:px-8 py-1.5 flex items-center justify-between border-b border-[#0F2A4F]">
        <div className="flex items-center gap-2">
          <Shield className="w-3.5 h-3.5 text-[#FF6B00]" />
          <span className="font-bold tracking-wide">GOVERNMENT OF JHARKHAND</span>
          <span className="opacity-40 hidden sm:inline">|</span>
          <span className="text-white/80 hidden sm:inline">
            SYNEXSPHERE — Societal Problem-to-Solution Platform
          </span>
        </div>
        <div className="flex items-center gap-4">
          <span className="hidden md:inline text-white/70">
            Citizen Helpline: 1800-345-6570
          </span>
        </div>
      </div>

      {/* ── Modern SynexSphere Navbar with User Profile ──────── */}
      <header className="bg-white border-b border-gray-200 sticky top-0 z-30 shadow-xs">
        <div className="max-w-7xl mx-auto px-4 md:px-8 h-16 flex items-center justify-between">
          {/* Brand Logo */}
          <div className="flex items-center gap-3">
            <Link to="/" className="flex items-center gap-2.5 select-none group">
              <img
                src="https://res.cloudinary.com/dzz1wmydl/image/upload/v1788554334/synexsphere_nzhky9.png"
                alt="SYNEXSPHERE"
                className="h-9 w-auto object-contain transition-transform group-hover:scale-105"
              />
              <div className="flex flex-col">
                <span className="font-black tracking-tight leading-none text-lg">
                  <span className="text-[#1A3A6B]">SYNEX</span>
                  <span className="text-[#FF6B00]">SPHERE</span>
                </span>
                <span className="text-[9px] text-[#1A3A6B] font-bold tracking-wider uppercase">
                  Citizen Portal
                </span>
              </div>
            </Link>
          </div>

          {/* Right Profile & Action */}
          <div className="flex items-center gap-3 sm:gap-4">
            <button
              onClick={onReportClick}
              className="bg-[#FF6B00] hover:bg-[#E55F00] text-white text-xs sm:text-sm font-bold px-4 py-2 rounded-lg flex items-center gap-1.5 shadow-sm hover:shadow-md transition-all cursor-pointer"
            >
              <PlusCircle className="w-4 h-4" />
              <span>Report a Problem</span>
            </button>

            {/* User Profile Chip */}
            <div className="flex items-center gap-2.5 pl-3 border-l border-gray-200">
              <div className="w-8 h-8 rounded-full bg-gradient-to-tr from-[#1A3A6B] to-[#1E4378] text-white font-bold text-xs flex items-center justify-center shadow-xs">
                {userInitials}
              </div>
              <div className="hidden md:flex flex-col text-left">
                <span className="text-xs font-bold text-gray-900 leading-tight truncate max-w-[130px]">
                  {userDisplayName}
                </span>
                <span className="text-[10px] font-semibold text-[#FF6B00] uppercase tracking-wide">
                  Citizen Member
                </span>
              </div>
              <button
                onClick={onLogout}
                title="Logout"
                className="p-1.5 text-gray-400 hover:text-red-600 rounded-lg hover:bg-gray-100 transition-colors cursor-pointer ml-1"
              >
                <LogOut className="w-4 h-4" />
              </button>
            </div>
          </div>
        </div>
      </header>
    </>
  );
};
