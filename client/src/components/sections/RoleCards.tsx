import React from 'react';
import { Link } from 'react-router-dom';
import OptimizedImage from '../common/OptimizedImage';

const roles = [
  {
    title: 'CITIZENS & PRIs',
    description: 'SUBMIT LOCAL PROBLEMS WITH PHOTOS, LOCATION & EVIDENCE.',
    cta: 'REGISTER AS CITIZEN →',
    link: '/citizens',
    image: 'https://publicproblem.in/wp-content/uploads/2026/04/img_5349-1.jpg',
    borderColor: 'border-[#10b981]',
    btnColor: 'bg-[#10b981] hover:bg-[#059669]',
    icon: (
      <svg className="w-9 h-9 shrink-0" viewBox="0 0 40 40" fill="none">
        <path d="M13 14 L23 10 L25 22 L15 18 Z" fill="#38bdf8" />
        <path d="M23 10 L25 22" stroke="#0284c7" strokeWidth="1.5" />
        <path d="M11 16 L13 14 L15 18 L13 20 Z" fill="#10b981" />
        <rect x="12" y="18" width="3" height="6" rx="1" fill="#334155" />
        <path d="M27 13 Q30 16 27 19" stroke="#f59e0b" strokeWidth="1.8" strokeLinecap="round" />
        <path d="M30 10 Q34 16 30 22" stroke="#f59e0b" strokeWidth="1.8" strokeLinecap="round" />
        <circle cx="10" cy="27" r="3" fill="#10b981" />
        <path d="M6 35 Q10 31 14 35" fill="#10b981" />
        <circle cx="18" cy="25" r="3.2" fill="#0284c7" />
        <path d="M13.5 33.5 Q18 29.5 22.5 33.5" fill="#0284c7" />
        <circle cx="26" cy="27" r="3" fill="#f59e0b" />
        <path d="M22 35 Q26 31 30 35" fill="#f59e0b" />
      </svg>
    ),
  },
  {
    title: 'GOVERNMENT DEPARTMENTS',
    description: 'MONITOR CHALLENGES, EVALUATE PROPOSALS, TRACK DEPLOYMENT.',
    cta: 'DEPARTMENT LOGIN →',
    link: '/government',
    image: 'https://aniportalimages.s3.amazonaws.com/media/details/FRcTUjTXMAEaAOX.jpg',
    borderColor: 'border-gov-blue',
    btnColor: 'bg-gov-blue hover:bg-gov-blue-dark',
    icon: (
      <svg className="w-9 h-9 shrink-0" viewBox="0 0 40 40" fill="none">
        <path d="M8 18 L20 10 L32 18 Z" fill="#0284c7" stroke="#1e293b" strokeWidth="1.5" />
        <circle cx="20" cy="14" r="2" fill="#fcd34d" />
        <rect x="7" y="18" width="26" height="3" fill="#38bdf8" stroke="#1e293b" strokeWidth="1.5" />
        <rect x="10" y="21" width="3" height="11" fill="#ffffff" stroke="#1e293b" strokeWidth="1.2" />
        <rect x="16" y="21" width="3" height="11" fill="#ffffff" stroke="#1e293b" strokeWidth="1.2" />
        <rect x="22" y="21" width="3" height="11" fill="#ffffff" stroke="#1e293b" strokeWidth="1.2" />
        <rect x="28" y="21" width="3" height="11" fill="#ffffff" stroke="#1e293b" strokeWidth="1.2" />
        <rect x="6" y="32" width="28" height="3" fill="#38bdf8" stroke="#1e293b" strokeWidth="1.5" />
        <rect x="27" y="8" width="2" height="4" rx="0.5" fill="#10b981" />
        <rect x="30" y="6" width="2" height="6" rx="0.5" fill="#10b981" />
        <rect x="33" y="4" width="2" height="8" rx="0.5" fill="#10b981" />
      </svg>
    ),
  },
  {
    title: 'UNIVERSITIES & HEIs',
    description: 'ACCEPT CHALLENGES, FORM RESEARCH TEAMS, SUBMIT PROPOSALS.',
    cta: 'UNIVERSITY PORTAL →',
    link: '/universities',
    image: 'https://www.lpu.in/blog/wp-content/uploads/2026/06/Why-Choose-B.Tech-CSE-Robotics-Artificial-Intelligence-at-LPU.jpg',
    borderColor: 'border-[#0d9488]',
    btnColor: 'bg-[#0d9488] hover:bg-[#0f766e]',
    icon: (
      <svg className="w-9 h-9 shrink-0" viewBox="0 0 40 40" fill="none">
        <polygon points="20,8 34,15 20,22 6,15" fill="#0d9488" stroke="#1e293b" strokeWidth="1.5" />
        <path d="M12,19 L12,24 Q20,28 28,24 L28,19" fill="#0f766e" stroke="#1e293b" strokeWidth="1.5" />
        <path d="M30,17 L34,26" stroke="#f59e0b" strokeWidth="1.5" strokeLinecap="round" />
        <circle cx="34" cy="27" r="1.5" fill="#f59e0b" />
        <circle cx="15" cy="30" r="5" fill="#ffffff" stroke="#0284c7" strokeWidth="2" strokeDasharray="3 2" />
        <circle cx="15" cy="30" r="2" fill="#0284c7" />
        <circle cx="25" cy="32" r="4" fill="#ffffff" stroke="#f97316" strokeWidth="2" strokeDasharray="2.5 1.5" />
        <circle cx="25" cy="32" r="1.5" fill="#f97316" />
      </svg>
    ),
  },
  {
    title: 'INDUSTRY & STARTUPS',
    description: 'FUND, MENTOR, AND CO-DEVELOP SOLUTIONS AS CSR OR PARTNERSHIP.',
    cta: 'PARTNER WITH US →',
    link: '/industry',
    image: 'https://images.unsplash.com/photo-1556761175-5973dc0f32e7?w=600&auto=format&fit=crop&q=80',
    borderColor: 'border-[#f59e0b]',
    btnColor: 'bg-[#f59e0b] hover:bg-[#d97706]',
    icon: (
      <svg className="w-9 h-9 shrink-0" viewBox="0 0 40 40" fill="none">
        <circle cx="20" cy="20" r="14" stroke="#cbd5e1" strokeWidth="1.2" strokeDasharray="3 3" />
        <circle cx="20" cy="6" r="2.5" fill="#f59e0b" />
        <circle cx="34" cy="20" r="2.5" fill="#10b981" />
        <circle cx="20" cy="34" r="2.5" fill="#0284c7" />
        <circle cx="6" cy="20" r="2.5" fill="#8b5cf6" />
        <line x1="20" y1="8.5" x2="20" y2="13" stroke="#64748b" strokeWidth="1.2" />
        <line x1="31.5" y1="20" x2="27" y2="20" stroke="#64748b" strokeWidth="1.2" />
        <line x1="20" y1="31.5" x2="20" y2="27" stroke="#64748b" strokeWidth="1.2" />
        <line x1="8.5" y1="20" x2="13" y2="20" stroke="#64748b" strokeWidth="1.2" />
        <circle cx="20" cy="20" r="8" fill="#fef3c7" stroke="#d97706" strokeWidth="1.5" />
        <path d="M16,19 L19,22 L21,20 L24,22" stroke="#1e293b" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round" />
        <path d="M17,23 L20,23" stroke="#1e293b" strokeWidth="1.2" strokeLinecap="round" />
      </svg>
    ),
  },
];

