import { ReactNode } from 'react';

interface CardProps {
  children: ReactNode;
  className?: string;
  hover?: boolean;
  gradient?: boolean;
}

export function Card({ children, className = '', hover = true, gradient = false }: CardProps) {
  const baseStyles = 'rounded-2xl overflow-hidden relative';
  const hoverStyles = hover ? 'transition-all duration-300 hover:-translate-y-1' : '';
  const gradientBg = gradient
    ? 'bg-gradient-to-br from-[rgba(201,168,76,0.06)] to-[#0a0a0a]'
    : 'bg-[#1a1a1a]';

  return (
    <div className={`${baseStyles} ${hoverStyles} ${gradientBg} ${className}`}>
      {children}
    </div>
  );
}
