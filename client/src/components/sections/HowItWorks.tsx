import { useEffect, useRef } from 'react';
import { gsap } from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';
import { Users, ShieldCheck, Cpu, Lightbulb, Handshake, Rocket, CheckCircle2, MapPin, Building, Sparkles, Wrench, Award } from 'lucide-react';

gsap.registerPlugin(ScrollTrigger);

const steps = [
  {
    id: 1,
    title: 'Citizen Reports',
    description:
      'Citizens and PRIs submit real-world societal problems with photos, GPS location, and supporting evidence through the mobile app or web portal.',
    icon: Users,
    badge: 'OPEN TO ALL',
    accent: 'gov-blue',
    tags: ['📍 GPS Geotagged', '📷 Photo/Video Evidence', '🔒 Aadhaar/OTP Verified'],
    preview: {
      icon: MapPin,
      title: 'Arsenic Contamination in Groundwater',
      meta: 'Reported by: Gram Panchayat Member • Sahebganj District',
      status: 'Verified Submission',
      statusColor: 'text-emerald-600 bg-emerald-50 border-emerald-200',
    },
  },
  {
    id: 2,
    title: 'Govt Validates & Triages',
    description:
      'District nodal officers and state departments verify, categorize, and prioritize the submitted challenges based on urgency and civic impact.',
    icon: ShieldCheck,
    badge: '3-5 DAYS SLA',
    accent: 'saffron',
    tags: ['🏛️ Nodal Office Review', '⚡ 48h SLA Triage', '📊 Impact Severity Score'],
    preview: {
      icon: Building,
      title: 'Dept: Drinking Water & Sanitation',
      meta: 'Severity Score: High • Target Beneficiaries: ~14,000 citizens',
      status: 'Triage Approved',
      statusColor: 'text-blue-600 bg-blue-50 border-blue-200',
    },
  },
  {
    id: 3,
    title: 'AI Matches University',
    description:
      'Our smart AI matching algorithm evaluates challenge specifications against academic research strengths, lab facilities, and faculty expertise.',
    icon: Cpu,
    badge: 'AI POWERED',
    accent: 'gov-blue',
    tags: ['🤖 NLP Problem Parsing', '🎯 Domain Pentagon Match', '🏫 NIRF/NAAC Ranked'],
    preview: {
      icon: Sparkles,
      title: 'Matched: BIT Mesra & NIT Jamshedpur',
      meta: 'AI Match Confidence: 98.4% • Water Filtration & Membrane Lab',
      status: 'Challenge Assigned',
      statusColor: 'text-purple-600 bg-purple-50 border-purple-200',
    },
  },
  {
    id: 4,
    title: 'University Builds Solutions',
    description:
      'Interdisciplinary student-faculty teams develop actionable proposals, engineer prototypes, conduct lab validation, and submit deployment roadmaps.',
    icon: Lightbulb,
    badge: '4-12 WEEKS',
    accent: 'saffron',
    tags: ['🔬 Student-Faculty Lab', '📐 Rapid Prototyping', '📋 Milestone Roadmaps'],
    preview: {
      icon: Wrench,
      title: 'Prototype: Solar Arsenic Adsorption Unit',
      meta: 'Lead PI: Dr. S. K. Roy • Milestones: 3/4 Completed • Efficiency: 99.4%',
      status: 'Prototype Ready',
      statusColor: 'text-amber-600 bg-amber-50 border-amber-200',
    },
  },
  {
    id: 5,
    title: 'Industry Mentors & Funds',
    description:
      'Corporate partners and startups provide CSR grants, technology mentorship, incubation infrastructure, and pilot testing support.',
    icon: Handshake,
    badge: 'CSR & FUNDING',
    accent: 'accent-green',
    tags: ['💼 CSR Fund Grants', '🤝 Corporate Mentorship', '📈 Real-time SROI Tracking'],
    preview: {
      icon: Award,
      title: 'CSR Partner: TATA Steel Foundation',
      meta: 'Co-Development Grant: ₹15.0 Lakhs • 2 Senior Tech Mentors Assigned',
      status: 'Co-Funded',
      statusColor: 'text-emerald-600 bg-emerald-50 border-emerald-200',
    },
  },
  {
    id: 6,
    title: 'Solution Deployed & Scaled',
    description:
      'Tested solutions are deployed on the ground in villages, monitored via IoT sensors, and scaled statewide across Jharkhand through government procurement.',
    icon: Rocket,
    badge: 'IMPACT MEASURED',
    accent: 'gov-blue',
    tags: ['🚀 Field Deployment', '📊 Live IoT Telemetry', '🏆 Citizen Feedback Loop'],
    preview: {
      icon: CheckCircle2,
      title: 'Field Deployment: 16 Village Hubs in Sahebganj',
      meta: 'Beneficiaries: 18,500+ Residents • Water Purity: 100% Safe Standard',
      status: 'Statewide Scaled',
      statusColor: 'text-teal-600 bg-teal-50 border-teal-200',
    },
  },
];

