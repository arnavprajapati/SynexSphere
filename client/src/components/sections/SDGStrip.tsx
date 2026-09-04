import React from 'react';

const sdgs = [
  { id: 3, name: 'Good Health & Well-being', bg: 'bg-[#4C9F38]' },
  { id: 4, name: 'Quality Education', bg: 'bg-[#C5192D]' },
  { id: 6, name: 'Clean Water & Sanitation', bg: 'bg-[#26BDE2]' },
  { id: 11, name: 'Sustainable Cities', bg: 'bg-[#FD9D24]' },
  { id: 17, name: 'Partnerships for Goals', bg: 'bg-[#19486A]' },
];

const SDGStrip: React.FC = () => {
  return (
    <section className="bg-white py-14 md:py-18">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="text-center mb-8">
          <h2 className="text-2xl md:text-3xl font-bold text-gray-900">
            Contributing to UN Sustainable Development Goals
          </h2>
          <p className="text-gray-500 text-sm mt-2">
            Our platform directly contributes to achieving these global goals
          </p>
        </div>

        <div className="flex flex-wrap justify-center gap-4 md:gap-5">
          {sdgs.map((sdg) => (
            <div
              key={sdg.id}
              className={`rounded-xl p-5 w-36 md:w-44 text-center text-white flex flex-col items-center justify-center gap-2 ${sdg.bg} shadow-sm select-none`}
            >
              <span className="text-3xl md:text-4xl font-extrabold opacity-95 leading-none">
                {sdg.id}
              </span>
              <span className="text-xs md:text-sm font-semibold leading-tight">
                {sdg.name}
              </span>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
};

export default SDGStrip;
