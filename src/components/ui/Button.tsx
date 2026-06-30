import { ButtonHTMLAttributes, forwardRef } from 'react';
import { cn } from '@/lib/utils';

interface ButtonProps extends ButtonHTMLAttributes<HTMLButtonElement> {
  variant?: 'primary' | 'outline' | 'ghost';
  size?: 'sm' | 'md' | 'lg';
}

const Button = forwardRef<HTMLButtonElement, ButtonProps>(
  ({ className, variant = 'primary', size = 'md', ...props }, ref) => {
    return (
      <button
        ref={ref}
        className={cn(
          'inline-flex items-center justify-center gap-2 rounded-lg font-accent font-bold tracking-wide transition-all duration-200',
          variant === 'primary' &&
            'bg-brand-gradient text-white hover:-translate-y-0.5 hover:shadow-lg hover:shadow-teal/30',
          variant === 'outline' &&
            'border-[1.5px] border-white/25 text-light hover:border-teal hover:text-teal',
          variant === 'ghost' && 'text-light hover:text-teal',
          size === 'sm' && 'px-4 py-2 text-xs',
          size === 'md' && 'px-6 py-3 text-sm',
          size === 'lg' && 'px-8 py-4 text-base',
          className
        )}
        {...props}
      />
    );
  }
);

Button.displayName = 'Button';
export default Button;
