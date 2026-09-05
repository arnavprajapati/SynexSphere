import React from 'react';
import { Radio } from 'lucide-react';

interface Bulletin {
  id: number;
  tag: string;
  headerBg: string;
  btnBg: string;
  btnHover: string;
  date: string;
  title: string;
  dept: string;
  link?: string;
}

const bulletins: Bulletin[] = [
  {
    id: 1,
    tag: 'CALL FOR PROPOSALS',
    headerBg: 'bg-[#2ba88a]',
    btnBg: 'bg-[#2ba88a]',
    btnHover: 'hover:bg-[#22876e]',
    date: '03 Sep 2026',
    title: 'High-precision Arsenic filtration systems required for Sahebganj water sources',
    dept: 'Dept. of Drinking Water & Sanitation, Govt. of Jharkhand',
  },
  {
    id: 2,
    tag: 'CSR PARTNERSHIP',
    headerBg: 'bg-[#f08519]',
    btnBg: 'bg-[#f08519]',
    btnHover: 'hover:bg-[#d97210]',
    date: '30 Aug 2026',
    title: 'TATA Steel Foundation onboarded as innovation funding partner for Kolhan division',
    dept: 'Industry & MSME Collaboration Cell',
  },
  {
    id: 3,
    tag: 'ACADEMIC ALLIANCE',
    headerBg: 'bg-[#1d63b8]',
    btnBg: 'bg-[#1d63b8]',
    btnHover: 'hover:bg-[#154e94]',
    date: '27 Aug 2026',
    title: 'BIT Mesra and NIT Jamshedpur form joint research consortium for tribal diagnostics',
    dept: 'Department of Higher & Technical Education',
  },
];

const milestones = [
  {
    id: 1,
    title: 'BIT Mesra submitted pilot validation for Sahebganj water project',
    domain: 'Clean Water & Sanitation',
    date: '02 Sep 2026',
    meta: '• Dr. S. K. Roy (PI)',
    icon: (
      <svg className="w-9 h-9 shrink-0" viewBox="0 0 36 36" fill="none">
        <rect x="6" y="14" width="14" height="6" rx="2" fill="#64748b" />
        <path d="M12 14 V8 H18 V14" fill="#94a3b8" />
        <rect x="10" y="6" width="10" height="3" rx="1.5" fill="#475569" />
        <path d="M20 16 H24 Q26 16 26 19 V22 H22 V19 Q22 18 20 18 Z" fill="#64748b" />
        <path d="M23 23 Q24 25 24 27 Q24 28 23 28 Q22 28 22 27 Z" fill="#0284c7" />
        <circle cx="27" cy="27" r="7" fill="#10b981" />
        <path d="M24 27 L26 29 L30 25" stroke="#ffffff" strokeWidth="1.6" strokeLinecap="round" strokeLinejoin="round" />
      </svg>
    ),
  },
  {
    id: 2,
    title: 'Solar microgrid prototype approved for 8 Latehar village clusters',
    domain: 'Renewable Energy',
    date: '28 Aug 2026',
    meta: '• Ranchi • Ranchi Science & Tech Lab',
    icon: (
      <svg className="w-9 h-9 shrink-0" viewBox="0 0 36 36" fill="none">
        <circle cx="18" cy="11" r="4.5" fill="#f59e0b" />
        <path d="M18 3 V5 M18 17 V19 M10 11 H12 M24 11 H26 M12.5 5.5 L14 7 M22 15 L23.5 16.5 M12.5 16.5 L14 15 M22 7 L23.5 5.5" stroke="#f59e0b" strokeWidth="1.5" strokeLinecap="round" />
        <polygon points="8,30 28,30 25,20 11,20" fill="#0284c7" stroke="#1e293b" strokeWidth="1.2" />
        <line x1="18" y1="20" x2="18" y2="30" stroke="#ffffff" strokeWidth="1.2" />
        <line x1="9.5" y1="25" x2="26.5" y2="25" stroke="#ffffff" strokeWidth="1.2" />
        <line x1="18" y1="30" x2="18" y2="34" stroke="#475569" strokeWidth="2" strokeLinecap="round" />
        <line x1="14" y1="34" x2="22" y2="34" stroke="#475569" strokeWidth="2" strokeLinecap="round" />
      </svg>
    ),
  },
  {
    id: 3,
    title: 'Ranchi University crop prediction platform scaled to Dumka farmers',
    domain: 'Smart Agriculture',
    date: '25 Aug 2026',
    meta: '• Faculty • Faculty of Agri-Informatics',
    icon: (
      <svg className="w-9 h-9 shrink-0" viewBox="0 0 36 36" fill="none">
        <path d="M10 16 H20 V22 H8 V18 Z" fill="#0284c7" />
        <path d="M14 11 H19 V16 H14 Z" fill="#38bdf8" />
        <rect x="20" y="18" width="8" height="5" rx="1" fill="#0284c7" />
        <path d="M25 14 V18" stroke="#334155" strokeWidth="1.5" />
        <circle cx="26" cy="13" r="1.5" fill="#f59e0b" />
        <circle cx="12" cy="25" r="6.5" fill="#334155" stroke="#64748b" strokeWidth="1.8" />
        <circle cx="12" cy="25" r="2.8" fill="#cbd5e1" />
        <circle cx="26" cy="26" r="4.5" fill="#334155" stroke="#64748b" strokeWidth="1.5" />
        <circle cx="26" cy="26" r="2" fill="#cbd5e1" />
      </svg>
    ),
  },
  {
    id: 4,
    title: 'XLRI women digital literacy program inaugurated in Pakur district',
    domain: 'Social Skilling & Tech',
    date: '20 Aug 2026',
    meta: '• XLRI • XLRI Social Innovation Lab',
    icon: (
      <svg className="w-9 h-9 shrink-0" viewBox="0 0 36 36" fill="none">
        <circle cx="18" cy="12" r="7.5" fill="#1e293b" />
        <path d="M12 12 C12 7 24 7 24 12 C24 17 22 20 22 20 L14 20 C14 20 12 17 12 12 Z" fill="#1e293b" />
        <circle cx="18" cy="13" r="5" fill="#fcd34d" />
        <path d="M11 31 C11 25 14 23 18 23 C22 23 25 25 25 31 Z" fill="#0d9488" />
        <rect x="12" y="27" width="12" height="6" rx="1" fill="#e2e8f0" stroke="#334155" strokeWidth="1" />
        <polygon points="10,33 26,33 24,31 12,31" fill="#94a3b8" />
      </svg>
    ),
  },
];

