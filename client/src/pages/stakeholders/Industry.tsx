import React, { useEffect } from 'react';
import { Link } from 'react-router-dom';
import Navbar from '../../components/layout/Navbar';
import Footer from '../../components/layout/Footer';
import OptimizedImage from '../../components/common/OptimizedImage';

export const Industry: React.FC = () => {
  useEffect(() => {
    window.scrollTo(0, 0);
  }, []);

  return (
    <div className="min-h-screen bg-white flex flex-col font-sans">
      <Navbar />

      <div className="relative w-full max-w-[1400px] mx-auto overflow-hidden bg-white">
        
        <section className="relative w-full bg-gradient-to-b from-[#f8fafc] via-[#f1f5f9] to-white text-[#111827] overflow-hidden pt-12 md:pt-16 pb-10 md:pb-14 px-4 sm:px-6 md:px-10 border-b border-gray-100">
          <div className="relative z-10 max-w-4xl mx-auto text-center flex flex-col items-center">
            <div className="flex items-center justify-center gap-3 mb-3.5">
              <div className="h-[1px] w-8 sm:w-16 bg-gray-300"></div>
              <span className="text-[11px] sm:text-xs md:text-sm uppercase tracking-[0.2em] font-bold text-gov-blue">
                INDUSTRY &amp; CSR INNOVATION
              </span>
              <div className="h-[1px] w-8 sm:w-16 bg-gray-300"></div>
            </div>

            <h1 className="text-3xl sm:text-4xl md:text-5xl lg:text-[52px] font-extrabold text-[#111827] tracking-tight leading-[1.15] mb-4">
              Invest in Innovation.<br />
              <span className="text-saffron">Fulfill Your CSR Goals.</span>
            </h1>

            <p className="text-gray-600 text-xs sm:text-sm md:text-base leading-relaxed max-w-2xl mx-auto mb-8 font-normal">
              Partner with universities and government to fund, mentor, and co-develop solutions that create measurable social impact across Jharkhand.
            </p>
            
            <div className="flex items-center justify-center gap-4 flex-wrap mb-10">
              <Link
                to="/signup"
                className="bg-saffron hover:bg-saffron-hover text-white font-bold text-xs sm:text-sm md:text-base px-7 py-3 rounded-xl shadow-md hover:shadow-lg transition-all flex items-center gap-2 cursor-pointer"
              >
                <span>Become a Partner</span>
                <span aria-hidden="true">&rarr;</span>
              </Link>
              <Link
                to="/#challenges"
                className="border-2 border-gray-300 hover:border-gray-400 bg-white hover:bg-gray-50 text-[#111827] font-bold text-xs sm:text-sm md:text-base px-7 py-3 rounded-xl shadow-xs transition-all flex items-center gap-2 cursor-pointer"
              >
                <span>Browse Challenges</span>
                <span aria-hidden="true">&rarr;</span>
              </Link>
            </div>
          </div>

          <div className="w-full max-w-[1320px] mx-auto rounded-2xl md:rounded-3xl overflow-hidden shadow-xl border border-gray-200/90 bg-white">
            <OptimizedImage
              src="https://res.cloudinary.com/dzz1wmydl/image/upload/v1788622074/industry-banner_edhqwy.png"
              alt="Industry Banner"
              priority={true}
              className="w-full h-[260px] sm:h-[340px] md:h-[400px] lg:h-[430px] object-cover object-bottom"
              containerClassName="w-full h-full"
            />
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

          <section className="max-w-6xl mx-auto mb-16">
            <h2 className="text-2xl md:text-3xl font-bold text-center text-[#111827] mb-2">
              What You Can Do
            </h2>
            <p className="text-center text-xs md:text-sm text-gray-500 mb-10">
              Drive public-private-academic collaboration with end-to-end transparency.
            </p>

            <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-8">
              
              <div className="flex flex-col items-center text-center">
                <div className="w-full h-44 sm:h-48 md:h-52 flex items-center justify-center mb-4">
                  <OptimizedImage
                    src="https://res.cloudinary.com/dzz1wmydl/image/upload/v1788620678/1_nnm9pz.png"
                    alt="Fund Projects"
                    className="w-full h-full object-contain"
                    containerClassName="w-full h-full flex items-center justify-center"
                  />
                </div>
                <h3 className="font-bold text-base md:text-lg text-[#111827] mb-2">
                  Fund Projects
                </h3>
                <p className="text-xs sm:text-sm text-gray-600 leading-relaxed max-w-[240px]">
                  Provide research grants and CSR funding to selected university innovation teams.
                </p>
              </div>

              <div className="flex flex-col items-center text-center">
                <div className="w-full h-44 sm:h-48 md:h-52 flex items-center justify-center mb-4">
                  <OptimizedImage
                    src="https://res.cloudinary.com/dzz1wmydl/image/upload/v1788620679/2_uptdrh.png"
                    alt="Mentor Teams"
                    className="w-full h-full object-contain"
                    containerClassName="w-full h-full flex items-center justify-center"
                  />
                </div>
                <h3 className="font-bold text-base md:text-lg text-[#111827] mb-2">
                  Mentor Teams
                </h3>
                <p className="text-xs sm:text-sm text-gray-600 leading-relaxed max-w-[240px]">
                  Assign industry experts to guide student teams with technical &amp; domain expertise.
                </p>
              </div>

              <div className="flex flex-col items-center text-center">
                <div className="w-full h-44 sm:h-48 md:h-52 flex items-center justify-center mb-4">
                  <OptimizedImage
                    src="https://res.cloudinary.com/dzz1wmydl/image/upload/v1788620681/3_xofryf.png"
                    alt="Co-develop Solutions"
                    className="w-full h-full object-contain"
                    containerClassName="w-full h-full flex items-center justify-center"
                  />
                </div>
                <h3 className="font-bold text-base md:text-lg text-[#111827] mb-2">
                  Co-develop Solutions
                </h3>
                <p className="text-xs sm:text-sm text-gray-600 leading-relaxed max-w-[240px]">
                  Provide technology, APIs, hardware, and prototyping infrastructure to accelerate development.
                </p>
              </div>

              <div className="flex flex-col items-center text-center">
                <div className="w-full h-44 sm:h-48 md:h-52 flex items-center justify-center mb-4">
                  <OptimizedImage
                    src="https://res.cloudinary.com/dzz1wmydl/image/upload/v1788620682/4_chyeml.png"
                    alt="Track CSR Impact"
                    className="w-full h-full object-contain"
                    containerClassName="w-full h-full flex items-center justify-center"
                  />
                </div>
                <h3 className="font-bold text-base md:text-lg text-[#111827] mb-2">
                  Track CSR Impact
                </h3>
                <p className="text-xs sm:text-sm text-gray-600 leading-relaxed max-w-[240px]">
                  Get certified compliance reports with verified social ROI for your CSR portfolio.
                </p>
              </div>

            </div>
          </section>

          <section className="max-w-6xl mx-auto pt-6">
            <h2 className="text-2xl md:text-3xl font-bold text-center text-[#111827] mb-2">
              How to Get Started
            </h2>
            <p className="text-center text-xs md:text-sm text-gray-500 mb-12">
              Simple 3-step process to begin partnering and funding societal solutions.
            </p>

            <div className="grid grid-cols-1 md:grid-cols-3 gap-8 relative">
              
              <div className="flex flex-col relative">
                <div className="flex items-center justify-center relative mb-6">
                  <div className="hidden md:flex items-center absolute right-[calc(50%+18px)] top-1/2 w-10 sm:w-14 md:w-16 h-[2px] -translate-y-1/2 z-0">
                    <div className="w-full h-[2px] bg-gradient-to-r from-transparent to-gov-blue" />
                    <svg 
                      className="w-3.5 h-3.5 text-gov-blue -ml-1 shrink-0" 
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

                  <div className="hidden md:flex items-center absolute left-[calc(50%+18px)] top-1/2 w-[calc(100%+2rem-36px)] h-[2px] -translate-y-1/2 z-0">
                    <div className="w-full h-[2px] bg-gov-blue" />
                    <svg 
                      className="w-4 h-4 text-gov-blue -ml-2 shrink-0" 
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

                  <div className="w-9 h-9 rounded-full bg-white border-2 border-gov-blue text-gov-blue font-bold text-sm flex items-center justify-center shadow-xs shrink-0 relative z-10">
                    01
                  </div>
                </div>

                <div className="flex items-center gap-4 sm:gap-5">
                  <div className="w-28 sm:w-32 md:w-36 h-28 sm:h-32 md:h-36 flex items-center justify-center shrink-0">
                    <OptimizedImage
                      src="https://res.cloudinary.com/dzz1wmydl/image/upload/v1788620677/5_hfyscm.png"
                      alt="Register Organization"
                      className="w-full h-full object-contain"
                      containerClassName="w-full h-full flex items-center justify-center"
                    />
                  </div>
                  <div className="text-left flex-1 min-w-0">
                    <h3 className="font-bold text-base md:text-lg text-[#111827] mb-1.5 leading-snug">
                      Register Organization
                    </h3>
                    <p className="text-xs sm:text-sm text-gray-600 leading-relaxed">
                      Sign up as an Industry, MSME, Startup, or CSR foundation with corporate details.
                    </p>
                  </div>
                </div>
              </div>

              <div className="flex flex-col relative">
                <div className="flex items-center justify-center relative mb-6">
                  <div className="hidden md:flex items-center absolute left-[calc(50%+18px)] top-1/2 w-[calc(100%+2rem-36px)] h-[2px] -translate-y-1/2 z-0">
                    <div className="w-full h-[2px] bg-saffron" />
                    <svg 
                      className="w-4 h-4 text-saffron -ml-2 shrink-0" 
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

                  <div className="w-9 h-9 rounded-full bg-white border-2 border-saffron text-saffron font-bold text-sm flex items-center justify-center shadow-xs shrink-0 relative z-10">
                    02
                  </div>
                </div>

                <div className="flex items-center gap-4 sm:gap-5">
                  <div className="w-28 sm:w-32 md:w-36 h-28 sm:h-32 md:h-36 flex items-center justify-center shrink-0">
                    <OptimizedImage
                      src="https://res.cloudinary.com/dzz1wmydl/image/upload/v1788620678/6_ecikr2.png"
                      alt="Browse Open Challenges"
                      className="w-full h-full object-contain"
                      containerClassName="w-full h-full flex items-center justify-center"
                    />
                  </div>
                  <div className="text-left flex-1 min-w-0">
                    <h3 className="font-bold text-base md:text-lg text-[#111827] mb-1.5 leading-snug">
                      Browse Open Challenges
                    </h3>
                    <p className="text-xs sm:text-sm text-gray-600 leading-relaxed">
                      Filter verified challenges matching your focus areas: sustainability, healthcare, tech, or skilling.
                    </p>
                  </div>
                </div>
              </div>

              <div className="flex flex-col relative">
                <div className="flex items-center justify-center relative mb-6">
                  <div className="w-9 h-9 rounded-full bg-white border-2 border-gov-blue text-gov-blue font-bold text-sm flex items-center justify-center shadow-xs shrink-0 relative z-10">
                    03
                  </div>

                  <div className="hidden md:flex items-center absolute left-[calc(50%+18px)] top-1/2 -translate-y-1/2 z-0 pl-1">
                    <div className="w-6 sm:w-8 h-[2px] bg-gov-blue" />
                    <svg 
                      className="w-3.5 h-3.5 text-gov-blue -ml-1 shrink-0" 
                      viewBox="0 0 16 16" 
                      fill="none" 
                      stroke="currentColor" 
                      strokeWidth="2.5" 
                      strokeLinecap="round" 
                      strokeLinejoin="round" 
                    >
                      <path d="M5 3 L11 8 L5 13" />
                    </svg>
                    <span className="ml-1.5 inline-flex items-center px-2 py-0.5 rounded-full text-[11px] font-bold bg-saffron/10 text-saffron border border-saffron/30 shadow-xs whitespace-nowrap">
                      Solved / Proceed
                    </span>
                  </div>
                </div>

                <div className="flex items-center gap-4 sm:gap-5">
                  <div className="w-28 sm:w-32 md:w-36 h-28 sm:h-32 md:h-36 flex items-center justify-center shrink-0">
                    <OptimizedImage
                      src="https://res.cloudinary.com/dzz1wmydl/image/upload/v1788620678/7_isfqck.png"
                      alt="Fund, Mentor or Co-Develop"
                      className="w-full h-full object-contain"
                      containerClassName="w-full h-full flex items-center justify-center"
                    />
                  </div>
                  <div className="text-left flex-1 min-w-0">
                    <h3 className="font-bold text-base md:text-lg text-[#111827] mb-1.5 leading-snug">
                      Fund, Mentor or Co-Develop
                    </h3>
                    <p className="text-xs sm:text-sm text-gray-600 leading-relaxed">
                      Select project proposals, assign corporate mentors, and track real-time social return on investment.
                    </p>
                  </div>
                </div>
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
