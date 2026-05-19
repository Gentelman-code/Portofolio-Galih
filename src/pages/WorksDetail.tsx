import { Link, useParams } from 'react-router-dom';
import { ArrowLeft, ArrowRight, ExternalLink } from 'lucide-react';
import { SEOHelmet } from '../components/SEOHelmet';
import { LiquidGlassCard } from '../components/LiquidGlassCard';
import { useSplitText } from '../hooks/useSplitText';
import { useScrollReveal } from '../hooks/useScrollReveal';
import { categories, getCategoryById } from '../data/works';

export default function WorksDetailPage() {
  const { category } = useParams<{ category: string }>();
  const catData = getCategoryById(category || '');
  const titleRef = useSplitText<HTMLHeadingElement>({
    type: 'words',
    triggerOnScroll: true,
    y: 50,
    stagger: 0.04,
  });
  const gridRef = useScrollReveal<HTMLDivElement>({
    childSelector: '.project-card',
    stagger: 0.1,
    y: 50,
  });

  if (!catData) {
    return (
      <div className="min-h-screen flex items-center justify-center bg-black">
        <div className="text-center">
          <h1 className="font-display text-4xl text-white mb-4">Category Not Found</h1>
          <p className="text-gray mb-8">The category you are looking for does not exist.</p>
          <Link to="/works" className="gold-button-primary">Back to Works</Link>
        </div>
      </div>
    );
  }

  const currentIndex = categories.findIndex((c) => c.id === category);
  const prevCategory = categories[(currentIndex - 1 + categories.length) % categories.length];
  const nextCategory = categories[(currentIndex + 1) % categories.length];

  return (
    <>
      <SEOHelmet
        title={`${catData.name} — Galih Adam | Visual Communication Designer`}
        description={`View ${catData.name} projects by Galih Adam. ${catData.description}`}
        path={`/works/${category}`}
      />

      <section className="section-padding pt-32 lg:pt-40 pb-16 bg-black">
        <div className="max-w-6xl mx-auto">
          <nav aria-label="Breadcrumb" className="mb-8">
            <ol className="flex items-center gap-2 font-mono text-xs text-gray">
              <li>
                <Link to="/works" className="hover:text-gold transition-colors">
                  Works
                </Link>
              </li>
              <li aria-hidden="true">/</li>
              <li className="text-gold">{catData.name}</li>
            </ol>
          </nav>
          <h1
            ref={titleRef}
            className="font-display text-4xl sm:text-5xl lg:text-6xl text-white leading-[1.05] mb-6"
          >
            {catData.name}
          </h1>
          <p className="font-body text-gray text-lg max-w-2xl leading-relaxed">
            {catData.description}
          </p>
        </div>
      </section>

      <section className="section-padding py-16 lg:py-24 bg-black-surface">
        <div ref={gridRef} className="max-w-6xl mx-auto">
          <div className="grid grid-cols-1 md:grid-cols-2 gap-6 lg:gap-8">
            {catData.projects.map((project, i) => (
              <div
                key={project.id}
                className={`project-card group ${i === 0 ? 'md:col-span-2' : ''}`}
              >
                <LiquidGlassCard className="overflow-hidden p-0" hover>
                  <div className={`relative overflow-hidden ${i === 0 ? 'aspect-[16/7]' : 'aspect-[4/3]'}`}>
                    <img
                      src={project.image}
                      alt={`${project.title} - ${project.client}`}
                      className="w-full h-full object-cover transition-transform duration-700 group-hover:scale-105"
                      loading="lazy"
                    />
                    <div className="absolute inset-0 bg-gradient-to-t from-black/80 via-black/20 to-transparent opacity-60 group-hover:opacity-80 transition-opacity duration-300" />
                    <div className="absolute bottom-0 left-0 right-0 p-6 lg:p-8">
                      <div className="flex items-center gap-3 mb-3">
                        <span className="font-mono text-xs text-gold tracking-wider uppercase">
                          {project.client}
                        </span>
                        <span className="text-gray">|</span>
                        <span className="font-mono text-xs text-gray">
                          {project.year}
                        </span>
                      </div>
                      <h3 className="font-display text-2xl lg:text-3xl text-white group-hover:text-gold transition-colors duration-300">
                        {project.title}
                      </h3>
                    </div>
                  </div>
                  <div className="p-6">
                    <p className="font-body text-sm text-gray leading-relaxed mb-4">
                      {project.description}
                    </p>
                    <span className="inline-flex items-center gap-2 text-sm font-body text-gold group-hover:gap-3 transition-all duration-300">
                      View Project
                      <ExternalLink size={14} />
                    </span>
                  </div>
                </LiquidGlassCard>
              </div>
            ))}
          </div>
        </div>
      </section>

      <section className="section-padding py-16 bg-black">
        <div className="max-w-6xl mx-auto flex flex-col sm:flex-row items-center justify-between gap-6">
          <Link
            to={`/works/${prevCategory.id}`}
            className="flex items-center gap-3 text-gray hover:text-gold transition-colors duration-300 group"
          >
            <ArrowLeft size={18} className="transition-transform group-hover:-translate-x-1" />
            <div className="text-right">
              <span className="font-mono text-xs tracking-wider uppercase block">Previous</span>
              <span className="font-display text-lg">{prevCategory.name}</span>
            </div>
          </Link>
          <Link to="/works" className="gold-button-secondary text-sm py-2 px-6">
            All Categories
          </Link>
          <Link
            to={`/works/${nextCategory.id}`}
            className="flex items-center gap-3 text-gray hover:text-gold transition-colors duration-300 group"
          >
            <div className="text-left">
              <span className="font-mono text-xs tracking-wider uppercase block">Next</span>
              <span className="font-display text-lg">{nextCategory.name}</span>
            </div>
            <ArrowRight size={18} className="transition-transform group-hover:translate-x-1" />
          </Link>
        </div>
      </section>
    </>
  );
}
