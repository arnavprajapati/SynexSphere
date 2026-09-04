import React, { useState } from 'react';
import { categories, challenges } from '../../data/challenges';
import { MapPin, Clock, Building, ArrowRight } from 'lucide-react';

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
          <span className="inline-flex items-center px-2.5 py-0.5 rounded-full text-xs font-medium bg-blue-50 text-blue-700 border border-blue-200">
            Open
          </span>
        );
      case 'IN PROGRESS':
        return (
          <span className="inline-flex items-center px-2.5 py-0.5 rounded-full text-xs font-medium bg-amber-50 text-amber-700 border border-amber-200">
            In Progress
          </span>
        );
      case 'RESOLVED':
        return (
          <span className="inline-flex items-center px-2.5 py-0.5 rounded-full text-xs font-medium bg-emerald-50 text-emerald-700 border border-emerald-200">
            Resolved
          </span>
        );
      default:
        return null;
    }
  };

  return (
    <section className="bg-bg-light py-14 md:py-18">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="text-center mb-8">
          <h2 className="text-2xl md:text-3xl font-bold text-gray-900">
            Explore Challenges by Domain
          </h2>
          <p className="text-gray-500 text-sm mt-2">
            Discover real-world societal problems submitted across Jharkhand districts
          </p>
        </div>

        <div className="flex flex-wrap justify-center gap-2 mb-8 max-w-4xl mx-auto">
          {categories.map((category) => (
            <button
              key={category}
              onClick={() => setActiveCategory(category)}
              className={`px-3.5 py-1.5 rounded-lg text-xs md:text-sm font-medium transition cursor-pointer ${
                activeCategory === category
                  ? 'bg-gov-blue text-white shadow-sm'
                  : 'bg-white text-gray-600 border border-gray-200 hover:bg-gray-50 hover:text-gray-900'
              }`}
            >
              {category}
            </button>
          ))}
        </div>

        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-5">
          {filteredChallenges.map((challenge) => (
            <div
              key={challenge.id}
              className="bg-white rounded-xl border border-gray-200/90 p-5 flex flex-col justify-between hover:border-gov-blue/50 hover:shadow-md transition-all duration-200 group"
            >
              <div>
                <div className="flex items-center justify-between gap-2 mb-3">
                  <span className="text-xs font-semibold uppercase tracking-wider text-gray-400">
                    {challenge.category}
                  </span>
                  {getStatusBadge(challenge.status)}
                </div>

                <h3 className="font-semibold text-gray-900 text-base md:text-lg line-clamp-2 mb-3 group-hover:text-gov-blue transition-colors">
                  {challenge.title}
                </h3>

                <div className="flex items-center gap-4 text-xs text-gray-500 mb-3">
                  <span className="flex items-center gap-1">
                    <MapPin className="w-3.5 h-3.5 text-gray-400" />
                    {challenge.location}
                  </span>
                  <span className="flex items-center gap-1">
                    <Clock className="w-3.5 h-3.5 text-gray-400" />
                    {challenge.submittedDaysAgo}d ago
                  </span>
                </div>

                {challenge.assignedTo && (
                  <div className="flex items-center gap-1.5 text-xs text-gov-blue bg-gov-blue/5 px-2.5 py-1.5 rounded-md mb-3">
                    <Building className="w-3.5 h-3.5" />
                    <span>Assigned to: <strong className="font-medium">{challenge.assignedTo}</strong></span>
                  </div>
                )}

                {challenge.status === 'RESOLVED' && challenge.impactMetric && (
                  <div className="inline-block text-xs font-medium text-emerald-700 bg-emerald-50 border border-emerald-200/60 px-2.5 py-1 rounded-md mb-3">
                    ✓ {challenge.impactMetric}
                  </div>
                )}
              </div>

              <div className="pt-3 border-t border-gray-100 mt-2 flex items-center justify-between">
                <span className="text-[11px] font-medium text-gray-400 tracking-wide font-mono">
                  REF: JH-CH-{String(challenge.id).padStart(3, '0')}
                </span>
                <a
                  href={`/challenges/${challenge.id}`}
                  className="text-xs font-semibold text-gov-blue hover:text-saffron flex items-center gap-1 transition-colors"
                >
                  View Details
                  <ArrowRight className="w-3.5 h-3.5" />
                </a>
              </div>
            </div>
          ))}
        </div>

        <div className="text-center mt-10">
          <button className="inline-flex items-center gap-2 bg-white border border-gray-300 text-gray-700 hover:bg-gray-50 rounded-lg px-6 py-2.5 text-sm font-medium shadow-sm transition cursor-pointer">
            View All Open Challenges
            <ArrowRight className="w-4 h-4 text-gray-400" />
          </button>
        </div>
      </div>
    </section>
  );
};
