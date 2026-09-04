import React, { useEffect, useRef } from 'react';
import { gsap } from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';

gsap.registerPlugin(ScrollTrigger);

interface StatItem {
  target: number;
  suffix?: string;
  prefix?: string;
  hasCommas?: boolean;
  label: string;
}

const stats: StatItem[] = [
  { target: 1240, suffix: '+', hasCommas: true, label: 'Problems Submitted' },
  { target: 18, label: 'Universities Registered' },
  { target: 45, suffix: '+', label: 'Industry Partners' },
  { target: 12, label: 'Solutions Deployed' },
];

const StatsBar: React.FC = () => {
  const sectionRef = useRef<HTMLElement>(null);
  const numberRefs = useRef<(HTMLSpanElement | null)[]>([]);

  useEffect(() => {
    const ctx = gsap.context(() => {
      stats.forEach((stat, index) => {
        const el = numberRefs.current[index];
        if (!el) return;

        const counter = { val: 0 };

        gsap.to(counter, {
          val: stat.target,
          duration: 2,
          ease: 'power2.out',
          scrollTrigger: {
            trigger: sectionRef.current,
            start: 'top 85%',
            toggleActions: 'play none none none',
            once: true,
          },
          onUpdate: () => {
            const current = Math.floor(counter.val);
            const formatted = stat.hasCommas
              ? current.toLocaleString('en-US')
              : current.toString();
            el.textContent = `${stat.prefix || ''}${formatted}${stat.suffix || ''}`;
          },
        });
      });
    }, sectionRef);

    return () => ctx.revert();
  }, []);

  return (
    <section ref={sectionRef} className="bg-gov-blue py-5 md:py-6">
      <div className="max-w-7xl mx-auto px-4 md:px-8">
        <div className="grid grid-cols-2 md:grid-cols-4 gap-6 md:gap-0">
          {stats.map((stat, i) => (
            <div
              key={stat.label}
              className={`text-center text-white ${
                i < stats.length - 1 ? 'md:border-r md:border-white/20' : ''
              }`}
            >
              <div className="text-2xl md:text-3xl font-extrabold tracking-tight">
                <span ref={(el) => { numberRefs.current[i] = el; }}>
                  0{stat.suffix || ''}
                </span>
              </div>
              <div className="text-xs md:text-[13px] mt-0.5 opacity-85">{stat.label}</div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
};

export default StatsBar;
