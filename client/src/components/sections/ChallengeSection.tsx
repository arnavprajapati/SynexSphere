import React, { useState } from 'react';
import { categories, challenges } from '../../data/challenges';
import { 
  MapPin, 
  Droplets, 
  HeartPulse, 
  Sprout, 
  Zap, 
  BookOpen, 
  Globe, 
  Layers
} from 'lucide-react';

const categoryConfig: Record<string, { icon: React.ElementType; iconBg: string }> = {
  Water: { icon: Droplets, iconBg: 'bg-[#0284c7]' },
  Healthcare: { icon: HeartPulse, iconBg: 'bg-[#ef4444]' },
  Agriculture: { icon: Sprout, iconBg: 'bg-[#16a34a]' },
  Energy: { icon: Zap, iconBg: 'bg-[#f59e0b]' },
  Education: { icon: BookOpen, iconBg: 'bg-[#7c3aed]' },
  Environment: { icon: Globe, iconBg: 'bg-[#0d9488]' },
};

export const ChallengeSection: React.FC = () => {
  const [activeCategory, setActiveCategory] = useState<string>('All');

  const filteredChallenges =
    activeCategory === 'All'
      ? challenges
      : challenges.filter((c) => c.category === activeCategory);

  const getStatusBadge = (status: string) => {
    switch (status) {
      case 'OPEN':
        return (
          <span className="inline-flex items-center px-3 py-1 rounded-full text-[11px] font-extrabold uppercase tracking-wide bg-[#e0f2fe] text-[#0369a1] border border-[#bae6fd]">
            OPEN FOR SOLUTION
          </span>
        );
      case 'IN PROGRESS':
        return (
          <span className="inline-flex items-center px-3 py-1 rounded-full text-[11px] font-extrabold uppercase tracking-wide bg-[#fef3c7] text-[#92400e] border border-[#fde68a]">
            IN PROGRESS
          </span>
        );
      case 'RESOLVED':
        return (
          <span className="inline-flex items-center px-3 py-1 rounded-full text-[11px] font-extrabold uppercase tracking-wide bg-[#15803d] text-white">
            RESOLVED &amp; DEPLOYED
          </span>
        );
      default:
        return null;
    }
  };

  return (
    <section id="challenges" className="bg-[#f8fafc] pt-8 pb-16 md:pt-10 md:pb-20 relative overflow-hidden">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
        
        <div className="text-center mb-8">
          <h2 className="text-2xl sm:text-3xl md:text-4xl font-extrabold text-[#0f172a] tracking-tight">
            Explore Challenges by Domain
          </h2>
          <p className="text-gray-500 text-xs sm:text-sm mt-2 max-w-2xl mx-auto">
            Discover real-world societal problems submitted across Jharkhand districts
          </p>
        </div>

        <div className="flex flex-wrap justify-center gap-2 mb-10 max-w-5xl mx-auto">
          {categories.map((category) => {
            const count = category === 'All' 
              ? challenges.length 
              : challenges.filter(c => c.category === category).length;

            return (
              <button
                key={category}
                onClick={() => setActiveCategory(category)}
                className={`inline-flex items-center gap-2 px-4 py-2 rounded-xl text-xs md:text-sm font-bold transition-all duration-200 cursor-pointer ${
                  activeCategory === category
                    ? 'bg-gov-blue text-white shadow-md'
                    : 'bg-white text-gray-700 border border-gray-200 hover:bg-gray-50 hover:text-gov-blue'
                }`}
              >
                <span>{category}</span>
                <span className={`text-[10px] px-1.5 py-0.2 rounded-full ${
                  activeCategory === category ? 'bg-white/20 text-white' : 'bg-gray-100 text-gray-500'
                }`}>
                  {count}
                </span>
              </button>
            );
          })}
        </div>

        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6">
          {filteredChallenges.map((challenge) => {
            const config = categoryConfig[challenge.category] || { icon: Layers, iconBg: 'bg-gov-blue' };
            const Icon = config.icon;

            return (
              <div
                key={challenge.id}
                className="bg-white rounded-2xl border border-gray-200/90 shadow-sm hover:shadow-lg hover:border-gray-300 transition-all duration-300 p-6 flex flex-col justify-between"
              >
                <div>
                  <div className="flex items-center justify-between gap-3 mb-4">
                    <div className="flex items-center gap-2.5">
                      <div className={`w-8 h-8 rounded-lg ${config.iconBg} flex items-center justify-center text-white shadow-xs`}>
                        <Icon className="w-4 h-4" />
                      </div>
                      <span className="font-extrabold text-sm text-[#0f172a]">
                        {challenge.category}
                      </span>
                    </div>

                    <div>
                      {getStatusBadge(challenge.status)}
                    </div>
                  </div>

                  <h3 className="font-extrabold text-[#0f172a] text-base md:text-lg mb-3 leading-snug">
                    {challenge.title}
                  </h3>

                  <div className="flex items-center gap-2 text-xs text-gray-500 mb-2">
                    <MapPin className="w-3.5 h-3.5 text-gray-400 shrink-0" />
                    <span>{challenge.location}</span>
                    <span className="text-gray-400 ml-2 font-medium">Time: {challenge.submittedDaysAgo}d ago</span>
                  </div>

                  {challenge.assignedTo && (
                    <div className="text-xs text-gray-600 mb-1 leading-relaxed">
                      <span className="text-gray-500 font-semibold">Info:</span> Allocated Research HEI: <strong className="font-bold text-[#0f172a]">{challenge.assignedTo}</strong>
                    </div>
                  )}

                  {challenge.status === 'RESOLVED' && challenge.impactMetric && (
                    <div className="text-xs text-gray-600 mb-1 leading-relaxed">
                      <span className="text-gray-500 font-semibold">Outcome:</span> <span className="font-bold text-[#0f172a]">{challenge.impactMetric}</span>
                    </div>
                  )}
                </div>

                <div className="pt-4 mt-4 border-t border-gray-100 flex items-center justify-between">
                  <span className="text-xs font-mono font-medium text-gray-500">
                    REF: JH-CH-{String(challenge.id).padStart(3, '0')}
                  </span>
                  <a
                    href={`/challenges/${challenge.id}`}
                    className="bg-gov-blue hover:bg-gov-blue-dark text-white font-bold text-xs px-5 py-2 rounded-lg shadow-sm transition-colors cursor-pointer inline-flex items-center justify-center"
                  >
                    View Details
                  </a>
                </div>
              </div>
            );
          })}
        </div>

        <div className="text-center mt-12">
          <button className="bg-saffron hover:bg-saffron-hover text-white font-extrabold text-xs sm:text-sm px-8 py-3.5 rounded-lg shadow-md hover:shadow-lg uppercase tracking-wider transition-all cursor-pointer">
            EXPLORE ALL 1,240+ OPEN CHALLENGES
          </button>
        </div>
      </div>
    </section>
  );
};