const RoleCards: React.FC = () => {
  return (
    <section className="bg-gradient-to-b from-[#f8fafc] to-white py-16 md:py-20 relative">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        
        <div className="text-center mb-12">
          <h2 className="text-2xl sm:text-3xl md:text-4xl font-extrabold text-[#111827] tracking-tight">
            Who Can Use This Platform?
          </h2>
          <div className="w-16 h-1 bg-[#ff6b00] mx-auto mt-3 rounded-full"></div>
          <p className="text-gray-500 text-xs sm:text-sm mt-3 max-w-2xl mx-auto leading-relaxed">
            A collaborative innovation platform uniting citizens, government, academia, and industry across Jharkhand.
          </p>
        </div>

        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6 xl:gap-7 items-stretch">
          {roles.map((role) => (
            <div
              key={role.title}
              className={`bg-white rounded-2xl border-2 ${role.borderColor} shadow-sm hover:shadow-xl transition-all duration-300 flex flex-col overflow-hidden group`}
            >
              <div className="p-3.5 pb-0">
                <div className="w-full h-40 sm:h-44 rounded-xl overflow-hidden shadow-inner bg-gray-100">
                  <OptimizedImage
                    src={role.image}
                    alt={role.title}
                    className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-500"
                    containerClassName="w-full h-full"
                  />
                </div>
              </div>

              <div className="p-5 flex flex-col flex-grow justify-between text-center">
                <div>
                  <div className="flex items-center justify-center gap-2.5 mb-3">
                    {role.icon}
                    <h3 className="font-extrabold text-sm sm:text-[15px] text-[#0f172a] tracking-tight text-left leading-tight">
                      {role.title}
                    </h3>
                  </div>

                  <p className="text-[12px] sm:text-[13px] font-semibold text-gray-600 leading-relaxed uppercase tracking-normal mb-5 px-1 min-h-[44px] flex items-center justify-center">
                    {role.description}
                  </p>
                </div>

                <Link
                  to={role.link}
                  className={`w-full ${role.btnColor} text-white font-extrabold text-xs sm:text-[13px] py-3 px-4 rounded-xl shadow-md hover:shadow-lg transition-all flex items-center justify-center gap-2 cursor-pointer uppercase tracking-wider`}
                >
                  {role.cta}
                </Link>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
};

export default RoleCards;