const accentMap = {
  'gov-blue': {
    border: 'border-l-gov-blue border-gov-blue/20',
    numColor: 'text-gov-blue',
    iconBg: 'bg-gov-blue',
    badgeBg: 'bg-gov-blue/10',
    badgeText: 'text-gov-blue',
    dotBg: 'bg-gov-blue',
  },
  saffron: {
    border: 'border-l-saffron border-saffron/20',
    numColor: 'text-saffron',
    iconBg: 'bg-saffron',
    badgeBg: 'bg-saffron/10',
    badgeText: 'text-saffron',
    dotBg: 'bg-saffron',
  },
  'accent-green': {
    border: 'border-l-accent-green border-accent-green/20',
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
        const lastCard = track.lastElementChild as HTMLElement;
        const windowHeight = window.innerHeight;
        if (lastCard) {
          const lastCardBottom = lastCard.offsetTop + lastCard.offsetHeight;
          return Math.max(0, lastCardBottom - (windowHeight - 24));
        }
        return Math.max(0, track.scrollHeight - windowHeight + 20);
      };

      const anim = gsap.to(track, {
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

      return () => {
        anim.scrollTrigger?.kill();
        anim.kill();
      };
    });

    // Refresh ScrollTrigger after component paints to get exact height
    const timer = setTimeout(() => {
      ScrollTrigger.refresh();
    }, 200);

    return () => {
      clearTimeout(timer);
      mm.revert();
    };
  }, []);

  return (
    <section
      id="how-it-works"
      ref={sectionRef}
      className="bg-[#f8fafc] overflow-hidden"
    >
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-16 lg:py-0 lg:h-screen flex flex-col lg:flex-row gap-12 lg:gap-16 items-start">
        <div className="w-full lg:w-[38%] lg:pt-[12vh] flex-shrink-0">
          <span className="text-xs font-bold uppercase tracking-[0.15em] text-gov-blue bg-gov-blue/10 px-3.5 py-1.5 rounded-full inline-block">
            How It Works
          </span>

          <h2 className="text-3xl md:text-[38px] font-extrabold text-[#0f172a] leading-tight tracking-tight mt-5">
            A transparent, 6-step process from problem to solution
          </h2>

          <p className="text-gray-500 mt-5 leading-relaxed max-w-md text-sm md:text-[15px]">
            From citizen-reported problems to deployed solutions — ensuring 
            accountability, academic rigor, and measurable outcomes for 
            the people of Jharkhand.
          </p>

          <div className="mt-8 flex items-center gap-3">
            <a
              href="#challenges"
              className="inline-flex items-center px-6 py-3 bg-gov-blue text-white rounded-xl text-sm font-bold shadow-md hover:bg-gov-blue-dark transition-all cursor-pointer"
            >
              Explore Pipeline →
            </a>
          </div>
        </div>

        <div className="w-full lg:w-[62%] relative">
          <div ref={trackRef} className="flex flex-col gap-6 lg:pt-[8vh] lg:pb-6 relative">
            <div className="absolute left-[17px] top-[calc(8vh+18px)] bottom-12 w-[2px] bg-gray-200 hidden lg:block" />

            {steps.map((step) => {
              const Icon = step.icon;
              const PreviewIcon = step.preview.icon;
              const colors = accentMap[step.accent as keyof typeof accentMap];

              return (
                <div key={step.id} className="relative flex items-start gap-5">
                  <div className="hidden lg:flex relative z-10 flex-shrink-0">
                    <div
                      className={`w-9 h-9 rounded-full flex items-center justify-center ring-4 ring-[#f8fafc] ${colors.dotBg} shadow-sm`}
                    >
                      <Icon className="w-4 h-4 text-white" />
                    </div>
                  </div>

                  <div
                    className={`flex-1 bg-white rounded-2xl border-2 border-l-[6px] ${colors.border} p-6 md:p-7 relative shadow-sm hover:shadow-xl transition-all duration-300 group`}
                  >
                    <div className="flex items-start justify-between mb-3">
                      <div className="flex items-center gap-3">
                        <span className={`text-3xl md:text-4xl font-extrabold ${colors.numColor} opacity-25 leading-none select-none tracking-tight`}>
                          {String(step.id).padStart(2, '0')}
                        </span>
                        <h3 className="text-lg md:text-xl font-extrabold text-[#0f172a] tracking-tight">
                          {step.title}
                        </h3>
                      </div>
                      
                      <span
                        className={`text-[10px] font-extrabold uppercase tracking-wider px-3 py-1 rounded-full ${colors.badgeBg} ${colors.badgeText} shadow-xs`}
                      >
                        {step.badge}
                      </span>
                    </div>

                    <div className="lg:hidden mb-3">
                      <div className={`w-8 h-8 rounded-full ${colors.dotBg} flex items-center justify-center`}>
                        <Icon className="w-4 h-4 text-white" />
                      </div>
                    </div>

                    <p className="text-xs sm:text-sm text-gray-600 leading-relaxed mb-4">
                      {step.description}
                    </p>

                    <div className="flex flex-wrap gap-2 mb-4">
                      {step.tags.map((tag) => (
                        <span
                          key={tag}
                          className="inline-flex items-center text-[11px] font-semibold text-gray-600 bg-gray-50 border border-gray-200/80 px-2.5 py-1 rounded-lg"
                        >
                          {tag}
                        </span>
                      ))}
                    </div>

                    <div className="bg-[#f8fafc] border border-gray-100 rounded-xl p-3.5 flex flex-col sm:flex-row sm:items-center justify-between gap-3 group-hover:border-gray-200 transition-colors">
                      <div className="flex items-start sm:items-center gap-2.5">
                        <div className="w-7 h-7 rounded-lg bg-white border border-gray-200 flex items-center justify-center shrink-0 shadow-xs">
                          <PreviewIcon className="w-3.5 h-3.5 text-gray-700" />
                        </div>
                        <div>
                          <div className="text-xs font-bold text-[#0f172a] leading-tight">
                            {step.preview.title}
                          </div>
                          <div className="text-[11px] text-gray-500 mt-0.5">
                            {step.preview.meta}
                          </div>
                        </div>
                      </div>

                      <span
                        className={`inline-flex items-center self-start sm:self-auto text-[10px] font-bold px-2.5 py-1 rounded-full border shrink-0 ${step.preview.statusColor}`}
                      >
                        ● {step.preview.status}
                      </span>
                    </div>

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

