import React, { useEffect } from 'react';
import { Link } from 'react-router-dom';
import Navbar from '../../components/layout/Navbar';
import Footer from '../../components/layout/Footer';

export const Government: React.FC = () => {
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
              For State Government Departments &amp; District Administrations
            </p>
            <h1 className="text-2xl sm:text-3xl md:text-4xl font-extrabold text-white tracking-tight leading-tight mb-3">
              Monitor. Evaluate. Deploy Solutions.
            </h1>
            <p className="text-white/80 text-xs sm:text-sm leading-relaxed max-w-xl mb-6">
              Get complete visibility into societal challenges across all districts of Jharkhand with real-time analytics and impact dashboards.
            </p>
            
            <div className="flex items-center justify-center gap-3.5 flex-wrap">
              <Link
                to="/login"
                className="bg-white hover:bg-gray-100 text-[#0d6e64] font-bold text-xs sm:text-sm px-6 py-2.5 rounded-lg shadow-md transition-all cursor-pointer"
              >
                Department Login
              </Link>
              <Link
                to="/#dashboard"
                className="border-2 border-white/90 hover:bg-white/15 text-white font-bold text-xs sm:text-sm px-6 py-2 rounded-lg backdrop-blur-sm transition-all cursor-pointer"
              >
                View Dashboard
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
            <h2 className="text-xl md:text-2xl font-bold text-center text-[#111827] mb-2">
              What You Can Do
            </h2>
            <p className="text-center text-xs md:text-sm text-gray-500 mb-8">
              Data-driven administrative governance bridging citizen voice with academic innovation.
            </p>

            <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
              
              <div className="flex flex-col items-center text-center group">
                <div className="w-full h-40 bg-[#f8fafc] rounded-xl flex items-center justify-center p-3 mb-3.5 border border-gray-100 shadow-sm transition-transform duration-200 group-hover:scale-102">
                  <svg viewBox="0 0 160 140" className="w-full h-full max-h-32" fill="none">
                    <rect x="42" y="24" width="76" height="92" rx="6" fill="#ffffff" stroke="#64748b" strokeWidth="1.5" />
                    <rect x="42" y="24" width="76" height="14" fill="#0d9488" />
                    <line x1="54" y1="52" x2="98" y2="52" stroke="#94a3b8" strokeWidth="2" strokeLinecap="round" />
                    <line x1="54" y1="62" x2="88" y2="62" stroke="#94a3b8" strokeWidth="2" strokeLinecap="round" />
                    <line x1="54" y1="72" x2="104" y2="72" stroke="#94a3b8" strokeWidth="2" strokeLinecap="round" />
                    <circle cx="85" cy="75" r="22" stroke="#0284c7" strokeWidth="4" fill="#e0f2fe" opacity="0.7" />
                    <line x1="101" y1="91" x2="118" y2="108" stroke="#1e293b" strokeWidth="6" strokeLinecap="round" />
                    <circle cx="70" cy="94" r="14" fill="#10b981" />
                    <path d="M64,94 L68,98 L76,90" stroke="#ffffff" strokeWidth="2.5" strokeLinecap="round" strokeLinejoin="round" />
                  </svg>
                </div>
                <h3 className="font-bold text-sm md:text-[15px] text-[#111827] mb-1.5">
                  Validate Challenges
                </h3>
                <p className="text-[12px] text-gray-500 leading-relaxed max-w-[210px]">
                  Review and validate citizen-submitted problems before routing to universities.
                </p>
              </div>

              <div className="flex flex-col items-center text-center group">
                <div className="w-full h-40 bg-[#f8fafc] rounded-xl flex items-center justify-center p-3 mb-3.5 border border-gray-100 shadow-sm transition-transform duration-200 group-hover:scale-102">
                  <svg viewBox="0 0 160 140" className="w-full h-full max-h-32" fill="none">
                    <rect x="30" y="22" width="100" height="84" rx="8" fill="#1e293b" />
                    <rect x="34" y="26" width="92" height="76" rx="5" fill="#ffffff" />
                    <rect x="34" y="26" width="92" height="14" fill="#0284c7" />
                    <circle cx="44" cy="33" r="3" fill="#ef4444" />
                    <text x="50" y="36" fill="#ffffff" fontSize="6.5" fontWeight="bold" fontFamily="sans-serif">Live District Metrics</text>
                    <circle cx="60" cy="64" r="18" fill="#f8fafc" stroke="#e2e8f0" strokeWidth="2" />
                    <path d="M60,64 L60,46 A18,18 0 0,1 78,64 Z" fill="#0d9488" />
                    <path d="M60,64 L78,64 A18,18 0 0,1 60,82 Z" fill="#f59e0b" />
                    <path d="M60,64 L60,82 A18,18 0 0,1 42,64 Z" fill="#3b82f6" />
                    <rect x="86" y="46" width="34" height="16" rx="3" fill="#ecfdf5" />
                    <text x="90" y="57" fill="#059669" fontSize="6.5" fontWeight="bold" fontFamily="sans-serif">1,240+ Sub</text>
                    <rect x="86" y="68" width="34" height="16" rx="3" fill="#eff6ff" />
                    <text x="90" y="79" fill="#2563eb" fontSize="6.5" fontWeight="bold" fontFamily="sans-serif">94% Active</text>
                  </svg>
                </div>
                <h3 className="font-bold text-sm md:text-[15px] text-[#111827] mb-1.5">
                  Real-time Dashboard
                </h3>
                <p className="text-[12px] text-gray-500 leading-relaxed max-w-[210px]">
                  Monitor challenges district-wise with analytics on submissions and progress.
                </p>
              </div>

              <div className="flex flex-col items-center text-center group">
                <div className="w-full h-40 bg-[#f8fafc] rounded-xl flex items-center justify-center p-3 mb-3.5 border border-gray-100 shadow-sm transition-transform duration-200 group-hover:scale-102">
                  <svg viewBox="0 0 160 140" className="w-full h-full max-h-32" fill="none">
                    <rect x="42" y="32" width="76" height="76" rx="6" fill="#ffffff" stroke="#94a3b8" strokeWidth="1.5" />
                    <rect x="52" y="44" width="56" height="14" rx="3" fill="#dbeafe" />
                    <text x="56" y="53" fill="#1e40af" fontSize="6" fontWeight="bold" fontFamily="sans-serif">BIT Mesra - 94/100</text>
                    <circle cx="102" cy="51" r="3" fill="#10b981" />
                    <rect x="52" y="64" width="56" height="14" rx="3" fill="#f3f4f6" />
                    <text x="56" y="73" fill="#4b5563" fontSize="6" fontWeight="bold" fontFamily="sans-serif">NIT JSR - 89/100</text>
                    <rect x="52" y="84" width="56" height="14" rx="3" fill="#f3f4f6" />
                    <text x="56" y="93" fill="#4b5563" fontSize="6" fontWeight="bold" fontFamily="sans-serif">Ranchi Univ - 86/100</text>
                  </svg>
                </div>
                <h3 className="font-bold text-sm md:text-[15px] text-[#111827] mb-1.5">
                  Evaluate Proposals
                </h3>
                <p className="text-[12px] text-gray-500 leading-relaxed max-w-[210px]">
                  Review competing university proposals and select the most suitable solution.
                </p>
              </div>

              <div className="flex flex-col items-center text-center group">
                <div className="w-full h-40 bg-[#f8fafc] rounded-xl flex items-center justify-center p-3 mb-3.5 border border-gray-100 shadow-sm transition-transform duration-200 group-hover:scale-102">
                  <svg viewBox="0 0 160 140" className="w-full h-full max-h-32" fill="none">
                    <circle cx="80" cy="70" r="48" fill="#f0fdf4" />
                    <path d="M72,50 L88,50 L84,30 Q80,24 76,30 Z" fill="#ea580c" />
                    <rect x="74" y="50" width="12" height="30" rx="3" fill="#ffffff" stroke="#94a3b8" strokeWidth="1" />
                    <circle cx="80" cy="62" r="3" fill="#0284c7" />
                    <polygon points="68,76 74,68 74,78" fill="#ea580c" />
                    <polygon points="92,76 86,68 86,78" fill="#ea580c" />
                    <polygon points="76,80 80,94 84,80" fill="#f59e0b" />
                    <ellipse cx="80" cy="110" rx="42" ry="12" fill="#dcfce7" stroke="#16a34a" strokeWidth="1" />
                    <circle cx="60" cy="110" r="4" fill="#16a34a" />
                    <circle cx="80" cy="110" r="5" fill="#16a34a" />
                    <circle cx="100" cy="110" r="4" fill="#16a34a" />
                  </svg>
                </div>
                <h3 className="font-bold text-sm md:text-[15px] text-[#111827] mb-1.5">
                  Coordinate Deployment
                </h3>
                <p className="text-[12px] text-gray-500 leading-relaxed max-w-[210px]">
                  Approve and coordinate deployment of validated solutions across districts.
                </p>
              </div>

            </div>
          </section>

          <section className="max-w-5xl mx-auto pt-2 pb-6">
            <h2 className="text-xl md:text-2xl font-bold text-center text-[#111827] mb-2">
              How to Get Started
            </h2>
            <p className="text-center text-xs md:text-sm text-gray-500 mb-8">
              Secure administrative access for department officers and district magistrates.
            </p>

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
                    <rect x="42" y="16" width="76" height="68" rx="6" fill="#ffffff" stroke="#94a3b8" strokeWidth="1.5" />
                    <circle cx="80" cy="38" r="14" fill="#0284c7" opacity="0.15" />
                    <path d="M72,34 L80,28 L88,34 L88,44 L80,48 L72,44 Z" fill="#0284c7" />
                    <circle cx="80" cy="38" r="3" fill="#ffffff" />
                    <rect x="52" y="58" width="56" height="14" rx="3" fill="#fef3c7" stroke="#d97706" strokeWidth="1" />
                    <text x="56" y="67" fill="#b45309" fontSize="6.5" fontWeight="bold" fontFamily="sans-serif">Jan Parichay SSO</text>
                  </svg>
                </div>
                <h3 className="font-bold text-sm md:text-[15px] text-[#111827] mb-1">
                  Login with Official Credentials
                </h3>
                <p className="text-[12px] text-gray-500 leading-relaxed max-w-[220px]">
                  Authenticate through official government credentials (Jan Parichay / NIC SSO).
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
                    <polygon points="50,22 110,18 120,78 60,82 40,54" fill="#e0f2fe" stroke="#0284c7" strokeWidth="1.5" />
                    <circle cx="70" cy="42" r="8" fill="#10b981" opacity="0.8" />
                    <circle cx="95" cy="48" r="6" fill="#f59e0b" opacity="0.8" />
                    <circle cx="80" cy="65" r="7" fill="#3b82f6" opacity="0.8" />
                    <rect x="88" y="58" width="44" height="24" rx="4" fill="#ffffff" stroke="#64748b" strokeWidth="1" />
                    <line x1="94" y1="66" x2="126" y2="66" stroke="#94a3b8" strokeWidth="1.5" />
                    <circle cx="112" cy="66" r="3" fill="#0d9488" />
                    <line x1="94" y1="74" x2="126" y2="74" stroke="#94a3b8" strokeWidth="1.5" />
                    <circle cx="102" cy="74" r="3" fill="#0d9488" />
                  </svg>
                </div>
                <h3 className="font-bold text-sm md:text-[15px] text-[#111827] mb-1">
                  Set District &amp; Department Scope
                </h3>
                <p className="text-[12px] text-gray-500 leading-relaxed max-w-[220px]">
                  Configure your administrative boundary and assigned focus sectors.
                </p>
              </div>

              <div className="flex flex-col items-center text-center relative z-10">
                <div className="w-8 h-8 rounded-full bg-white border-2 border-[#0284c7] text-[#0284c7] font-bold text-xs flex items-center justify-center shadow-sm mb-4 shrink-0 z-10">
                  03
                </div>
                <div className="w-full max-w-[260px] h-32 bg-[#f8fafc] rounded-xl flex items-center justify-center p-3 mb-3.5 border border-gray-100 shadow-sm">
                  <svg viewBox="0 0 160 100" className="w-full h-full" fill="none">
                    <rect x="36" y="24" width="88" height="56" rx="6" fill="#ffffff" stroke="#64748b" strokeWidth="1.5" />
                    <line x1="48" y1="42" x2="112" y2="42" stroke="#e2e8f0" strokeWidth="3" />
                    <line x1="48" y1="42" x2="112" y2="42" stroke="#10b981" strokeWidth="3" />
                    <circle cx="48" cy="42" r="6" fill="#10b981" />
                    <circle cx="48" cy="42" r="2" fill="#ffffff" />
                    <circle cx="80" cy="42" r="6" fill="#10b981" />
                    <circle cx="80" cy="42" r="2" fill="#ffffff" />
                    <circle cx="112" cy="42" r="6" fill="#10b981" />
                    <circle cx="112" cy="42" r="2" fill="#ffffff" />
                    <text x="40" y="58" fill="#475569" fontSize="6" fontWeight="bold" fontFamily="sans-serif">Triage</text>
                    <text x="70" y="58" fill="#475569" fontSize="6" fontWeight="bold" fontFamily="sans-serif">Validate</text>
                    <text x="102" y="58" fill="#475569" fontSize="6" fontWeight="bold" fontFamily="sans-serif">Deploy</text>
                  </svg>
                </div>
                <h3 className="font-bold text-sm md:text-[15px] text-[#111827] mb-1">
                  Review, Validate &amp; Deploy
                </h3>
                <p className="text-[12px] text-gray-500 leading-relaxed max-w-[220px]">
                  Triage citizen submissions, review academic research proposals, and oversee field deployment.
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

export default Government;
