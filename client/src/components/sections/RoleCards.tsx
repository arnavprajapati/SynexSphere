import React from 'react';
import { Users, Building2, GraduationCap, Factory } from 'lucide-react';

const roles = [
  {
    title: 'Citizens & PRIs',
    description: 'Submit local problems with photos, location & evidence',
    icon: Users,
    cta: 'Register as Citizen →',
    borderColor: 'border-t-gov-blue',
    iconBg: 'bg-gov-blue/10',
    iconColor: 'text-gov-blue',
    ctaColor: 'text-gov-blue',
  },
  {
    title: 'Government Departments',
    description: 'Monitor challenges, evaluate proposals, track deployment',
    icon: Building2,
    cta: 'Department Login →',
    borderColor: 'border-t-saffron',
    iconBg: 'bg-saffron/10',
    iconColor: 'text-saffron',
    ctaColor: 'text-saffron',
  },
  {
    title: 'Universities & HEIs',
    description: 'Accept challenges, form research teams, submit proposals',
    icon: GraduationCap,
    cta: 'University Portal →',
    borderColor: 'border-t-accent-green',
    iconBg: 'bg-accent-green/10',
    iconColor: 'text-accent-green',
    ctaColor: 'text-accent-green',
  },
  {
    title: 'Industry & Startups',
    description: 'Fund, mentor, and co-develop solutions as CSR or partnership',
    icon: Factory,
    cta: 'Partner With Us →',
    borderColor: 'border-t-purple',
    iconBg: 'bg-purple/10',
    iconColor: 'text-purple',
    ctaColor: 'text-purple',
  },
];

const RoleCards: React.FC = () => {
  return (
    <section className="bg-bg-light py-16 md:py-20">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="text-center mb-12">
          <h2 className="text-3xl font-bold text-text-dark">Who Can Use This Platform?</h2>
          <div className="w-16 h-1 bg-saffron mx-auto mt-3 rounded-full"></div>
          <p className="text-gray-500 text-center mt-4 max-w-2xl mx-auto">
            A collaborative ecosystem bringing together citizens, government, academia, and industry to solve real-world challenges.
          </p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
          {roles.map((role) => {
            const Icon = role.icon;
            return (
              <div
                key={role.title}
                className={`bg-white rounded-lg shadow-sm hover:shadow-md transition-shadow duration-300 p-6 border-t-4 ${role.borderColor} flex flex-col h-full`}
              >
                <div className={`w-12 h-12 rounded-full flex items-center justify-center ${role.iconBg} mb-4`}>
                  <Icon className={`w-6 h-6 ${role.iconColor}`} />
                </div>
                <h3 className="text-lg font-bold text-gray-900 mb-2">{role.title}</h3>
                <p className="text-gray-600 text-sm mb-6 flex-grow">{role.description}</p>
                <a
                  href="#"
                  className={`text-sm font-semibold hover:underline inline-flex items-center ${role.ctaColor}`}
                >
                  {role.cta}
                </a>
              </div>
            );
          })}
        </div>
      </div>
    </section>
  );
};

export default RoleCards;
