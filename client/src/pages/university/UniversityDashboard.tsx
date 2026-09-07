import React from 'react';
import { Link, useNavigate } from 'react-router-dom';
import { LogOut, Bell, Send, GraduationCap } from 'lucide-react';
import { useAuth } from '../../context/AuthContext';

const UniversityDashboard: React.FC = () => {
  const navigate = useNavigate();
  const { user, logout } = useAuth();

  const handleLogout = () => {
    logout();
    navigate('/signup');
  };

  return (
    <div className="min-h-screen bg-[#F5F7FA] flex flex-col">
      <div className="bg-[#1A3A6B] text-white text-xs px-4 md:px-8 py-2 flex items-center justify-between">
        <div className="flex items-center gap-2">
          <span className="font-semibold tracking-wide">JHARKHAND R&D & ACADEMIA NETWORK</span>
          <span className="opacity-40">|</span>
          <span className="text-white/80">University & Research Institution Portal</span>
        </div>
        <div className="flex items-center gap-4 text-xs">
          <span className="hidden sm:inline text-white/70">Dept. of Higher & Technical Education</span>
          <button
            onClick={handleLogout}
            className="flex items-center gap-1 text-white/90 hover:text-white hover:underline cursor-pointer"
          >
            <LogOut size={13} />
            <span>Logout</span>
          </button>
        </div>
      </div>

      <header className="bg-white border-b border-gray-200 sticky top-0 z-30 shadow-xs">
        <div className="max-w-7xl mx-auto px-4 md:px-8 h-16 flex items-center justify-between">
          <div className="flex items-center gap-3">
            <Link to="/" className="flex items-center gap-1.5 select-none">
              <img
                src="https://res.cloudinary.com/dzz1wmydl/image/upload/v1788554334/synexsphere_nzhky9.png"
                alt="SYNEXSPHERE"
                className="h-8 w-auto object-contain"
              />
              <div className="flex flex-col">
                <span className="font-extrabold tracking-tight leading-none text-base">
                  <span className="text-[#1A3A6B]">SYNEX</span>
                  <span className="text-[#FF6B00]">SPHERE</span>
                </span>
                <span className="text-[7px] text-[#1A3A6B] font-semibold tracking-wider uppercase">
                  University Portal
                </span>
              </div>
            </Link>
          </div>

          <div className="flex items-center gap-3">
            <button className="relative p-2 text-gray-500 hover:text-[#1A3A6B] hover:bg-gray-100 rounded-lg transition-colors cursor-pointer">
              <Bell size={18} />
              <span className="absolute top-1.5 right-1.5 w-2 h-2 bg-[#FF6B00] rounded-full ring-2 ring-white" />
            </button>
            <button
              onClick={() => alert('Submit Research Proposal')}
              className="bg-[#1A3A6B] hover:bg-[#0F2A4F] text-white text-xs md:text-sm font-semibold px-4 py-2 rounded-lg flex items-center gap-1.5 shadow-sm transition-colors cursor-pointer"
            >
              <Send size={15} />
              <span>Submit Research Proposal</span>
            </button>
          </div>
        </div>
      </header>

      <main className="flex-1 flex items-center justify-center p-6">
        <div className="bg-white border border-gray-200/80 rounded-2xl shadow-sm p-10 md:p-14 text-center max-w-lg w-full">
          <div className="w-16 h-16 rounded-full bg-[#1A3A6B]/10 text-[#1A3A6B] flex items-center justify-center mx-auto mb-4">
            <GraduationCap size={32} />
          </div>
          <span className="text-xs font-bold text-[#FF6B00] uppercase tracking-widest bg-[#FF6B00]/10 px-3 py-1 rounded-full">
            Role Workspace
          </span>
          <h1 className="text-3xl md:text-4xl font-extrabold text-[#1A3A6B] mt-4 tracking-tight">
            University Workspace
          </h1>
          <p className="text-sm text-gray-600 mt-2 font-medium">
            Welcome, <span className="text-[#1A3A6B] font-semibold">{user?.name || user?.email || 'Academic Partner'}</span>
          </p>
          <p className="text-xs text-gray-400 mt-1">
            {user?.email}
          </p>
        </div>
      </main>
    </div>
  );
};

export default UniversityDashboard;
