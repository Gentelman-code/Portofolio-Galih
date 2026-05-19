import { useEffect, useRef } from 'react';
import gsap from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';
import { Briefcase, GraduationCap } from 'lucide-react';
import { SEOHelmet } from '../components/SEOHelmet';
import { SectionHeading } from '../components/SectionHeading';
import { LiquidGlassCard } from '../components/LiquidGlassCard';
import { useSplitText } from '../hooks/useSplitText';
import { useScrollReveal } from '../hooks/useScrollReveal';
import { useReducedMotion } from '../hooks/useReducedMotion';
import { experiences, education } from '../data/experience';

gsap.registerPlugin(ScrollTrigger);

function ExperienceHero() {
  const titleRef = useSplitText<HTMLHeadingElement>({
    type: 'words',
    triggerOnScroll: true,
    y: 50,
    stagger: 0.04,
  });

  return (
    <section className="section-padding pt-32 lg:pt-40 pb-16 bg-black">
      <div className="max-w-6xl mx-auto">
        <span className="font-mono text-xs text-gold tracking-[0.2em] uppercase block mb-4">
          Career
        </span>
        <h1
          ref={titleRef}
          className="font-display text-4xl sm:text-5xl lg:text-6xl text-white leading-[1.05] mb-6"
        >
          Experience
        </h1>
        <p className="font-body text-gray text-lg max-w-2xl leading-relaxed">
          Over 2 years of professional experience working with brands, agencies, and startups to create impactful visual experiences.
        </p>
      </div>
    </section>
  );
}

function TimelineSection() {
  const lineRef = useRef<HTMLDivElement>(null);
  const itemsRef = useRef<HTMLDivElement>(null);
  const prefersReduced = useReducedMotion();

  useEffect(() => {
    if (prefersReduced || !lineRef.current || !itemsRef.current) return;

    const ctx = gsap.context(() => {
      gsap.fromTo(
        lineRef.current,
        { scaleY: 0 },
        {
          scaleY: 1,
          ease: 'none',
          scrollTrigger: {
            trigger: itemsRef.current,
            start: 'top 80%',
            end: 'bottom 50%',
            scrub: true,
          },
        }
      );

      const items = itemsRef.current!.querySelectorAll('.timeline-item');
      items.forEach((item, i) => {
        const xOffset = i % 2 === 0 ? -40 : 40;
        gsap.from(item, {
          x: xOffset,
          opacity: 0,
          duration: 0.8,
          ease: 'power3.out',
          scrollTrigger: {
            trigger: item,
            start: 'top 85%',
            toggleActions: 'play none none none',
          },
        });
      });
    });

    return () => ctx.revert();
  }, [prefersReduced]);

  return (
    <section className="section-padding py-16 lg:py-24 bg-black-surface">
      <div className="max-w-4xl mx-auto">
        <SectionHeading
          number="01"
          title="Work Experience"
        />
        <div ref={itemsRef} className="relative">
          <div
            ref={lineRef}
            className="absolute left-4 lg:left-1/2 top-0 bottom-0 w-px bg-gradient-to-b from-gold via-gold/50 to-transparent origin-top"
            style={{ transform: prefersReduced ? 'scaleY(1)' : 'scaleY(0)' }}
          />
          <div className="space-y-12">
            {experiences.map((exp, i) => (
              <div
                key={exp.id}
                className={`timeline-item relative pl-12 lg:pl-0 ${
                  i % 2 === 0 ? 'lg:pr-[52%] lg:text-right' : 'lg:pl-[52%] lg:text-left'
                }`}
              >
                <div className="absolute left-2 lg:left-1/2 top-2 w-5 h-5 rounded-full bg-gold border-4 border-black -translate-x-1/2 z-10" />
                <LiquidGlassCard className="p-6">
                  <div className={`flex items-center gap-3 mb-3 ${i % 2 === 0 ? 'lg:flex-row-reverse' : ''}`}>
                    <Briefcase size={18} className="text-gold flex-shrink-0" />
                    <span className="font-mono text-xs text-gold tracking-wider">{exp.period}</span>
                  </div>
                  <h3 className="font-display text-xl text-white mb-1">{exp.role}</h3>
                  <p className="font-body text-sm text-gray mb-3">{exp.company}</p>
                  <p className="font-body text-sm text-gray leading-relaxed">{exp.description}</p>
                </LiquidGlassCard>
              </div>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}

function EducationSection() {
  const ref = useScrollReveal<HTMLDivElement>({
    childSelector: '.edu-card',
    stagger: 0.15,
    y: 40,
    start: 'top 85%',
  });

  return (
    <section className="section-padding py-16 lg:py-24 bg-black">
      <div className="max-w-6xl mx-auto">
        <SectionHeading
          number="02"
          title="Education"
        />
        <div ref={ref} className="grid grid-cols-1 md:grid-cols-2 gap-6">
          {education.map((edu) => (
            <div key={edu.id} className="edu-card">
              <LiquidGlassCard className="p-6 lg:p-8 h-full" hover>
                <div className="flex items-center gap-3 mb-4">
                  <GraduationCap size={22} className="text-gold" />
                  <span className="font-mono text-xs text-gold tracking-wider">{edu.year}</span>
                </div>
                <h3 className="font-display text-xl text-white mb-2">{edu.degree}</h3>
                <p className="font-body text-sm text-gray mb-4">{edu.institution}</p>
                <p className="font-body text-sm text-gray leading-relaxed">{edu.description}</p>
              </LiquidGlassCard>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}

export default function ExperiencePage() {
  return (
    <>
      <SEOHelmet
        title="Experience — Galih Adam | Visual Communication Design"
        description="Discover Galih Adam's professional experience and educational background. 2+ years of expertise in visual communication design."
        path="/experience"
      />
      <ExperienceHero />
      <TimelineSection />
      <EducationSection />
    </>
  );
}
