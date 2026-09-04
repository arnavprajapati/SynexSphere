import React from 'react';
import { Bell, Calendar, CheckCircle2, ArrowRight } from 'lucide-react';

const announcements = [
  {
    id: 1,
    tag: 'CALL FOR PROPOSALS',
    tagColor: 'bg-blue-50 text-gov-blue border-blue-200',
    title: 'High-precision Arsenic filtration systems required for Sahebganj water sources',
    dept: 'Dept. of Drinking Water & Sanitation',
    date: '03 Sep 2026',
  },
  {
    id: 2,
    tag: 'CSR PARTNERSHIP',
    tagColor: 'bg-amber-50 text-amber-800 border-amber-200',
    title: 'TATA Steel Foundation onboarded as innovation funding partner for Kolhan division',
    dept: 'Industry Collaboration Cell',
    date: '30 Aug 2026',
  },
  {
    id: 3,
    tag: 'ACADEMIC ALLIANCE',
    tagColor: 'bg-emerald-50 text-emerald-800 border-emerald-200',
    title: 'BIT Mesra and NIT Jamshedpur form joint research consortium for tribal diagnostics',
    dept: 'Higher & Technical Education',
    date: '27 Aug 2026',
  },
];

const updates = [
  {
    id: 1,
    title: 'BIT Mesra submitted pilot validation for Sahebganj water project',
    date: '02 Sep 2026',
    domain: 'Clean Water',
  },
  {
    id: 2,
    title: 'Solar microgrid prototype approved for 8 Latehar village clusters',
    date: '28 Aug 2026',
    domain: 'Renewable Energy',
  },
  {
    id: 3,
    title: 'Ranchi University crop prediction platform scaled to Dumka farmers',
    date: '25 Aug 2026',
    domain: 'Agriculture',
  },
  {
    id: 4,
    title: 'XLRI women digital literacy program inaugurated in Pakur district',
    date: '20 Aug 2026',
    domain: 'Education',
  },
];

export const NoticeBoard: React.FC = () => {
  return (
    <section className="bg-white py-14 md:py-18 border-t border-gray-200">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8">
          <div className="lg:col-span-7 flex flex-col">
            <div className="flex items-center justify-between mb-5">
              <div className="flex items-center gap-2">
                <Bell className="w-5 h-5 text-gov-blue" />
                <h3 className="text-lg font-bold text-gray-900">Official Bulletins & Notices</h3>
              </div>
              <span className="text-xs text-gov-blue font-medium hover:underline cursor-pointer">
                Archive →
              </span>
            </div>

            <div className="flex flex-col gap-3 flex-grow">
              {announcements.map((item) => (
                <div
                  key={item.id}
                  className="bg-bg-light rounded-xl border border-gray-200/80 p-4 hover:border-gov-blue/40 transition-all hover:bg-white hover:shadow-sm flex flex-col justify-between group cursor-pointer"
                >
                  <div className="flex items-start justify-between gap-3 mb-2">
                    <span className={`text-[10px] font-bold px-2 py-0.5 rounded border uppercase tracking-wider ${item.tagColor}`}>
                      {item.tag}
                    </span>
                    <span className="text-[11px] text-gray-400 flex items-center gap-1">
                      <Calendar className="w-3 h-3" />
                      {item.date}
                    </span>
                  </div>

                  <h4 className="text-sm font-semibold text-gray-900 group-hover:text-gov-blue transition-colors mb-2">
                    {item.title}
                  </h4>

                  <div className="flex items-center justify-between text-xs text-gray-500 pt-2 border-t border-gray-200/60">
                    <span>{item.dept}</span>
                    <span className="text-gov-blue font-medium inline-flex items-center gap-1 group-hover:translate-x-0.5 transition-transform">
                      Read Notice <ArrowRight className="w-3 h-3" />
                    </span>
                  </div>
                </div>
              ))}
            </div>
          </div>

          <div className="lg:col-span-5 flex flex-col">
            <div className="flex items-center justify-between mb-5">
              <div className="flex items-center gap-2">
                <CheckCircle2 className="w-5 h-5 text-accent-green" />
                <h3 className="text-lg font-bold text-gray-900">Recent Milestones</h3>
              </div>
              <span className="text-xs text-gray-400">Live Activity</span>
            </div>

            <div className="bg-bg-light rounded-xl border border-gray-200/80 p-5 flex flex-col justify-between flex-grow">
              <ul className="divide-y divide-gray-200/70">
                {updates.map((update, idx) => (
                  <li key={update.id} className={`flex items-start gap-3 ${idx === 0 ? 'pb-3.5' : idx === updates.length - 1 ? 'pt-3.5' : 'py-3.5'}`}>
                    <div className="w-2 h-2 rounded-full bg-accent-green mt-1.5 flex-shrink-0"></div>
                    <div className="flex-1 min-w-0">
                      <p className="text-xs md:text-sm font-medium text-gray-800 leading-snug">
                        {update.title}
                      </p>
                      <div className="flex items-center gap-3 mt-1 text-[11px] text-gray-400">
                        <span>{update.date}</span>
                        <span>•</span>
                        <span className="text-gov-blue/80 font-medium">{update.domain}</span>
                      </div>
                    </div>
                  </li>
                ))}
              </ul>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};
