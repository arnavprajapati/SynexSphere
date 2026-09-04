import { useEffect, useRef } from 'react';
import { gsap } from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';
import { Users, ShieldCheck, Cpu, Lightbulb, Handshake, Rocket } from 'lucide-react';

gsap.registerPlugin(ScrollTrigger);

const steps = [
  {
    id: 1,
    title: 'Citizen Reports',
    description:
      'Citizens and PRIs submit real-world problems with photos, GPS location, and supporting evidence through the portal or mobile app.',
    icon: Users,
    badge: 'OPEN TO ALL',
    accent: 'gov-blue',
  },
  {
    id: 2,
    title: 'Govt Validates',
    description:
      'District and state-level departments verify, categorize, and prioritize the submitted challenges based on urgency and impact potential.',
    icon: ShieldCheck,
    badge: '3-5 DAYS',
    accent: 'saffron',
  },
  {
    id: 3,
    title: 'AI Matches University',
    description:
      'Our AI engine analyzes the challenge and matches it with the most suitable university or research institution based on expertise and capacity.',
    icon: Cpu,
    badge: 'AI POWERED',
    accent: 'gov-blue',
  },
  {
    id: 4,
    title: 'University Builds',
    description:
      'Research teams form cross-disciplinary groups, develop proposals, build prototypes, and iterate on innovative solutions.',
    icon: Lightbulb,
    badge: '4-12 WEEKS',
    accent: 'saffron',
  },
  {
    id: 5,
    title: 'Industry Supports',
    description:
      'Industry partners provide funding, mentorship, infrastructure, and co-development support through CSR or strategic partnerships.',
    icon: Handshake,
    badge: 'OPTIONAL',
    accent: 'accent-green',
  },
  {
    id: 6,
    title: 'Solution Deployed',
    description:
      'Validated solutions are deployed on the ground. Impact is measured, documented, and successful models are scaled statewide.',
    icon: Rocket,
    badge: 'IMPACT MEASURED',
    accent: 'gov-blue',
  },
];

const accentMap = {
  'gov-blue': {
    border: 'border-l-gov-blue',
    numColor: 'text-gov-blue',
    iconBg: 'bg-gov-blue',
    badgeBg: 'bg-gov-blue/10',
    badgeText: 'text-gov-blue',
    dotBg: 'bg-gov-blue',
  },
  saffron: {
    border: 'border-l-saffron',
    numColor: 'text-saffron',
    iconBg: 'bg-saffron',
    badgeBg: 'bg-saffron/10',
    badgeText: 'text-saffron',
    dotBg: 'bg-saffron',
  },
  'accent-green': {
    border: 'border-l-accent-green',
    numColor: 'text-accent-green',
    iconBg: 'bg-accent-green',
    badgeBg: 'bg-accent-green/10',
    badgeText: 'text-accent-green',
    dotBg: 'bg-accent-green',
  },
};

const HowItWorks = () => {
  const sectionRef = useRef<HTMLElement>(null);
  const trackRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const section = sectionRef.current;
    const track = trackRef.current;
    if (!section || !track) return;

    const mm = gsap.matchMedia();

    mm.add('(min-width: 1024px)', () => {
      const getScrollDistance = () => {
        const trackHeight = track.scrollHeight;
        const windowHeight = window.innerHeight;
        // Exactly scroll until the last card is in view, then immediately unpin
        return Math.max(0, trackHeight - windowHeight + 80);
      };

      gsap.to(track, {
        y: () => -getScrollDistance(),
        ease: 'none',
        scrollTrigger: {
          trigger: section,
          start: 'top top',
          end: () => `+=${getScrollDistance()}`,
          pin: true,
          scrub: 0.5,
          anticipatePin: 1,
          invalidateOnRefresh: true,
        },
      });
    });

    return () => mm.revert();
  }, []);

  return (
    <section
      id="how-it-works"
      ref={sectionRef}
      className="bg-bg-light overflow-hidden"
    >
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-20 lg:py-0 lg:h-screen flex flex-col lg:flex-row gap-12 lg:gap-16 items-start">
        <div className="w-full lg:w-[40%] lg:pt-[15vh] flex-shrink-0">
          <span className="text-xs font-semibold uppercase tracking-[0.15em] text-gov-blue bg-gov-blue/10 px-3 py-1 rounded-full">
            How It Works
          </span>

          <h2 className="text-3xl md:text-[38px] font-extrabold text-text-dark leading-tight mt-5">
            A transparent, 6-step process from problem to solution
          </h2>

          <p className="text-gray-500 mt-5 leading-relaxed max-w-md text-[15px]">
            From citizen-reported problems to deployed solutions — ensuring 
            accountability, academic rigor, and measurable outcomes for 
            the people of Jharkhand.
          </p>

          <a
            href="#"
            className="mt-7 inline-flex items-center px-5 py-2.5 bg-gov-blue text-white rounded-[6px] text-sm font-semibold hover:bg-gov-blue-dark transition-colors cursor-pointer"
          >
            Learn More →
          </a>
        </div>

        <div className="w-full lg:w-[60%] relative">
          <div className="absolute left-[18px] top-0 bottom-0 w-[2px] bg-gray-200 hidden lg:block" />

          <div ref={trackRef} className="flex flex-col gap-5 lg:pt-[12vh] lg:pb-12">
            {steps.map((step) => {
              const Icon = step.icon;
              const colors = accentMap[step.accent as keyof typeof accentMap];

              return (
                <div key={step.id} className="relative flex items-start gap-5">
                  <div className="hidden lg:flex relative z-10 flex-shrink-0">
                    <div
                      className={`w-9 h-9 rounded-full flex items-center justify-center ring-4 ring-bg-light ${colors.dotBg}`}
                    >
                      <Icon className="w-4 h-4 text-white" />
                    </div>
                  </div>

                  <div
                    className={`flex-1 bg-white rounded-xl border border-gray-100 border-l-4 ${colors.border} p-6 md:p-7 relative shadow-sm hover:shadow-md transition-shadow`}
                  >
                    <div className="flex items-start justify-between mb-3">
                      <span className={`text-4xl md:text-5xl font-extrabold ${colors.numColor} opacity-20 leading-none select-none`}>
                        {String(step.id).padStart(2, '0')}
                      </span>
                      <span
                        className={`text-[10px] font-bold uppercase tracking-wider px-2.5 py-1 rounded-full ${colors.badgeBg} ${colors.badgeText}`}
                      >
                        {step.badge}
                      </span>
                    </div>

                    <div className="lg:hidden mb-2">
                      <div className={`w-8 h-8 rounded-full ${colors.dotBg} flex items-center justify-center`}>
                        <Icon className="w-4 h-4 text-white" />
                      </div>
                    </div>

                    <h3 className="text-lg font-bold text-text-dark mb-1.5">
                      {step.title}
                    </h3>

                    <p className="text-sm text-gray-500 leading-relaxed">
                      {step.description}
                    </p>
                  </div>
                </div>
              );
            })}
          </div>
        </div>
      </div>
    </section>
  );
};

export default HowItWorks;
