import { Link } from 'react-router-dom';
import { useEffect, useRef } from 'react';
import gsap from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';
import { ArrowRight, Sparkle } from 'lucide-react';
import { SEOHelmet } from '../components/SEOHelmet';
import { SectionHeading } from '../components/SectionHeading';
import { Marquee } from '../components/Marquee';
import { useSplitText } from '../hooks/useSplitText';
import { useScrollReveal } from '../hooks/useScrollReveal';
import { useImageReveal } from '../hooks/useImageReveal';
import { useParallax } from '../hooks/useParallax';
import { categories } from '../data/works';
import { skillCategories } from '../data/skills';
import { useReducedMotion } from '../hooks/useReducedMotion';

gsap.registerPlugin(ScrollTrigger);

function HeroSection() {
  const nameRef = useSplitText<HTMLHeadingElement>({
    type: 'chars',
    triggerOnScroll: false,
    stagger: 0.04,
    duration: 1,
    y: 80,
    delay: 0.3,
  });
  const subtitleRef = useSplitText<HTMLParagraphElement>({
    type: 'words',
    triggerOnScroll: false,
    stagger: 0.03,
    duration: 0.8,
    y: 30,
    delay: 0.8,
  });
  const tagRef = useRef<HTMLDivElement>(null);
  const prefersReduced = useReducedMotion();

  useEffect(() => {
    if (prefersReduced || !tagRef.current) return;
    gsap.from(tagRef.current, {
      opacity: 0,
      y: 20,
      duration: 0.6,
      delay: 1.2,
      ease: 'power2.out',
    });
  }, [prefersReduced]);

  return (
    <section className="relative min-h-screen flex items-center justify-center overflow-hidden">
      <div
        className="absolute inset-0 opacity-30"
        style={{
          backgroundImage: 'url(/assets/hero-bg.jpg)',
          backgroundSize: 'cover',
          backgroundPosition: 'center',
        }}
      />
      <div className="absolute inset-0 bg-gradient-to-b from-black/60 via-black/40 to-black" />

      <div className="relative z-10 text-center px-4 max-w-5xl mx-auto">
        <div ref={tagRef} className="mb-8">
          <span className="liquid-glass inline-flex items-center gap-2 px-5 py-2 text-xs font-mono text-gold tracking-[0.2em] uppercase">
            <Sparkle size={14} />
            Visual Communication Design
          </span>
        </div>

        <h1
          ref={nameRef}
          className="font-display text-5xl sm:text-7xl lg:text-8xl xl:text-9xl text-gold leading-[0.95] mb-8"
        >
          Galih Adam
        </h1>

        <p
          ref={subtitleRef}
          className="font-body text-lg sm:text-xl lg:text-2xl text-gray max-w-3xl mx-auto leading-relaxed mb-12"
        >
          Multidisciplinary designer crafting premium brand experiences, packaging, and digital products from Yogyakarta, Indonesia
        </p>

        <div className="flex flex-col sm:flex-row items-center justify-center gap-4">
          <Link to="/works" className="gold-button-primary">
            View My Works
            <ArrowRight size={16} className="ml-2" />
          </Link>
          <Link to="/about" className="gold-button-secondary">
            About Me
          </Link>
        </div>
      </div>

      <div className="absolute bottom-8 left-1/2 -translate-x-1/2">
        <div className="w-px h-16 bg-gradient-to-b from-transparent via-gold to-transparent animate-pulse" />
      </div>
    </section>
  );
}

function WorksPreviewSection() {
  const ref = useScrollReveal<HTMLDivElement>({
    childSelector: '.work-card',
    stagger: 0.15,
    y: 50,
    start: 'top 85%',
  });

  const featuredCategories = categories.slice(0, 4);

  return (
    <section className="section-padding py-24 lg:py-32 bg-black">
      <SectionHeading
        number="01"
        title="Selected Works"
        subtitle="A curated selection of projects spanning branding, packaging, editorial, and digital design."
      />
      <div ref={ref} className="grid grid-cols-1 md:grid-cols-2 gap-6 lg:gap-8 max-w-6xl mx-auto">
        {featuredCategories.map((cat, i) => (
          <Link
            key={cat.id}
            to={`/works/${cat.id}`}
            className={`work-card group relative overflow-hidden rounded-2xl ${
              i === 0 ? 'md:col-span-2 aspect-[16/7]' : 'aspect-[4/3]'
            }`}
          >
            <img
              src={cat.projects[0]?.image || '/assets/work-branding-1.jpg'}
              alt={cat.name}
              className="absolute inset-0 w-full h-full object-cover transition-transform duration-700 group-hover:scale-105"
              loading="lazy"
            />
            <div className="absolute inset-0 bg-gradient-to-t from-black/80 via-black/20 to-transparent" />
            <div className="absolute bottom-0 left-0 right-0 p-6 lg:p-8">
              <span className="font-mono text-xs text-gold tracking-[0.15em] uppercase mb-2 block">
                {cat.count} Projects
              </span>
              <h3 className="font-display text-2xl lg:text-3xl text-white group-hover:text-gold transition-colors duration-300">
                {cat.name}
              </h3>
            </div>
          </Link>
        ))}
      </div>
      <div className="text-center mt-12">
        <Link to="/works" className="gold-button-secondary">
          View All Works
          <ArrowRight size={16} className="ml-2" />
        </Link>
      </div>
    </section>
  );
}

