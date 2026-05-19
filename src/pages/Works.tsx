import { Link, useParams } from 'react-router-dom';
import { useState } from 'react';
import { ArrowRight, X, Calendar, User, Sparkle } from 'lucide-react';
import { SEOHelmet } from '../components/SEOHelmet';
import { LiquidGlassCard } from '../components/LiquidGlassCard';
import { useSplitText } from '../hooks/useSplitText';
import { useScrollReveal } from '../hooks/useScrollReveal';
import { categories, getCategoryById, type Project } from '../data/works';

function ProjectModal({ project, onClose }: { project: Project; onClose: () => void }) {
  return (
    <div className="fixed inset-0 z-[100] flex items-center justify-center p-4 sm:p-6">
      <div className="absolute inset-0 bg-black/90 backdrop-blur-sm" onClick={onClose} />
      <LiquidGlassCard className="relative w-full max-w-4xl max-h-[90vh] overflow-y-auto p-0 border-gold/20 shadow-2xl">
        <button 
          onClick={onClose}
          className="absolute top-4 right-4 z-10 p-2 rounded-full bg-black/50 text-white hover:text-gold transition-colors"
        >
          <X size={20} />
        </button>
        <div className="grid grid-cols-1 lg:grid-cols-2">
          <div className="aspect-square lg:aspect-auto">
            <img src={project.image} alt={project.title} className="w-full h-full object-cover" />
          </div>
          <div className="p-8 lg:p-12">
            <div className="flex items-center gap-2 text-gold font-mono text-xs uppercase tracking-widest mb-4">
              <Sparkle size={14} />
              Project Details
            </div>
            <h2 className="font-display text-3xl lg:text-4xl text-white mb-6">{project.title}</h2>
            <div className="grid grid-cols-2 gap-6 mb-8 border-y border-white/10 py-6">
              <div>
                <span className="block font-mono text-[10px] text-gray uppercase mb-1">Client</span>
                <div className="flex items-center gap-2 text-white">
                  <User size={14} className="text-gold" />
                  <span className="font-body text-sm">{project.client}</span>
                </div>
              </div>
              <div>
                <span className="block font-mono text-[10px] text-gray uppercase mb-1">Year</span>
                <div className="flex items-center gap-2 text-white">
                  <Calendar size={14} className="text-gold" />
                  <span className="font-body text-sm">{project.year}</span>
                </div>
              </div>
            </div>
            <p className="font-body text-gray leading-relaxed mb-8">{project.description}</p>
            <button onClick={onClose} className="gold-button-primary w-full">
              Close Preview
            </button>
          </div>
        </div>
      </LiquidGlassCard>
    </div>
  );
}

function CategoryDetailView({ categoryId }: { categoryId: string }) {
  const category = getCategoryById(categoryId);
  const [selectedProject, setSelectedProject] = useState<Project | null>(null);
  const ref = useScrollReveal<HTMLDivElement>({ childSelector: '.project-card', stagger: 0.1, y: 30 });

  if (!category) return null;

  return (
    <div className="min-h-screen bg-black">
      <section className="section-padding pt-32 lg:pt-40 pb-16">
        <div className="max-w-6xl mx-auto">
          <Link to="/works" className="inline-flex items-center gap-2 text-gold font-mono text-xs uppercase mb-8 hover:gap-3 transition-all">
            <ArrowRight size={14} className="rotate-180" /> Back to Portfolio
          </Link>
          <h1 className="font-display text-4xl sm:text-6xl lg:text-7xl text-white mb-6">{category.name}</h1>
          <p className="font-body text-gray text-lg max-w-2xl">{category.description}</p>
        </div>
      </section>
      <section className="section-padding py-16 bg-black-surface">
        <div ref={ref} className="max-w-6xl mx-auto grid grid-cols-1 md:grid-cols-2 gap-8">
          {category.projects.map((project) => (
            <div key={project.id} className="project-card cursor-pointer" onClick={() => setSelectedProject(project)}>
              <LiquidGlassCard className="overflow-hidden p-0 group" hover>
                <div className="aspect-[16/10] overflow-hidden">
                  <img src={project.image} alt={project.title} className="w-full h-full object-cover transition-transform duration-700 group-hover:scale-105" />
                </div>
                <div className="p-6 flex justify-between items-end">
                  <div>
                    <span className="font-mono text-[10px] text-gold uppercase mb-1 block">{project.client} • {project.year}</span>
                    <h3 className="font-display text-2xl text-white group-hover:text-gold transition-colors">{project.title}</h3>
                  </div>
                  <div className="w-10 h-10 rounded-full border border-white/10 flex items-center justify-center text-white group-hover:bg-gold group-hover:text-black transition-all"><ArrowRight size={18} /></div>
                </div>
              </LiquidGlassCard>
            </div>
          ))}
        </div>
      </section>
      {selectedProject && <ProjectModal project={selectedProject} onClose={() => setSelectedProject(null)} />}
    </div>
  );
}

