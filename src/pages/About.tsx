import { Gem, Users, Lightbulb, Shield, Heart, Sparkle } from 'lucide-react';
import { SEOHelmet } from '../components/SEOHelmet';
import { SectionHeading } from '../components/SectionHeading';
import { LiquidGlassCard } from '../components/LiquidGlassCard';
import { useSplitText } from '../hooks/useSplitText';
import { useScrollReveal } from '../hooks/useScrollReveal';
import { useImageReveal } from '../hooks/useImageReveal';

const values = [
  {
    icon: Gem,
    title: 'Craftsmanship',
    description: 'Every detail matters. I approach each project with meticulous attention to craft and quality.',
  },
  {
    icon: Lightbulb,
    title: 'Innovation',
    description: 'Pushing creative boundaries while maintaining strategic alignment with brand objectives.',
  },
  {
    icon: Users,
    title: 'Collaboration',
    description: 'Great design emerges from partnership. I work closely with clients to understand their vision.',
  },
  {
    icon: Shield,
    title: 'Integrity',
    description: 'Honest communication and transparent processes build lasting client relationships.',
  },
  {
    icon: Heart,
    title: 'Passion',
    description: 'Design is not just work — it is a lifelong passion that drives continuous improvement.',
  },
  {
    icon: Sparkle,
    title: 'Excellence',
    description: 'Striving for excellence in every deliverable, exceeding expectations at every turn.',
  },
];

function AboutHero() {
  const titleRef = useSplitText<HTMLHeadingElement>({
    type: 'chars',
    triggerOnScroll: true,
    stagger: 0.03,
    y: 60,
  });
  const imageRef = useImageReveal<HTMLDivElement>();

  return (
    <section className="section-padding pt-32 lg:pt-40 pb-16 lg:pb-24 bg-black">
      <div className="max-w-6xl mx-auto grid grid-cols-1 lg:grid-cols-2 gap-12 lg:gap-16 items-center">
        <div>
          <span className="font-mono text-xs text-gold tracking-[0.2em] uppercase block mb-6">
            About Me
          </span>
          <h1
            ref={titleRef}
            className="font-display text-4xl sm:text-5xl lg:text-6xl text-white leading-[1.05] mb-8"
          >
            The Story Behind the Designer
          </h1>
          <p className="font-body text-gray leading-relaxed mb-6">
            I'm Galih Adam, a Visual Communication Design (DKV) based in Yogyakarta, Indonesia. With over 2 years of professional experience, I've dedicated my career to creating meaningful visual experiences that bridge the gap between art and strategy.
          </p>
          <p className="font-body text-gray leading-relaxed">
            My journey began at the SMPN 2 Yogyakarta, where I developed a deep appreciation for Indonesia's rich visual culture. This foundation informs every project I undertake — blending traditional artistry with contemporary design thinking.
          </p>
        </div>
        <div ref={imageRef} className="rounded-2xl overflow-hidden">
          <img
            src="/assets/manusia.jpeg"
            alt="Galih Adam working in creative studio with dramatic gold lighting"
            className="w-full h-auto object-cover"
            loading="lazy"
          />
        </div>
      </div>
    </section>
  );
}

function StorySection() {
  const ref = useScrollReveal<HTMLDivElement>({
    childSelector: '.story-p',
    stagger: 0.15,
    y: 30,
  });

  return (
    <section className="section-padding py-20 lg:py-28 bg-black-surface">
      <div ref={ref} className="max-w-[800px] mx-auto">
        <p className="story-p font-body text-lg lg:text-xl text-white leading-relaxed mb-8">
          Growing up surrounded by Yogyakarta's vibrant artistic community, I was drawn to design from an early age. The batik patterns, wayang shadow puppets, and traditional architecture of Central Java became my first design teachers — instilling in me an appreciation for intricate detail and cultural storytelling.
        </p>
        <p className="story-p font-body text-base lg:text-lg text-gray leading-relaxed mb-8">
          After earning my Diploma degree in Visual Communication Design (DKV) from the   SMKN 2 Yogyakarta, I began my career working with local brands and startups. Each project taught me something new — whether it was the psychology of color, the mathematics of grid systems, or the art of client communication.
        </p>
        <p className="story-p font-body text-base lg:text-lg text-gray leading-relaxed mb-8">
          My work spans multiple disciplines: brand identity systems that capture a company's essence, packaging designs that create memorable unboxing moments, editorial layouts that make reading a visual pleasure, and digital interfaces that balance beauty with usability.
        </p>
        <p className="story-p font-body text-base lg:text-lg text-gray leading-relaxed">
          Today, I work with clients across Indonesia and internationally, bringing a unique perspective that blends Eastern aesthetics with Western design principles. I believe great design should not only look beautiful but also solve problems and create meaningful connections between brands and their audiences.
        </p>
      </div>
    </section>
  );
}

function ValuesSection() {
  const ref = useScrollReveal<HTMLDivElement>({
    childSelector: '.value-card',
    stagger: 0.1,
    y: 40,
    start: 'top 85%',
  });

  return (
    <section className="section-padding py-20 lg:py-28 bg-black">
      <SectionHeading
        number="02"
        title="My Values"
        subtitle="The principles that guide every project and client relationship."
        align="center"
      />
      <div ref={ref} className="max-w-6xl mx-auto grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6">
        {values.map(({ icon: Icon, title, description }) => (
          <div key={title} className="value-card">
            <LiquidGlassCard className="p-6 lg:p-8 h-full" hover>
              <Icon size={28} className="text-gold mb-4" />
              <h3 className="font-display text-xl text-white mb-3">{title}</h3>
              <p className="font-body text-sm text-gray leading-relaxed">{description}</p>
            </LiquidGlassCard>
          </div>
        ))}
      </div>
    </section>
  );
}

function PhilosophySection() {
  const ref = useScrollReveal<HTMLDivElement>({ y: 30 });

  return (
    <section className="section-padding py-24 lg:py-36 bg-black-surface">
      <div ref={ref} className="max-w-4xl mx-auto text-center">
        <span className="font-mono text-xs text-gold tracking-[0.2em] uppercase block mb-8">
          03 — Philosophy
        </span>
        <blockquote className="font-display text-2xl sm:text-3xl lg:text-4xl text-white leading-relaxed italic">
          "Design is not just what it looks like and feels like. Design is{' '}
          <span className="text-gold">how it works</span> — and more importantly,{' '}
          <span className="text-gold">how it makes people feel</span>."
        </blockquote>
        <div className="mt-10 flex items-center justify-center gap-4">
          <img
            src="/assets/logo-gal.png"
            alt=""
            className="w-10 h-10 object-contain opacity-50"
          />
          <div className="text-left">
            <p className="font-body text-sm text-white font-medium">Galih Adam</p>
            <p className="font-mono text-xs text-gray">Visual Communication Design</p>
          </div>
        </div>
      </div>
    </section>
  );
}

export default function AboutPage() {
  return (
    <>
      <SEOHelmet
        title="About — Galih Adam | Visual Communication Designer"
        description="Learn about Galih Adam's journey as a Visual Communication Designer. From Yogyakarta to international clients, discover the story behind the designer."
        path="/about"
      />
      <AboutHero />
      <StorySection />
      <ValuesSection />
      <PhilosophySection />
    </>
  );
}
