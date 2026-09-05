import React, { useEffect } from 'react';
import { Link } from 'react-router-dom';
import Navbar from '../../components/layout/Navbar';
import Footer from '../../components/layout/Footer';

export const Universities: React.FC = () => {
  useEffect(() => {
    window.scrollTo(0, 0);
  }, []);

  return (
    <div className="min-h-screen bg-white flex flex-col font-sans">
      <Navbar />

      <div className="relative w-full max-w-[1400px] mx-auto overflow-hidden bg-white">
        
        <section className="relative w-full bg-[#0d6e64] text-white overflow-hidden py-10 md:py-14 px-4 sm:px-8 md:px-16">
          <div className="absolute inset-0 opacity-10 bg-[radial-gradient(#ffffff_1px,transparent_1px)] [background-size:16px_16px] pointer-events-none" />
          
          <div className="absolute left-0 bottom-0 top-0 w-36 sm:w-48 md:w-56 pointer-events-none opacity-40 md:opacity-90 flex items-end">
            <svg viewBox="0 0 200 240" className="w-full h-auto" fill="none">
              <circle cx="40" cy="180" r="60" fill="#2d6a4f" opacity="0.8" />
              <circle cx="80" cy="140" r="50" fill="#40916c" opacity="0.9" />
              <circle cx="30" cy="100" r="40" fill="#52b788" />
              <circle cx="110" cy="160" r="45" fill="#1b4332" />
              <rect x="72" y="160" width="16" height="80" fill="#7f4f24" rx="4" />
              <rect x="32" y="130" width="12" height="110" fill="#582f0e" rx="3" />
            </svg>
          </div>

          <div className="absolute right-0 bottom-0 top-0 w-36 sm:w-48 md:w-56 pointer-events-none opacity-40 md:opacity-90 flex items-end justify-end">
            <svg viewBox="0 0 200 240" className="w-full h-auto" fill="none">
              <path d="M110,240 L110,130 Q150,90 190,130 L190,240 Z" fill="#dd6b20" opacity="0.85" />
              <path d="M130,240 L130,160 Q150,140 170,160 L170,240 Z" fill="#7c2d12" />
              <path d="M70,240 L70,170 Q90,145 110,170 L110,240 Z" fill="#c05621" opacity="0.9" />
              <circle cx="180" cy="50" r="35" stroke="#fbd38d" strokeWidth="1.5" strokeDasharray="3 3" opacity="0.5" />
            </svg>
          </div>

          <div className="relative z-10 max-w-2xl mx-auto text-center flex flex-col items-center">
            <p className="text-white/90 text-sm md:text-base font-semibold tracking-wide mb-2">
              For Universities &amp; Higher Education Institutions
            </p>
            <h1 className="text-2xl sm:text-3xl md:text-4xl font-extrabold text-white tracking-tight leading-tight mb-3">
              Turn Academic Excellence Into Social Impact.
            </h1>
            <p className="text-white/80 text-xs sm:text-sm leading-relaxed max-w-xl mb-6">
              Partner with the Government of Jharkhand to solve real civic challenges through research, innovation, and student-led projects.
            </p>
            
            <div className="flex items-center justify-center gap-3.5 flex-wrap">
              <Link
                to="/signup"
                className="bg-white hover:bg-gray-100 text-[#0d6e64] font-bold text-xs sm:text-sm px-6 py-2.5 rounded-lg shadow-md transition-all cursor-pointer"
              >
                Register University
              </Link>
              <Link
                to="/#challenges"
                className="border-2 border-white/90 hover:bg-white/15 text-white font-bold text-xs sm:text-sm px-6 py-2 rounded-lg backdrop-blur-sm transition-all cursor-pointer"
              >
                View Open Challenges
              </Link>
            </div>
          </div>
        </section>

        <div className="relative w-full px-4 sm:px-8 md:px-14 py-10 bg-white">
          
          <div className="absolute left-2 top-8 bottom-8 w-16 md:w-20 pointer-events-none opacity-25 select-none hidden sm:flex flex-col justify-between items-center py-4">
            <svg viewBox="0 0 100 100" className="w-16 h-16" fill="none" stroke="#78350f" strokeWidth="3"><path d="M20,60 Q30,30 60,35 Q80,40 85,25 Q90,35 80,55 L70,80 L60,80 L65,65 L35,65 L30,80 L20,80 Z" fill="#92400e" opacity="0.3" /></svg>
            <svg viewBox="0 0 100 100" className="w-14 h-14" fill="none" stroke="#b45309" strokeWidth="2.5"><circle cx="50" cy="50" r="30" strokeDasharray="4 4" /><circle cx="50" cy="50" r="18" /><circle cx="50" cy="50" r="6" fill="#b45309" /></svg>
          </div>
          <div className="absolute right-2 top-8 bottom-8 w-16 md:w-20 pointer-events-none opacity-25 select-none hidden sm:flex flex-col justify-between items-center py-4">
            <svg viewBox="0 0 100 100" className="w-16 h-16" fill="none" stroke="#78350f" strokeWidth="2.5"><path d="M30,70 Q40,40 60,35 Q75,30 80,20 Q85,35 75,55 Z" fill="#92400e" opacity="0.3" /></svg>
            <svg viewBox="0 0 100 100" className="w-14 h-14" fill="none" stroke="#b45309" strokeWidth="2"><circle cx="50" cy="50" r="35" strokeDasharray="5 3" /><circle cx="50" cy="50" r="10" /></svg>
          </div>

          <section className="max-w-5xl mx-auto mb-14">
            <h2 className="text-xl md:text-2xl font-bold text-center text-[#111827] mb-8">
              What You Can Do
            </h2>

            <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
              
              <div className="flex flex-col items-center text-center group">
                <div className="w-full h-40 bg-[#f8fafc] rounded-xl flex items-center justify-center p-3 mb-3.5 border border-gray-100 shadow-sm transition-transform duration-200 group-hover:scale-102">
                  <svg viewBox="0 0 160 140" className="w-full h-full max-h-32" fill="none">
                    <circle cx="80" cy="70" r="22" fill="#0284c7" />
                    <circle cx="80" cy="70" r="14" fill="#ffffff" />
                    <path d="M75,66 L80,63 L85,66 L85,73 L80,77 L75,73 Z" fill="#0284c7" />
                    <circle cx="45" cy="40" r="14" fill="#38bdf8" />
                    <path d="M45,34 C42,38 40,40 40,43 A5,5 0 0,0 50,43 C50,40 48,38 45,34 Z" fill="#ffffff" />
                    <circle cx="115" cy="40" r="14" fill="#f59e0b" />
                    <circle cx="115" cy="40" r="4" fill="#ffffff" />
                    <circle cx="45" cy="100" r="14" fill="#10b981" />
                    <path d="M40,105 Q45,95 50,100 Q45,105 40,105 Z" fill="#ffffff" />
                    <circle cx="115" cy="100" r="14" fill="#8b5cf6" />
                    <rect x="112" y="94" width="6" height="12" fill="#ffffff" rx="1" />
                    <line x1="56" y1="48" x2="68" y2="58" stroke="#0284c7" strokeWidth="2" strokeDasharray="3 2" />
                    <line x1="104" y1="48" x2="92" y2="58" stroke="#f59e0b" strokeWidth="2" strokeDasharray="3 2" />
                    <line x1="56" y1="92" x2="68" y2="82" stroke="#10b981" strokeWidth="2" strokeDasharray="3 2" />
                    <line x1="104" y1="92" x2="92" y2="82" stroke="#8b5cf6" strokeWidth="2" strokeDasharray="3 2" />
                  </svg>
                </div>
                <h3 className="font-bold text-sm md:text-[15px] text-[#111827] mb-1.5">
                  Accept Challenges
                </h3>
                <p className="text-[12px] text-gray-500 leading-relaxed max-w-[210px]">
                  Browse and accept AI-matched challenges relevant to your research domains.
                </p>
              </div>

              <div className="flex flex-col items-center text-center group">
                <div className="w-full h-40 bg-[#f8fafc] rounded-xl flex items-center justify-center p-3 mb-3.5 border border-gray-100 shadow-sm transition-transform duration-200 group-hover:scale-102">
                  <svg viewBox="0 0 160 140" className="w-full h-full max-h-32" fill="none">
                    <rect x="42" y="76" width="76" height="34" rx="4" fill="#0284c7" />
                    <line x1="52" y1="84" x2="108" y2="84" stroke="#ffffff" strokeWidth="1.5" strokeDasharray="4 2" />
                    <line x1="52" y1="94" x2="96" y2="94" stroke="#ffffff" strokeWidth="1.5" strokeDasharray="4 2" />
                    <circle cx="50" cy="46" r="10" fill="#fcd34d" />
                    <path d="M42,42 Q50,34 58,40" stroke="#1e293b" strokeWidth="3" fill="#1e293b" />
                    <path d="M42,60 Q50,56 58,60 L56,76 L44,76 Z" fill="#ffffff" stroke="#94a3b8" strokeWidth="1" />
                    <circle cx="80" cy="42" r="10" fill="#fcd34d" />
                    <path d="M72,38 Q80,30 88,36" stroke="#1e293b" strokeWidth="3" fill="#1e293b" />
                    <path d="M72,56 Q80,52 88,56 L86,76 L74,76 Z" fill="#0284c7" />
                    <circle cx="110" cy="48" r="10" fill="#fcd34d" />
                    <path d="M102,44 Q110,36 118,42" stroke="#1e293b" strokeWidth="3" fill="#1e293b" />
                    <path d="M102,62 Q110,58 118,62 L116,76 L104,76 Z" fill="#ea580c" />
                  </svg>
                </div>
                <h3 className="font-bold text-sm md:text-[15px] text-[#111827] mb-1.5">
                  Form Research Teams
                </h3>
                <p className="text-[12px] text-gray-500 leading-relaxed max-w-[210px]">
                  Create multidisciplinary faculty and student teams for each challenge.
                </p>
              </div>

              <div className="flex flex-col items-center text-center group">
                <div className="w-full h-40 bg-[#f8fafc] rounded-xl flex items-center justify-center p-3 mb-3.5 border border-gray-100 shadow-sm transition-transform duration-200 group-hover:scale-102">
                  <svg viewBox="0 0 160 140" className="w-full h-full max-h-32" fill="none">
                    <rect x="48" y="28" width="64" height="84" rx="6" fill="#ffffff" stroke="#64748b" strokeWidth="2" />
                    <rect x="44" y="28" width="10" height="84" rx="3" fill="#0284c7" />
                    <rect x="58" y="38" width="44" height="20" rx="3" fill="#fef08a" stroke="#ca8a04" strokeWidth="1" />
                    <text x="61" y="47" fill="#854d0e" fontSize="6.5" fontWeight="bold" fontFamily="sans-serif">Solution</text>
                    <text x="61" y="54" fill="#854d0e" fontSize="6.5" fontWeight="bold" fontFamily="sans-serif">Proposal</text>
                    <line x1="58" y1="68" x2="102" y2="68" stroke="#cbd5e1" strokeWidth="2" strokeLinecap="round" />
                    <line x1="58" y1="76" x2="94" y2="76" stroke="#cbd5e1" strokeWidth="2" strokeLinecap="round" />
                    <line x1="58" y1="84" x2="88" y2="84" stroke="#cbd5e1" strokeWidth="2" strokeLinecap="round" />
                    <rect x="110" y="38" width="8" height="6" fill="#ef4444" rx="1" />
                    <rect x="110" y="48" width="8" height="6" fill="#f59e0b" rx="1" />
                    <rect x="110" y="58" width="8" height="6" fill="#10b981" rx="1" />
                    <rect x="36" y="50" width="6" height="40" rx="3" fill="#0284c7" transform="rotate(-20 36 50)" />
                  </svg>
                </div>
                <h3 className="font-bold text-sm md:text-[15px] text-[#111827] mb-1.5">
                  Submit Proposals
                </h3>
                <p className="text-[12px] text-gray-500 leading-relaxed max-w-[210px]">
                  Develop and submit solution proposals with timelines and deliverables.
                </p>
              </div>

              <div className="flex flex-col items-center text-center group">
                <div className="w-full h-40 bg-[#f8fafc] rounded-xl flex items-center justify-center p-3 mb-3.5 border border-gray-100 shadow-sm transition-transform duration-200 group-hover:scale-102">
                  <svg viewBox="0 0 160 140" className="w-full h-full max-h-32" fill="none">
                    <rect x="32" y="28" width="96" height="74" rx="6" fill="#ffffff" stroke="#64748b" strokeWidth="1.5" />
                    <rect x="32" y="28" width="96" height="15" fill="#0284c7" />
                    <text x="38" y="38" fill="#ffffff" fontSize="7" fontWeight="bold" fontFamily="sans-serif">Project Dashboard</text>
                    <rect x="40" y="50" width="80" height="6" rx="3" fill="#e2e8f0" />
                    <rect x="40" y="50" width="60" height="6" rx="3" fill="#f59e0b" />
                    <circle cx="48" cy="74" r="8" fill="#fee2e2" />
                    <circle cx="48" cy="74" r="4" fill="#ef4444" />
                    <line x1="60" y1="70" x2="80" y2="70" stroke="#cbd5e1" strokeWidth="2" strokeLinecap="round" />
                    <line x1="60" y1="78" x2="74" y2="78" stroke="#cbd5e1" strokeWidth="2" strokeLinecap="round" />
                    <rect x="90" y="82" width="6" height="12" fill="#10b981" rx="1" />
                    <rect x="98" y="74" width="6" height="20" fill="#10b981" rx="1" />
                    <rect x="106" y="66" width="6" height="28" fill="#059669" rx="1" />
                    <path d="M88,80 L98,72 L112,62" stroke="#ea580c" strokeWidth="2" strokeLinecap="round" />
                  </svg>
                </div>
                <h3 className="font-bold text-sm md:text-[15px] text-[#111827] mb-1.5">
                  Track Projects
                </h3>
                <p className="text-[12px] text-gray-500 leading-relaxed max-w-[210px]">
                  Monitor project milestones, submit progress reports and measure impact.
                </p>
              </div>

            </div>
          </section>

          <section className="max-w-5xl mx-auto pt-2 pb-6">
            <h2 className="text-xl md:text-2xl font-bold text-center text-[#111827] mb-8">
              How to Get Started
            </h2>

            <div className="grid grid-cols-1 md:grid-cols-3 gap-8 relative">
              
              <div className="flex flex-col items-center text-center relative z-10">
                <div className="hidden md:block absolute right-[calc(50%+16px)] top-4 w-32 h-[2px] bg-[#0284c7] -translate-y-1/2" />

                <div className="hidden md:flex items-center absolute left-[calc(50%+16px)] top-4 w-[calc(100%+2rem-32px)] h-[2px] -translate-y-1/2">
                  <div className="w-full h-[2px] bg-[#0284c7]" />
                  <svg 
                    className="w-4 h-4 text-[#0284c7] -ml-2 shrink-0" 
                    viewBox="0 0 16 16" 
                    fill="none" 
                    stroke="currentColor" 
                    strokeWidth="2.5" 
                    strokeLinecap="round" 
                    strokeLinejoin="round"
                  >
                    <path d="M5 3 L11 8 L5 13" />
                  </svg>
                </div>

                <div className="w-8 h-8 rounded-full bg-white border-2 border-[#0284c7] text-[#0284c7] font-bold text-xs flex items-center justify-center shadow-sm mb-4 shrink-0 z-10">
                  01
                </div>
                <div className="w-full max-w-[260px] h-32 bg-[#f8fafc] rounded-xl flex items-center justify-center p-3 mb-3.5 border border-gray-100 shadow-sm">
                  <svg viewBox="0 0 160 100" className="w-full h-full" fill="none">
                    <rect x="18" y="16" width="36" height="26" rx="3" fill="#ffffff" stroke="#94a3b8" strokeWidth="1" />
                    <text x="22" y="32" fill="#0284c7" fontSize="7" fontWeight="bold" fontFamily="sans-serif">NAAC</text>
                    <rect x="106" y="16" width="36" height="26" rx="3" fill="#ffffff" stroke="#94a3b8" strokeWidth="1" />
                    <text x="114" y="32" fill="#ea580c" fontSize="7" fontWeight="bold" fontFamily="sans-serif">NIRF</text>
                    <rect x="42" y="44" width="76" height="48" rx="4" fill="#ffffff" stroke="#64748b" strokeWidth="1.5" />
                    <path d="M42,56 Q80,42 118,56" stroke="#0284c7" strokeWidth="3" fill="none" />
                    <circle cx="80" cy="30" r="12" fill="#0284c7" opacity="0.15" />
                    <circle cx="80" cy="30" r="7" fill="#0284c7" />
                    <circle cx="62" cy="74" r="8" fill="#fcd34d" />
                    <path d="M56,86 Q62,80 68,86" stroke="#0284c7" strokeWidth="2" fill="#0284c7" />
                    <circle cx="98" cy="74" r="8" fill="#fcd34d" />
                    <path d="M92,86 Q98,80 104,86" stroke="#059669" strokeWidth="2" fill="#059669" />
                  </svg>
                </div>
                <h3 className="font-bold text-sm md:text-[15px] text-[#111827] mb-1">
                  Register Your Institution
                </h3>
                <p className="text-[12px] text-gray-500 leading-relaxed max-w-[220px]">
                  Onboard your university with NAAC/NIRF credentials, department heads, and nodal officers.
                </p>
              </div>

              <div className="flex flex-col items-center text-center relative z-10">
                <div className="hidden md:flex items-center absolute left-[calc(50%+16px)] top-4 w-[calc(100%+2rem-32px)] h-[2px] -translate-y-1/2">
                  <div className="w-full h-[2px] bg-[#0d9488]" />
                  <svg 
                    className="w-4 h-4 text-[#0d9488] -ml-2 shrink-0" 
                    viewBox="0 0 16 16" 
                    fill="none" 
                    stroke="currentColor" 
                    strokeWidth="2.5" 
                    strokeLinecap="round" 
                    strokeLinejoin="round"
                  >
                    <path d="M5 3 L11 8 L5 13" />
                  </svg>
                </div>

                <div className="w-8 h-8 rounded-full bg-white border-2 border-[#0d9488] text-[#0d9488] font-bold text-xs flex items-center justify-center shadow-sm mb-4 shrink-0 z-10">
                  02
                </div>
                <div className="w-full max-w-[260px] h-32 bg-[#f8fafc] rounded-xl flex items-center justify-center p-3 mb-3.5 border border-gray-100 shadow-sm">
                  <svg viewBox="0 0 160 100" className="w-full h-full" fill="none">
                    <polygon points="80,14 118,40 104,82 56,82 42,40" fill="#0d9488" opacity="0.9" />
                    <polygon points="80,24 108,44 98,74 62,74 52,44" fill="#ffffff" />
                    <circle cx="80" cy="34" r="6" fill="#0284c7" />
                    <circle cx="98" cy="52" r="6" fill="#f59e0b" />
                    <circle cx="90" cy="68" r="6" fill="#10b981" />
                    <circle cx="70" cy="68" r="6" fill="#8b5cf6" />
                    <circle cx="62" cy="52" r="6" fill="#ea580c" />
                  </svg>
                </div>
                <h3 className="font-bold text-sm md:text-[15px] text-[#111827] mb-1">
                  Set Research Domains &amp; Expertise
                </h3>
                <p className="text-[12px] text-gray-500 leading-relaxed max-w-[220px]">
                  Map department specializations in water, clean energy, healthcare, AI, and rural engineering.
                </p>
              </div>

              <div className="flex flex-col items-center text-center relative z-10">
                <div className="w-8 h-8 rounded-full bg-white border-2 border-[#0284c7] text-[#0284c7] font-bold text-xs flex items-center justify-center shadow-sm mb-4 shrink-0 z-10">
                  03
                </div>
                <div className="w-full max-w-[260px] h-32 bg-[#f8fafc] rounded-xl flex items-center justify-center p-3 mb-3.5 border border-gray-100 shadow-sm">
                  <svg viewBox="0 0 160 100" className="w-full h-full" fill="none">
                    <ellipse cx="80" cy="74" rx="42" ry="18" fill="#fef3c7" stroke="#d97706" strokeWidth="1.5" />
                    <rect x="70" y="66" width="20" height="14" rx="2" fill="#0284c7" />
                    <circle cx="48" cy="54" r="8" fill="#fcd34d" />
                    <path d="M42,66 Q48,60 54,66" stroke="#059669" strokeWidth="2" fill="#059669" />
                    <circle cx="70" cy="46" r="8" fill="#fcd34d" />
                    <path d="M64,58 Q70,52 76,58" stroke="#0284c7" strokeWidth="2" fill="#0284c7" />
                    <circle cx="92" cy="46" r="8" fill="#fcd34d" />
                    <path d="M86,58 Q92,52 98,58" stroke="#ea580c" strokeWidth="2" fill="#ea580c" />
                    <circle cx="112" cy="54" r="8" fill="#fcd34d" />
                    <path d="M106,66 Q112,60 118,66" stroke="#8b5cf6" strokeWidth="2" fill="#8b5cf6" />
                  </svg>
                </div>
                <h3 className="font-bold text-sm md:text-[15px] text-[#111827] mb-1">
                  Browse &amp; Accept Matched Challenges
                </h3>
                <p className="text-[12px] text-gray-500 leading-relaxed max-w-[220px]">
                  Form multidisciplinary student-faculty teams and submit actionable project proposals.
                </p>
              </div>

            </div>
          </section>

        </div>
      </div>

      <Footer />
    </div>
  );
};

export default Universities;