export default function WorksPage() {
  const { categoryId } = useParams();
  const titleRef = useSplitText<HTMLHeadingElement>({
    type: 'words',
    triggerOnScroll: true,
    y: 50,
    stagger: 0.05,
  });
  const gridRef = useScrollReveal<HTMLDivElement>({
    childSelector: '.cat-card',
    stagger: 0.12,
    y: 40,
  });

  if (categoryId) {
    return <CategoryDetailView categoryId={categoryId} />;
  }

  return (
    <>
      <SEOHelmet
        title="Works — Galih Adam | Visual Communication Designer"
        description="Explore Galih Adam's portfolio of branding, packaging, editorial, digital, illustration, and typography projects. Award-winning visual communication design."
        path="/works"
      />

      <section className="section-padding pt-32 lg:pt-40 pb-16 bg-black">
        <div className="max-w-6xl mx-auto">
          <span className="font-mono text-xs text-gold tracking-[0.2em] uppercase block mb-4">
            Portfolio
          </span>
          <h1
            ref={titleRef}
            className="font-display text-4xl sm:text-5xl lg:text-6xl text-white leading-[1.05] mb-6"
          >
            Selected Works
          </h1>
          <p className="font-body text-gray text-lg max-w-2xl leading-relaxed">
            A curated collection of projects spanning branding, packaging, editorial, digital design, illustration, and typography — each crafted with precision and passion.
          </p>
        </div>
      </section>

      <section className="section-padding py-16 lg:py-24 bg-black-surface">
        <div ref={gridRef} className="max-w-6xl mx-auto grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6">
          {categories.map((cat) => (
            <Link
              key={cat.id}
              to={`/works/${cat.id}`}
              className="cat-card group"
            >
              <LiquidGlassCard className="overflow-hidden p-0" hover>
                <div className="relative aspect-[4/3] overflow-hidden">
                  <img
                    src={cat.projects[0]?.image || '/assets/work-branding-1.jpg'}
                    alt={`${cat.name} projects preview`}
                    className="w-full h-full object-cover transition-transform duration-700 group-hover:scale-105"
                    loading="lazy"
                  />
                  <div className="absolute inset-0 bg-gradient-to-t from-black/80 via-black/20 to-transparent" />
                  <div className="absolute bottom-4 left-4 right-4">
                    <span className="font-mono text-xs text-gold tracking-[0.15em] uppercase">
                      {cat.count} Projects
                    </span>
                  </div>
                </div>
                <div className="p-6">
                  <h3 className="font-display text-xl text-white group-hover:text-gold transition-colors duration-300 mb-2">
                    {cat.name}
                  </h3>
                  <p className="font-body text-sm text-gray leading-relaxed line-clamp-2">
                    {cat.description}
                  </p>
                  <span className="inline-flex items-center gap-2 mt-4 text-sm font-body text-gold group-hover:gap-3 transition-all duration-300">
                    View Projects
                    <ArrowRight size={14} />
                  </span>
                </div>
              </LiquidGlassCard>
            </Link>
          ))}
        </div>
      </section>
    </>
  );
}
