import React, { useEffect } from 'react';
import { Link } from 'react-router-dom';
import Navbar from '../../components/layout/Navbar';
import Footer from '../../components/layout/Footer';

export const Citizens: React.FC = () => {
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
              <path d="M120,60 Q130,50 140,60 Q150,50 160,60" stroke="#b7e4c7" strokeWidth="2" fill="none" />
              <path d="M90,40 Q98,32 106,40 Q114,32 122,40" stroke="#b7e4c7" strokeWidth="1.5" fill="none" />
            </svg>
          </div>

          <div className="absolute right-0 bottom-0 top-0 w-36 sm:w-48 md:w-56 pointer-events-none opacity-40 md:opacity-90 flex items-end justify-end">
            <svg viewBox="0 0 200 240" className="w-full h-auto" fill="none">
              <path d="M110,240 L110,130 Q150,90 190,130 L190,240 Z" fill="#dd6b20" opacity="0.85" />
              <path d="M130,240 L130,160 Q150,140 170,160 L170,240 Z" fill="#7c2d12" />
              <path d="M150,90 L150,60" stroke="#fbd38d" strokeWidth="3" />
              <circle cx="150" cy="55" r="5" fill="#fbd38d" />
              <path d="M70,240 L70,170 Q90,145 110,170 L110,240 Z" fill="#c05621" opacity="0.9" />
              <circle cx="180" cy="50" r="35" stroke="#fbd38d" strokeWidth="1.5" strokeDasharray="3 3" opacity="0.5" />
              <circle cx="180" cy="50" r="22" stroke="#fbd38d" strokeWidth="1.5" opacity="0.4" />
            </svg>
          </div>

          <div className="relative z-10 max-w-2xl mx-auto text-center flex flex-col items-center">
            <p className="text-white/90 text-sm md:text-base font-semibold tracking-wide mb-2">
              For Citizens &amp; PRIs of Jharkhand
            </p>
            <h1 className="text-2xl sm:text-3xl md:text-4xl font-extrabold text-white tracking-tight leading-tight mb-3">
              Report Real Problems. Drive Real Change.
            </h1>
            <p className="text-white/80 text-xs sm:text-sm leading-relaxed max-w-xl mb-6">
              As a citizen of Jharkhand, you can directly submit societal challenges and track them until a solution is deployed in your community.
            </p>
            
            <div className="flex items-center justify-center gap-3.5 flex-wrap">
              <Link
                to="/signup"
                className="bg-white hover:bg-gray-100 text-[#0d6e64] font-bold text-xs sm:text-sm px-6 py-2.5 rounded-lg shadow-md transition-all cursor-pointer"
              >
                Register as Citizen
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
            <svg viewBox="0 0 100 100" className="w-16 h-16" fill="none" stroke="#78350f" strokeWidth="3">
              <path d="M20,60 Q30,30 60,35 Q80,40 85,25 Q90,35 80,55 L70,80 L60,80 L65,65 L35,65 L30,80 L20,80 Z" fill="#92400e" opacity="0.3" />
              <circle cx="75" cy="40" r="3" fill="#78350f" />
              <path d="M85,25 Q95,15 80,10" strokeLinecap="round" />
            </svg>
            <svg viewBox="0 0 100 100" className="w-14 h-14" fill="none" stroke="#b45309" strokeWidth="2.5">
              <circle cx="50" cy="50" r="30" strokeDasharray="4 4" />
              <circle cx="50" cy="50" r="18" />
              <circle cx="50" cy="50" r="6" fill="#b45309" />
            </svg>
            <svg viewBox="0 0 100 100" className="w-16 h-16" fill="none" stroke="#78350f" strokeWidth="2.5">
              <circle cx="35" cy="25" r="8" />
              <line x1="35" y1="33" x2="35" y2="65" />
              <line x1="35" y1="45" x2="15" y2="55" />
              <line x1="35" y1="45" x2="55" y2="55" />
              <line x1="35" y1="65" x2="20" y2="90" />
              <line x1="35" y1="65" x2="50" y2="90" />
              <ellipse cx="65" cy="55" rx="14" ry="20" strokeDasharray="3 3" />
            </svg>
          </div>

          <div className="absolute right-2 top-8 bottom-8 w-16 md:w-20 pointer-events-none opacity-25 select-none hidden sm:flex flex-col justify-between items-center py-4">
            <svg viewBox="0 0 100 100" className="w-16 h-16" fill="none" stroke="#78350f" strokeWidth="2.5">
              <path d="M30,70 Q40,40 60,35 Q75,30 80,20 Q85,35 75,55 Z" fill="#92400e" opacity="0.3" />
              <circle cx="75" cy="28" r="3" fill="#78350f" />
              <path d="M30,70 Q15,50 10,20 Q30,35 45,50" strokeDasharray="3 3" />
            </svg>
            <svg viewBox="0 0 100 100" className="w-14 h-14" fill="none" stroke="#b45309" strokeWidth="2">
              <circle cx="50" cy="50" r="35" strokeDasharray="5 3" />
              <circle cx="50" cy="50" r="22" strokeDasharray="3 3" />
              <circle cx="50" cy="50" r="10" />
            </svg>
            <svg viewBox="0 0 100 100" className="w-16 h-16" fill="none" stroke="#78350f" strokeWidth="2.5">
              <path d="M25,85 L25,45 Q50,15 75,45 L75,85 Z" fill="#c05621" opacity="0.25" />
              <line x1="50" y1="15" x2="50" y2="5" />
              <circle cx="50" cy="5" r="3" fill="#78350f" />
            </svg>
          </div>

          <section className="max-w-5xl mx-auto mb-14">
            <h2 className="text-xl md:text-2xl font-bold text-center text-[#111827] mb-8">
              What You Can Do
            </h2>

            <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
              
              <div className="flex flex-col items-center text-center group">
                <div className="w-full h-40 bg-[#f8fafc] rounded-xl flex items-center justify-center p-3 mb-3.5 border border-gray-100 shadow-sm transition-transform duration-200 group-hover:scale-102">
                  <svg viewBox="0 0 160 140" className="w-full h-full max-h-32" fill="none">
                    <circle cx="80" cy="70" r="52" fill="#e0f2fe" opacity="0.7" />
                    <circle cx="55" cy="48" r="16" fill="#fcd34d" />
                    <path d="M42,42 Q55,30 68,40 Q65,48 55,48 Q45,48 42,42 Z" fill="#1e293b" />
                    <path d="M38,68 Q55,62 72,68 L70,105 L40,105 Z" fill="#0284c7" />
                    <path d="M72,58 L105,42 L108,74 L75,62 Z" fill="#ea580c" />
                    <ellipse cx="108" cy="58" rx="4" ry="16" fill="#f97316" />
                    <rect x="68" y="62" width="10" height="18" fill="#334155" rx="2" />
                    <path d="M116,48 Q122,58 116,68" stroke="#f97316" strokeWidth="3" strokeLinecap="round" />
                    <path d="M124,42 Q134,58 124,74" stroke="#f97316" strokeWidth="3" strokeLinecap="round" />
                    <rect x="95" y="78" width="34" height="26" fill="#fef08a" rx="4" stroke="#ca8a04" strokeWidth="1.5" />
                    <line x1="102" y1="86" x2="122" y2="86" stroke="#ca8a04" strokeWidth="2" strokeLinecap="round" />
                    <line x1="102" y1="94" x2="116" y2="94" stroke="#ca8a04" strokeWidth="2" strokeLinecap="round" />
                  </svg>
                </div>
                <h3 className="font-bold text-sm md:text-[15px] text-[#111827] mb-1.5">
                  Submit Challenges
                </h3>
                <p className="text-[12px] text-gray-500 leading-relaxed max-w-[210px]">
                  Report problems with photos, videos, GPS location and supporting documents.
                </p>
              </div>

              <div className="flex flex-col items-center text-center group">
                <div className="w-full h-40 bg-[#f8fafc] rounded-xl flex items-center justify-center p-3 mb-3.5 border border-gray-100 shadow-sm transition-transform duration-200 group-hover:scale-102">
                  <svg viewBox="0 0 160 140" className="w-full h-full max-h-32" fill="none">
                    <rect x="30" y="40" width="100" height="70" rx="8" fill="#1e293b" />
                    <rect x="35" y="44" width="90" height="62" rx="4" fill="#f1f5f9" />
                    <path d="M35,60 L75,70 L125,50" stroke="#cbd5e1" strokeWidth="8" strokeLinecap="round" />
                    <path d="M75,70 L85,106" stroke="#cbd5e1" strokeWidth="8" strokeLinecap="round" />
                    <path d="M35,60 L75,70 L125,50" stroke="#f8fafc" strokeWidth="4" strokeLinecap="round" />
                    <path d="M75,70 L85,106" stroke="#f8fafc" strokeWidth="4" strokeLinecap="round" />
                    <rect x="90" y="75" width="28" height="22" rx="3" fill="#bbf7d0" opacity="0.8" />
                    <rect x="42" y="70" width="24" height="26" rx="3" fill="#bbf7d0" opacity="0.8" />
                    <path d="M80,32 C70,32 62,40 62,50 C62,64 80,82 80,82 C80,82 98,64 98,50 C98,40 90,32 80,32 Z" fill="#ef4444" />
                    <circle cx="80" cy="48" r="7" fill="#ffffff" />
                  </svg>
                </div>
                <h3 className="font-bold text-sm md:text-[15px] text-[#111827] mb-1.5">
                  Add Location Evidence
                </h3>
                <p className="text-[12px] text-gray-500 leading-relaxed max-w-[210px]">
                  Pin exact location on map, add district and village details for accurate routing.
                </p>
              </div>

              <div className="flex flex-col items-center text-center group">
                <div className="w-full h-40 bg-[#f8fafc] rounded-xl flex items-center justify-center p-3 mb-3.5 border border-gray-100 shadow-sm transition-transform duration-200 group-hover:scale-102">
                  <svg viewBox="0 0 160 140" className="w-full h-full max-h-32" fill="none">
                    <rect x="60" y="32" width="75" height="58" rx="6" fill="#ffffff" stroke="#94a3b8" strokeWidth="2" />
                    <line x1="68" y1="44" x2="128" y2="44" stroke="#e2e8f0" strokeWidth="1.5" />
                    <rect x="72" y="66" width="7" height="18" fill="#38bdf8" rx="1.5" />
                    <rect x="83" y="58" width="7" height="26" fill="#0284c7" rx="1.5" />
                    <rect x="94" y="52" width="7" height="32" fill="#059669" rx="1.5" />
                    <rect x="105" y="46" width="7" height="38" fill="#10b981" rx="1.5" />
                    <path d="M70,72 L85,62 L100,56 L120,44" stroke="#f59e0b" strokeWidth="3" strokeLinecap="round" strokeLinejoin="round" />
                    <polygon points="122,40 123,48 116,46" fill="#f59e0b" />
                    <circle cx="45" cy="52" r="14" fill="#fcd34d" />
                    <path d="M34,47 Q45,36 56,45 Q53,52 45,52 Q37,52 34,47 Z" fill="#1e293b" />
                    <path d="M28,72 Q45,66 60,72 L58,110 L30,110 Z" fill="#0d9488" />
                    <path d="M50,75 L75,62" stroke="#fcd34d" strokeWidth="4" strokeLinecap="round" />
                  </svg>
                </div>
                <h3 className="font-bold text-sm md:text-[15px] text-[#111827] mb-1.5">
                  Track Your Submission
                </h3>
                <p className="text-[12px] text-gray-500 leading-relaxed max-w-[210px]">
                  Get real-time updates as your problem gets validated, assigned and solved.
                </p>
              </div>

              <div className="flex flex-col items-center text-center group">
                <div className="w-full h-40 bg-[#f8fafc] rounded-xl flex items-center justify-center p-3 mb-3.5 border border-gray-100 shadow-sm transition-transform duration-200 group-hover:scale-102">
                  <svg viewBox="0 0 160 140" className="w-full h-full max-h-32" fill="none">
                    <rect x="52" y="24" width="56" height="18" rx="9" fill="#16a34a" />
                    <path d="M60,33 L64,37 L72,29" stroke="#ffffff" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" />
                    <text x="76" y="37" fill="#ffffff" fontSize="9" fontWeight="bold" fontFamily="sans-serif">SOLVED</text>
                    <path d="M30,70 L48,56 L66,70 L66,95 L30,95 Z" fill="#fed7aa" stroke="#ea580c" strokeWidth="1.5" />
                    <path d="M100,70 L118,56 L136,70 L136,95 L100,95 Z" fill="#fed7aa" stroke="#ea580c" strokeWidth="1.5" />
                    <path d="M66,95 L72,68 L94,68 L100,95 Z" fill="#e2e8f0" />
                    <circle cx="68" cy="62" r="8" fill="#fcd34d" />
                    <path d="M60,78 Q68,72 76,78 L74,106 L62,106 Z" fill="#eab308" />
                    <path d="M60,76 L52,60" stroke="#fcd34d" strokeWidth="3" strokeLinecap="round" />
                    <path d="M76,76 L84,60" stroke="#fcd34d" strokeWidth="3" strokeLinecap="round" />
                    <circle cx="94" cy="60" r="8" fill="#fcd34d" />
                    <path d="M86,76 Q94,70 102,76 L100,106 L88,106 Z" fill="#10b981" />
                    <path d="M86,74 L78,58" stroke="#fcd34d" strokeWidth="3" strokeLinecap="round" />
                    <path d="M102,74 L110,58" stroke="#fcd34d" strokeWidth="3" strokeLinecap="round" />
                  </svg>
                </div>
                <h3 className="font-bold text-sm md:text-[15px] text-[#111827] mb-1.5">
                  See Real Impact
                </h3>
                <p className="text-[12px] text-gray-500 leading-relaxed max-w-[210px]">
                  Know when your problem is resolved and how many people were impacted in your area.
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
                    <rect x="55" y="10" width="50" height="80" rx="8" fill="#1e293b" />
                    <rect x="58" y="14" width="44" height="72" rx="5" fill="#ffffff" />
                    <circle cx="80" cy="81" r="3" fill="#cbd5e1" />
                    <rect x="18" y="32" width="45" height="30" rx="4" fill="#ffffff" stroke="#94a3b8" strokeWidth="1.5" />
                    <rect x="22" y="36" width="10" height="12" fill="#cbd5e1" rx="2" />
                    <line x1="36" y1="38" x2="56" y2="38" stroke="#3b82f6" strokeWidth="2" strokeLinecap="round" />
                    <line x1="36" y1="44" x2="52" y2="44" stroke="#64748b" strokeWidth="1.5" strokeLinecap="round" />
                    <line x1="36" y1="50" x2="48" y2="50" stroke="#f97316" strokeWidth="1.5" strokeLinecap="round" />
                    <rect x="92" y="34" width="42" height="24" rx="5" fill="#fed7aa" stroke="#ea580c" strokeWidth="1.5" />
                    <text x="98" y="49" fill="#9a3412" fontSize="9" fontWeight="bold" fontFamily="sans-serif">OTP</text>
                    <path d="M124,43 L127,46 L131,40" stroke="#16a34a" strokeWidth="1.5" strokeLinecap="round" />
                  </svg>
                </div>

                <h3 className="font-bold text-sm md:text-[15px] text-[#111827] mb-1">
                  Register with Aadhaar / Mobile
                </h3>
                <p className="text-[12px] text-gray-500 leading-relaxed max-w-[220px]">
                  Quick &amp; secure digital onboarding verified through OTP verification.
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
                    <circle cx="48" cy="40" r="11" fill="#fcd34d" />
                    <path d="M39,36 Q48,27 57,34 Q54,40 48,40 Q42,40 39,36 Z" fill="#1e293b" />
                    <path d="M35,56 Q48,50 60,56 L58,88 L37,88 Z" fill="#f97316" />
                    <path d="M52,58 L68,48" stroke="#fcd34d" strokeWidth="3" strokeLinecap="round" />
                    <rect x="66" y="42" width="22" height="15" rx="3" fill="#0f172a" />
                    <circle cx="77" cy="49.5" r="3" fill="#38bdf8" />
                    <rect x="98" y="20" width="40" height="55" rx="4" fill="#ffffff" stroke="#94a3b8" strokeWidth="1.5" />
                    <rect x="104" y="26" width="28" height="20" rx="3" fill="#bbf7d0" />
                    <circle cx="114" cy="34" r="3" fill="#16a34a" />
                    <line x1="104" y1="52" x2="132" y2="52" stroke="#94a3b8" strokeWidth="2" strokeLinecap="round" />
                    <line x1="104" y1="58" x2="126" y2="58" stroke="#94a3b8" strokeWidth="2" strokeLinecap="round" />
                    <line x1="104" y1="64" x2="120" y2="64" stroke="#94a3b8" strokeWidth="2" strokeLinecap="round" />
                  </svg>
                </div>

                <h3 className="font-bold text-sm md:text-[15px] text-[#111827] mb-1">
                  Upload Problem Details
                </h3>
                <p className="text-[12px] text-gray-500 leading-relaxed max-w-[220px]">
                  Fill short form, pin exact GPS location, and attach photos or audio clips.
                </p>
              </div>

              <div className="flex flex-col items-center text-center relative z-10">
                <div className="w-8 h-8 rounded-full bg-white border-2 border-[#0284c7] text-[#0284c7] font-bold text-xs flex items-center justify-center shadow-sm mb-4 shrink-0 z-10">
                  03
                </div>

                <div className="w-full max-w-[260px] h-32 bg-[#f8fafc] rounded-xl flex items-center justify-center p-3 mb-3.5 border border-gray-100 shadow-sm">
                  <svg viewBox="0 0 160 100" className="w-full h-full" fill="none">
                    <rect x="30" y="16" width="100" height="66" rx="6" fill="#ffffff" stroke="#64748b" strokeWidth="1.5" />
                    <rect x="30" y="16" width="100" height="14" fill="#0284c7" />
                    <text x="36" y="26" fill="#ffffff" fontSize="7" fontWeight="bold" fontFamily="sans-serif">Dashboard</text>
                    <circle cx="118" cy="23" r="2" fill="#ffffff" opacity="0.8" />
                    <circle cx="124" cy="23" r="2" fill="#ffffff" opacity="0.8" />
                    <line x1="45" y1="52" x2="115" y2="52" stroke="#cbd5e1" strokeWidth="2.5" />
                    <line x1="45" y1="52" x2="90" y2="52" stroke="#10b981" strokeWidth="2.5" />
                    <circle cx="45" cy="52" r="5" fill="#10b981" />
                    <circle cx="45" cy="52" r="2" fill="#ffffff" />
                    <text x="35" y="65" fill="#475569" fontSize="5.5" fontWeight="bold" fontFamily="sans-serif">Validation</text>
                    <circle cx="80" cy="52" r="5" fill="#f59e0b" />
                    <circle cx="80" cy="52" r="2" fill="#ffffff" />
                    <text x="70" y="65" fill="#475569" fontSize="5.5" fontWeight="bold" fontFamily="sans-serif">Research</text>
                    <circle cx="115" cy="52" r="5" fill="#cbd5e1" />
                    <text x="104" y="65" fill="#94a3b8" fontSize="5.5" fontWeight="bold" fontFamily="sans-serif">Deployment</text>
                  </svg>
                </div>

                <h3 className="font-bold text-sm md:text-[15px] text-[#111827] mb-1">
                  Track Progress on Your Dashboard
                </h3>
                <p className="text-[12px] text-gray-500 leading-relaxed max-w-[220px]">
                  Watch your challenge move from government validation to academic research and deployment.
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

export default Citizens;
