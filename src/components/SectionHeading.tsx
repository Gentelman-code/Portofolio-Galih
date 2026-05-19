import { useSplitText } from '../hooks/useSplitText';

interface SectionHeadingProps {
  number: string;
  title: string;
  subtitle?: string;
  align?: 'left' | 'center';
}

export function SectionHeading({ number, title, subtitle, align = 'left' }: SectionHeadingProps) {
  const titleRef = useSplitText<HTMLHeadingElement>({
    type: 'words',
    triggerOnScroll: true,
    y: 40,
    duration: 0.8,
    stagger: 0.04,
  });

  return (
    <div className={`mb-12 lg:mb-16 ${align === 'center' ? 'text-center' : ''}`}>
      <span className="font-mono text-xs text-gold tracking-[0.2em] uppercase block mb-4">
        {number}
      </span>
      <h2
        ref={titleRef}
        className="font-display text-3xl sm:text-4xl lg:text-5xl text-white leading-tight"
      >
        {title}
      </h2>
      {subtitle && (
        <p className="mt-4 font-body text-gray text-base lg:text-lg max-w-2xl leading-relaxed">
          {subtitle}
        </p>
      )}
    </div>
  );
}
