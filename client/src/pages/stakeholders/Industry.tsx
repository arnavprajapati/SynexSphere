import React, { useEffect } from 'react';
import { Link } from 'react-router-dom';
import Navbar from '../../components/layout/Navbar';
import Footer from '../../components/layout/Footer';

export const Industry: React.FC = () => {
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
              For Industry, Startups &amp; CSR Partners
            </p>
            <h1 className="text-2xl sm:text-3xl md:text-4xl font-extrabold text-white tracking-tight leading-tight mb-3">
              Invest in Innovation. Fulfill Your CSR Goals.
            </h1>
            <p className="text-white/80 text-xs sm:text-sm leading-relaxed max-w-xl mb-6">
              Partner with universities and government to fund, mentor, and co-develop solutions that create measurable social impact across Jharkhand.
            </p>
            
            <div className="flex items-center justify-center gap-3.5 flex-wrap">
              <Link
                to="/signup"
                className="bg-white hover:bg-gray-100 text-[#0d6e64] font-bold text-xs sm:text-sm px-6 py-2.5 rounded-lg shadow-md transition-all cursor-pointer"
              >
                Become a Partner
              </Link>
              <Link
                to="/#challenges"
                className="border-2 border-white/90 hover:bg-white/15 text-white font-bold text-xs sm:text-sm px-6 py-2 rounded-lg backdrop-blur-sm transition-all cursor-pointer"
              >
                Browse Challenges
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
              Drive public-private-academic collaboration with end-to-end transparency.
            </p>

            <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
              
              <div className="flex flex-col items-center text-center group">
                <div className="w-full h-40 bg-[#f8fafc] rounded-xl flex items-center justify-center p-3 mb-3.5 border border-gray-100 shadow-sm transition-transform duration-200 group-hover:scale-102">
                  <svg viewBox="0 0 160 140" className="w-full h-full max-h-32" fill="none">
                    <circle cx="80" cy="70" r="48" fill="#ecfeff" opacity="0.8" />
                    <rect x="74" y="24" width="12" height="34" rx="4" fill="#fcd34d" />
                    <rect x="74" y="82" width="12" height="34" rx="4" fill="#fcd34d" />
                    <rect x="28" y="64" width="34" height="12" rx="4" fill="#fcd34d" />
                    <rect x="98" y="64" width="34" height="12" rx="4" fill="#fcd34d" />
                    <rect x="70" y="16" width="20" height="14" rx="2" fill="#0284c7" />
                    <rect x="70" y="110" width="20" height="14" rx="2" fill="#ea580c" />
                    <rect x="14" y="60" width="18" height="20" rx="2" fill="#10b981" />
                    <rect x="128" y="60" width="18" height="20" rx="2" fill="#8b5cf6" />
                    <circle cx="80" cy="70" r="18" fill="#f59e0b" stroke="#d97706" strokeWidth="2" />
                    <text x="69" y="73" fill="#ffffff" fontSize="8" fontWeight="bold" fontFamily="sans-serif">FUND</text>
                  </svg>
                </div>
                <h3 className="font-bold text-sm md:text-[15px] text-[#111827] mb-1.5">
                  Fund Projects
                </h3>
                <p className="text-[12px] text-gray-500 leading-relaxed max-w-[210px]">
                  Provide research grants and CSR funding to selected university innovation teams.
                </p>
              </div>

              <div className="flex flex-col items-center text-center group">
                <div className="w-full h-40 bg-[#f8fafc] rounded-xl flex items-center justify-center p-3 mb-3.5 border border-gray-100 shadow-sm transition-transform duration-200 group-hover:scale-102">
                  <svg viewBox="0 0 160 140" className="w-full h-full max-h-32" fill="none">
                    <rect x="62" y="24" width="60" height="45" rx="4" fill="#ffffff" stroke="#94a3b8" strokeWidth="1.5" />
                    <circle cx="85" cy="46" r="10" stroke="#0284c7" strokeWidth="2" strokeDasharray="3 2" />
                    <circle cx="85" cy="46" r="4" fill="#0284c7" />
                    <line x1="98" y1="36" x2="114" y2="36" stroke="#94a3b8" strokeWidth="2" strokeLinecap="round" />
                    <line x1="98" y1="44" x2="110" y2="44" stroke="#94a3b8" strokeWidth="2" strokeLinecap="round" />
                    <circle cx="44" cy="46" r="10" fill="#fcd34d" />
                    <path d="M36,42 Q44,34 52,40" stroke="#1e293b" strokeWidth="3" fill="#1e293b" />
                    <path d="M34,60 Q44,56 54,60 L52,90 L36,90 Z" fill="#059669" />
                    <line x1="52" y1="62" x2="68" y2="48" stroke="#fcd34d" strokeWidth="3" strokeLinecap="round" />
                    <circle cx="106" cy="80" r="8" fill="#fcd34d" />
                    <path d="M100,92 Q106,86 112,92 L110,112 L102,112 Z" fill="#0284c7" />
                    <circle cx="124" cy="82" r="8" fill="#fcd34d" />
                    <path d="M118,94 Q124,88 130,94 L128,112 L120,112 Z" fill="#ea580c" />
                  </svg>
                </div>
                <h3 className="font-bold text-sm md:text-[15px] text-[#111827] mb-1.5">
                  Mentor Teams
                </h3>
                <p className="text-[12px] text-gray-500 leading-relaxed max-w-[210px]">
                  Assign industry experts to guide student teams with technical &amp; domain expertise.
                </p>
              </div>

              <div className="flex flex-col items-center text-center group">
                <div className="w-full h-40 bg-[#f8fafc] rounded-xl flex items-center justify-center p-3 mb-3.5 border border-gray-100 shadow-sm transition-transform duration-200 group-hover:scale-102">
                  <svg viewBox="0 0 160 140" className="w-full h-full max-h-32" fill="none">
                    <rect x="44" y="44" width="72" height="52" rx="6" fill="#065f46" stroke="#047857" strokeWidth="2" />
                    <rect x="68" y="58" width="24" height="24" rx="3" fill="#1e293b" />
                    <circle cx="80" cy="70" r="6" fill="#f59e0b" />
                    <line x1="52" y1="52" x2="68" y2="64" stroke="#34d399" strokeWidth="2" />
                    <circle cx="52" cy="52" r="3" fill="#fbbf24" />
                    <line x1="108" y1="52" x2="92" y2="64" stroke="#34d399" strokeWidth="2" />
                    <circle cx="108" cy="52" r="3" fill="#fbbf24" />
                    <line x1="52" y1="88" x2="68" y2="76" stroke="#34d399" strokeWidth="2" />
                    <circle cx="52" cy="88" r="3" fill="#fbbf24" />
                    <rect x="100" y="24" width="34" height="18" rx="9" fill="#f59e0b" />
                    <text x="107" y="36" fill="#ffffff" fontSize="8" fontWeight="bold" fontFamily="sans-serif">API</text>
                    <rect x="110" y="70" width="6" height="36" rx="2" fill="#0284c7" transform="rotate(-35 110 70)" />
                  </svg>
                </div>
                <h3 className="font-bold text-sm md:text-[15px] text-[#111827] mb-1.5">
                  Co-develop Solutions
                </h3>
                <p className="text-[12px] text-gray-500 leading-relaxed max-w-[210px]">
                  Provide technology, APIs, hardware, and prototyping infrastructure to accelerate development.
                </p>
              </div>

              <div className="flex flex-col items-center text-center group">
                <div className="w-full h-40 bg-[#f8fafc] rounded-xl flex items-center justify-center p-3 mb-3.5 border border-gray-100 shadow-sm transition-transform duration-200 group-hover:scale-102">
                  <svg viewBox="0 0 160 140" className="w-full h-full max-h-32" fill="none">
                    <rect x="36" y="24" width="88" height="82" rx="8" fill="#1e293b" />
                    <rect x="40" y="28" width="80" height="74" rx="5" fill="#ffffff" />
                    <rect x="40" y="28" width="80" height="14" fill="#0f766e" />
                    <text x="46" y="38" fill="#ffffff" fontSize="6" fontWeight="bold" fontFamily="sans-serif">CSR Compliance Report</text>
                    <path d="M80,68 A16,16 0 0,1 96,68" stroke="#f59e0b" strokeWidth="3" fill="none" />
                    <path d="M64,68 A16,16 0 0,1 80,68" stroke="#10b981" strokeWidth="3" fill="none" />
                    <circle cx="80" cy="68" r="3" fill="#1e293b" />
                    <rect x="48" y="82" width="6" height="12" fill="#0284c7" rx="1" />
                    <rect x="56" y="76" width="6" height="18" fill="#0284c7" rx="1" />
                    <rect x="64" y="70" width="6" height="24" fill="#10b981" rx="1" />
                    <circle cx="106" cy="80" r="10" fill="#10b981" />
                    <path d="M101,80 L105,84 L111,76" stroke="#ffffff" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" />
                  </svg>
                </div>
                <h3 className="font-bold text-sm md:text-[15px] text-[#111827] mb-1.5">
                  Track CSR Impact
                </h3>
                <p className="text-[12px] text-gray-500 leading-relaxed max-w-[210px]">
                  Get automated CSR compliance reports with measurable on-ground social impact data.
                </p>
              </div>

            </div>
          </section>

          <section className="max-w-5xl mx-auto pt-2 pb-6">
            <h2 className="text-xl md:text-2xl font-bold text-center text-[#111827] mb-2">
              How to Get Started
            </h2>
            <p className="text-center text-xs md:text-sm text-gray-500 mb-8">
              Seamless onboarding for corporate sponsors and innovation incubators.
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
                    <circle cx="50" cy="40" r="11" fill="#fcd34d" />
                    <path d="M41,36 Q50,28 59,34" stroke="#1e293b" strokeWidth="3" fill="#1e293b" />
                    <path d="M37,56 Q50,50 63,56 L60,86 L40,86 Z" fill="#0d9488" />
                    <rect x="56" y="64" width="36" height="20" rx="3" fill="#64748b" />
                    <rect x="52" y="82" width="44" height="4" rx="2" fill="#94a3b8" />
                    <rect x="100" y="24" width="36" height="48" rx="4" fill="#ffffff" stroke="#94a3b8" strokeWidth="1.5" />
                    <circle cx="118" cy="38" r="6" fill="#f59e0b" />
                    <line x1="106" y1="50" x2="130" y2="50" stroke="#94a3b8" strokeWidth="2" strokeLinecap="round" />
                    <line x1="106" y1="56" x2="124" y2="56" stroke="#94a3b8" strokeWidth="2" strokeLinecap="round" />
                  </svg>
                </div>
                <h3 className="font-bold text-sm md:text-[15px] text-[#111827] mb-1">
                  Register Organization
                </h3>
                <p className="text-[12px] text-gray-500 leading-relaxed max-w-[220px]">
                  Sign up as an Industry, MSME, Startup, or CSR foundation with corporate details.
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
                    <rect x="36" y="14" width="60" height="74" rx="6" fill="#ffffff" stroke="#64748b" strokeWidth="1.5" />
                    <rect x="42" y="24" width="46" height="12" rx="6" fill="#e0f2fe" />
                    <text x="47" y="32" fill="#0369a1" fontSize="6" fontWeight="bold" fontFamily="sans-serif">Sustainability</text>
                    <rect x="42" y="40" width="42" height="12" rx="6" fill="#fef3c7" />
                    <text x="48" y="48" fill="#b45309" fontSize="6" fontWeight="bold" fontFamily="sans-serif">Healthcare</text>
                    <rect x="42" y="56" width="36" height="12" rx="6" fill="#dcfce7" />
                    <text x="50" y="64" fill="#15803d" fontSize="6" fontWeight="bold" fontFamily="sans-serif">Skilling</text>
                    <circle cx="112" cy="32" r="12" fill="#0d9488" />
                    <path d="M106,28 L118,28 L114,33 L114,38 L110,38 L110,33 Z" fill="#ffffff" />
                    <path d="M102,68 C102,60 108,54 114,54 C118,54 122,60 122,70 L118,86 L106,86 Z" fill="#fcd34d" />
                  </svg>
                </div>
                <h3 className="font-bold text-sm md:text-[15px] text-[#111827] mb-1">
                  Browse Open Challenges
                </h3>
                <p className="text-[12px] text-gray-500 leading-relaxed max-w-[220px]">
                  Filter verified challenges matching your focus areas: sustainability, healthcare, tech, or skilling.
                </p>
              </div>

              <div className="flex flex-col items-center text-center relative z-10">
                <div className="w-8 h-8 rounded-full bg-white border-2 border-[#0284c7] text-[#0284c7] font-bold text-xs flex items-center justify-center shadow-sm mb-4 shrink-0 z-10">
                  03
                </div>
                <div className="w-full max-w-[260px] h-32 bg-[#f8fafc] rounded-xl flex items-center justify-center p-3 mb-3.5 border border-gray-100 shadow-sm">
                  <svg viewBox="0 0 160 100" className="w-full h-full" fill="none">
                    <circle cx="44" cy="42" r="8" fill="#fcd34d" />
                    <path d="M38,54 Q44,48 50,54 L48,82 L38,82 Z" fill="#1e293b" />
                    <circle cx="76" cy="42" r="8" fill="#fcd34d" />
                    <path d="M70,54 Q76,48 82,54 L80,82 L70,82 Z" fill="#ffffff" stroke="#94a3b8" strokeWidth="1" />
                    <path d="M48,58 L68,58" stroke="#fcd34d" strokeWidth="4" strokeLinecap="round" />
                    <rect x="94" y="24" width="54" height="42" rx="4" fill="#ffffff" stroke="#64748b" strokeWidth="1.5" />
                    <rect x="94" y="24" width="54" height="10" fill="#0284c7" />
                    <text x="98" y="31" fill="#ffffff" fontSize="5" fontWeight="bold" fontFamily="sans-serif">Dashboard</text>
                    <text x="100" y="44" fill="#b45309" fontSize="6.5" fontWeight="bold" fontFamily="sans-serif">SROI</text>
                    <path d="M100,56 L112,50 L122,46 L136,38" stroke="#10b981" strokeWidth="2" strokeLinecap="round" />
                  </svg>
                </div>
                <h3 className="font-bold text-sm md:text-[15px] text-[#111827] mb-1">
                  Fund, Mentor or Co-Develop
                </h3>
                <p className="text-[12px] text-gray-500 leading-relaxed max-w-[220px]">
                  Select project proposals, assign corporate mentors, and track real-time social return on investment.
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

export default Industry;