function AboutPreviewSection() {
  const sectionRef = useScrollReveal<HTMLDivElement>({
    childSelector: '.about-item',
    stagger: 0.2,
    y: 40,
  });
  const imageRef = useImageReveal<HTMLDivElement>();

  return (
    <section className="section-padding py-24 lg:py-32 bg-black-surface">
      <div ref={sectionRef} className="max-w-6xl mx-auto grid grid-cols-1 lg:grid-cols-2 gap-12 lg:gap-16 items-center">
        <div className="about-item">
          <div ref={imageRef} className="rounded-2xl overflow-hidden">
            <img
              src="/assets/manusia.jpeg"
              alt="Galih Adam - Visual Communication Designer working in studio"
              className="w-full h-auto object-cover"
              loading="lazy"
            />
          </div>
        </div>
        <div className="about-item">
          <span className="font-mono text-xs text-gold tracking-[0.2em] uppercase block mb-4">
            02 — About Me
          </span>
          <h2 className="font-display text-3xl lg:text-4xl text-white mb-6 leading-tight">
            Crafting Visual Stories That Resonate
          </h2>
          <p className="font-body text-gray leading-relaxed mb-4">
            With over 2 years of experience in visual communication design, I specialize in creating cohesive brand identities that merge cultural depth with modern aesthetics. Based in Yogyakarta, I draw inspiration from Indonesia's rich artistic heritage.
          </p>
          <p className="font-body text-gray leading-relaxed mb-8">
            My approach combines strategic thinking with meticulous craft, ensuring every project tells a compelling visual story that connects brands with their audiences.
          </p>
          <div className="flex flex-wrap gap-3 mb-8">
            {['Branding', 'UI/UX', 'Packaging', 'Editorial'].map((tag) => (
              <span
                key={tag}
                className="liquid-glass px-4 py-1.5 text-xs font-mono text-gold tracking-wider"
              >
                {tag}
              </span>
            ))}
          </div>
          <Link to="/about" className="gold-button-secondary">
            Read Full Story
            <ArrowRight size={16} className="ml-2" />
          </Link>
        </div>
      </div>
    </section>
  );
}

function SkillsMarqueeSection() {
  const allSkills = skillCategories.flatMap((cat) => cat.items.map((item) => item.name));
  const topSkills = [...allSkills, ...allSkills];

  return (
    <section className="py-16 lg:py-24 bg-black overflow-hidden">
      <div className="section-padding mb-12">
        <span className="font-mono text-xs text-gold tracking-[0.2em] uppercase block mb-2">
          03 — Skills & Expertise
        </span>
        <h2 className="font-display text-3xl lg:text-4xl text-white">
          Tools of the Trade
        </h2>
      </div>

      <Marquee direction="left" speed={85} className="mb-4">
        {topSkills.map((skill, i) => (
          <span
            key={`a-${i}`}
            className="inline-flex items-center mx-4 text-2xl lg:text-3xl font-display text-white/20 hover:text-gold transition-colors duration-300 cursor-default"
          >
            {skill}
            <span className="mx-4 text-gold/30">&#9670;</span>
          </span>
        ))}
      </Marquee>

      <Marquee direction="right" speed={105}>
        {topSkills.reverse().map((skill, i) => (
          <span
            key={`b-${i}`}
            className="inline-flex items-center mx-4 text-2xl lg:text-3xl font-display text-white/20 hover:text-gold transition-colors duration-300 cursor-default"
          >
            {skill}
            <span className="mx-4 text-gold/30">&#9670;</span>
          </span>
        ))}
      </Marquee>

      <div className="text-center mt-12">
        <Link to="/skills" className="gold-button-ghost">
          View All Skills
          <ArrowRight size={16} className="ml-2" />
        </Link>
      </div>
    </section>
  );
}

function CTASection() {
  const bgRef = useParallax<HTMLDivElement>(0.2);
  const contentRef = useScrollReveal<HTMLDivElement>({ y: 30 });

  return (
    <section className="relative py-32 lg:py-48 overflow-hidden">
      <div
        ref={bgRef}
        className="absolute inset-0 -top-20 -bottom-20"
        style={{
          backgroundImage: 'url(/assets/cta-bg.jpg)',
          backgroundSize: 'cover',
          backgroundPosition: 'center',
        }}
      />
      <div className="absolute inset-0 bg-black/70" />
      <div
        ref={contentRef}
        className="relative z-10 text-center section-padding max-w-3xl mx-auto"
      >
        <h2 className="font-display text-3xl sm:text-4xl lg:text-5xl text-white mb-6 leading-tight">
          Let's Create Something
          <span className="text-gold"> Extraordinary</span>
        </h2>
        <p className="font-body text-gray text-lg mb-10 max-w-xl mx-auto">
          Have a project in mind? I'd love to hear about it. Let's discuss how we can bring your vision to life.
        </p>
        <div className="flex flex-col sm:flex-row items-center justify-center gap-4">
          <Link to="/contact" className="gold-button-primary">
            Start a Project
            <ArrowRight size={16} className="ml-2" />
          </Link>
          <Link
            to="/contact"
            className="gold-button-secondary"
          >
            Contact Me
          </Link>
        </div>
      </div>
    </section>
  );
}

export default function HomePage() {
  return (
    <>
      <SEOHelmet
        title="Galih Adam — Visual Communication Designer | Yogyakarta"
        description="Portfolio of Galih Adam — Multidisciplinary Visual Communication Designer specializing in branding, packaging, editorial, and digital design. Based in Yogyakarta, Indonesia."
        path="/"
      />
      <HeroSection />
      <WorksPreviewSection />
      <AboutPreviewSection />
      <SkillsMarqueeSection />
      <CTASection />
    </>
  );
}