export const NoticeBoard: React.FC = () => {
  return (
    <section className="bg-[#f8fafc] py-16 md:py-20 border-t border-gray-200/70 relative">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        
        <div className="mb-14">
          <div className="flex items-center justify-between mb-6">
            <div>
              <h2 className="text-2xl sm:text-3xl font-extrabold text-[#0f172a] tracking-tight">
                Official Bulletins &amp; Notices
              </h2>
              <p className="text-xs sm:text-sm text-gray-500 mt-1">
                Government circulars, grants &amp; tenders
              </p>
            </div>

            <a
              href="#archive"
              className="text-sm font-semibold text-[#0284c7] hover:underline cursor-pointer"
            >
              Archive
            </a>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
            {bulletins.map((item) => (
              <div
                key={item.id}
                className="bg-white rounded-2xl border border-gray-200/90 shadow-sm hover:shadow-md transition-shadow overflow-hidden flex flex-col justify-between"
              >
                <div className={`${item.headerBg} py-3 px-4 text-center font-bold text-xs sm:text-sm text-white uppercase tracking-wider`}>
                  {item.tag}
                </div>

                <div className="p-6 flex flex-col justify-between flex-grow">
                  <div>
                    <span className="text-xs font-semibold text-gray-500 block mb-2">
                      {item.date}
                    </span>
                    <h3 className="font-extrabold text-[#0f172a] text-base leading-snug mb-3">
                      {item.title}
                    </h3>
                    <p className="text-xs text-gray-500 leading-relaxed mb-6">
                      {item.dept}
                    </p>
                  </div>

                  <button
                    className={`w-full py-2.5 rounded-lg text-white font-bold text-xs sm:text-sm ${item.btnBg} ${item.btnHover} transition-colors cursor-pointer text-center shadow-xs`}
                  >
                    Read Circular
                  </button>
                </div>
              </div>
            ))}
          </div>
        </div>

        <div>
          <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4 mb-4">
            <div>
              <h2 className="text-2xl sm:text-3xl font-extrabold text-[#0f172a] tracking-tight">
                Recent Milestones
              </h2>
              <p className="text-xs sm:text-sm text-gray-500 mt-1">
                Live problem resolution feed
              </p>
              <div className="inline-flex items-center gap-1.5 text-xs font-bold text-[#0284c7] mt-2">
                <Radio className="w-3.5 h-3.5 animate-pulse" />
                <span>Live Feed</span>
              </div>
            </div>

            <div className="bg-white border border-gray-200/90 rounded-xl px-4 py-2.5 shadow-xs text-left sm:text-right self-start sm:self-auto">
              <div className="font-extrabold text-xs sm:text-sm text-[#0f172a]">
                12 Solutions deployed this quarter
              </div>
              <div className="text-xs font-medium text-gray-500">
                100% On-Chain Tracked
              </div>
            </div>
          </div>

          <div className="bg-transparent divide-y divide-gray-200/70">
            {milestones.map((item) => (
              <div
                key={item.id}
                className="py-4.5 flex flex-col md:flex-row md:items-center justify-between gap-3 hover:bg-white/60 transition-colors px-2 rounded-xl"
              >
                <div className="flex items-start md:items-center gap-3.5 flex-1 min-w-0">
                  {item.icon}
                  <div className="min-w-0">
                    <h4 className="font-extrabold text-sm md:text-[15px] text-[#0f172a] leading-snug">
                      {item.title}
                    </h4>
                    <span className="text-xs text-gray-500 font-medium block mt-0.5">
                      {item.domain}
                    </span>
                  </div>
                </div>

                <div className="flex items-center gap-4 text-xs text-gray-600 font-medium pl-12 md:pl-0 shrink-0">
                  <span>{item.date}</span>
                  <span>{item.meta}</span>
                </div>
              </div>
            ))}
          </div>
        </div>

      </div>
    </section>
  );
};

