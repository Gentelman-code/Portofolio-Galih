import { SEOHelmet } from '../components/SEOHelmet';
import { useSplitText } from '../hooks/useSplitText';
import { useScrollReveal } from '../hooks/useScrollReveal';
import { skillCategories, tools } from '../data/skills';
import gsap from 'gsap';

import { ScrollTrigger } from 'gsap/ScrollTrigger';




gsap.registerPlugin(ScrollTrigger);

function SkillBadge({ level }: { level: number }) {
  // Tidak menampilkan angka, tapi memetakan level ke label untuk tetap informatif.
  // Threshold ini bisa disesuaikan.
  const label = level >= 90 ? 'Expert' : level >= 80 ? 'Advanced' : level >= 70 ? 'Proficient' : 'Skilled';

  return (
    <span className="inline-flex items-center rounded-full border border-white/10 bg-white/5 px-3 py-1 text-[11px] font-mono text-gray-200/90">
      {label}
    </span>
  );
}

function SkillRow({ name, level }: { name: string; level: number }) {
  return (
    <div className="flex items-start justify-between gap-4 py-3 border-t border-white/5 first:border-t-0">
      <div className="min-w-0">
        <div className="font-mono text-[11px] text-gray-300 uppercase tracking-[0.18em] truncate">
          {name}
        </div>
      </div>
      <SkillBadge level={level} />
    </div>
  );
}


function SkillsHero() {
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
          Expertise
        </span>
        <h1
          ref={titleRef}
          className="font-display text-4xl sm:text-5xl lg:text-6xl text-white leading-[1.05] mb-6"
        >
          Skills & Tools
        </h1>
        <p className="font-body text-gray text-lg max-w-2xl leading-relaxed">
          A comprehensive toolkit built over years of practice, combining design mastery with technical proficiency to deliver exceptional results.
        </p>
      </div>
    </section>
  );
}

function SkillsGridSection() {
  const ref = useScrollReveal<HTMLDivElement>({
    childSelector: '.skill-col',
    stagger: 0.15,
    y: 40,
  });

  return (
    <section className="section-padding py-16 lg:py-24 bg-black-surface">
      <div ref={ref} className="max-w-6xl mx-auto grid grid-cols-1 lg:grid-cols-3 gap-8">
        {skillCategories.map((cat) => (
          <div key={cat.title} className="skill-col">
            <h3 className="font-display text-2xl text-white mb-8">{cat.title}</h3>
            {cat.items.map((item) => (
              <SkillRow key={item.name} name={item.name} level={item.level} />
            ))}
          </div>
        ))}
      </div>
    </section>
  );
}

function ToolsMarqueeSection() {
  return (
    <section className="py-16 lg:py-24 bg-black overflow-hidden">
      <div className="section-padding mb-10">
        <span className="font-mono text-xs text-gold tracking-[0.2em] uppercase block mb-2">
          02 — Tools
        </span>
        <h2 className="font-display text-3xl lg:text-4xl text-white">
          Software & Platforms
        </h2>
      </div>

      <div className="flex flex-wrap justify-center gap-4 section-padding">
        {tools.map((tool) => (
          <span
            key={tool}
            className="liquid-glass px-5 py-2.5 text-sm font-body text-white hover:text-gold transition-colors duration-300"
          >
            {tool}
          </span>
        ))}
      </div>
    </section>
  );
}

export default function SkillsPage() {
  return (
    <>
      <SEOHelmet
        title="Skills — Galih Adam | Visual Communication Designer"
        description="Explore Galih Adam's design skills, software expertise, and development capabilities. From Adobe Creative Suite to Figma and beyond."
        path="/skills"
      />
      <SkillsHero />
      <SkillsGridSection />
      <ToolsMarqueeSection />
    </>
  );
}
