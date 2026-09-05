import React from 'react';
import OptimizedImage from '../common/OptimizedImage';

interface University {
  name: string;
  logo: string;
}

const universities: University[] = [
  {
    name: 'BIT Mesra',
    logo: 'https://upload.wikimedia.org/wikipedia/en/d/d2/Birla_Institute_of_Technology_Mesra.png?utm_source=en.wikipedia.org&utm_campaign=index&utm_content=original',
  },
  {
    name: 'NIT Jamshedpur',
    logo: 'https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcRsCSOBFsF568cMJwthjP5wacK5lN3bs9_jc1ehO6U_RioUUuKclBZizd0&s=10',
  },
  {
    name: 'IIT (ISM) Dhanbad',
    logo: 'https://upload.wikimedia.org/wikipedia/en/8/8e/IIT_%28ISM%29_Dhanbad_Logo.svg?utm_source=en.wikipedia.org&utm_campaign=index&utm_content=original',
  },
  {
    name: 'XLRI Jamshedpur',
    logo: 'https://media.licdn.com/dms/image/v2/D560BAQHZce1NOXgJTg/company-logo_200_200/company-logo_200_200/0/1711029674822?e=2147483647&v=beta&t=tW2w8utiYTFa54Cbl_ipIJ6jVS_YQlNCU1G6w05qOQU',
  },
  {
    name: 'Ranchi University',
    logo: 'https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcRGSqlucRcOi6L1kz7BM2n-zd-ZC6lK9e4iTg0qydM_B7IAXcrTANcs3_1s&s=10',
  },
];

const UniversityPartners: React.FC = () => {
  return (
    <section id="universities" className="bg-bg-light py-14 md:py-18">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="text-center mb-8">
          <h2 className="text-2xl md:text-3xl font-bold text-gray-900">
            Partner Universities
          </h2>
          <p className="text-gray-500 text-sm mt-2">
            Higher education & research institutions actively solving Jharkhand's challenges
          </p>
        </div>

        <div className="flex flex-wrap justify-center gap-4">
          {universities.map((uni) => (
            <div
              key={uni.name}
              className="bg-white rounded-xl border border-gray-200/80 shadow-sm px-5 py-3.5 flex items-center gap-3.5 hover:border-gov-blue/40 transition-colors"
            >
              <OptimizedImage
                src={uni.logo}
                alt={uni.name}
                className="w-8 h-8 object-contain"
                containerClassName="w-8 h-8 flex-shrink-0 flex items-center justify-center rounded-md"
              />
              <span className="font-semibold text-gray-800 text-sm whitespace-nowrap">
                {uni.name}
              </span>
            </div>
          ))}
        </div>

        <p className="text-gray-400 text-xs md:text-sm text-center mt-7">
          + 13 more universities
        </p>
      </div>
    </section>
  );
};

export default UniversityPartners;
