import { forwardRef } from 'react';
import { cn } from '../lib/utils';

interface GoldButtonProps extends React.ButtonHTMLAttributes<HTMLButtonElement> {
  variant?: 'primary' | 'secondary' | 'ghost';
  href?: string;
  to?: string;
}

export const GoldButton = forwardRef<HTMLButtonElement, GoldButtonProps>(
  ({ className, variant = 'primary', children, href, to, ...props }, ref) => {
    const baseClasses = cn(
      'inline-flex items-center justify-center px-8 py-3 rounded-full font-body font-medium text-sm tracking-wide transition-all duration-300 cursor-pointer',
      variant === 'primary' && 'gold-button-primary',
      variant === 'secondary' && 'gold-button-secondary',
      variant === 'ghost' && 'gold-button-ghost',
      className
    );

    if (href) {
      return (
        <a href={href} className={baseClasses}>
          {children}
        </a>
      );
    }

    return (
      <button ref={ref} className={baseClasses} {...props}>
        {children}
      </button>
    );
  }
);

GoldButton.displayName = 'GoldButton';
