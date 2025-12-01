import { LucideIcon } from 'lucide-react';
import { Link } from 'react-router-dom';

interface CircleBadgeProps {
  text: string;
  icon?: LucideIcon;
  size?: 'sm' | 'md' | 'lg';
  color?: 'golden' | 'brown' | 'cream' | 'coral';
  className?: string;
  withDots?: boolean;
  to?: string;
  href?: string;
}

export default function CircleBadge({
  text,
  icon: Icon,
  size = 'md',
  color = 'cream',
  className = '',
  withDots = false,
  to,
  href,
}: CircleBadgeProps) {
  const sizeClasses = {
    sm: 'w-24 h-24 text-sm',
    md: 'w-32 h-32 text-base',
    lg: 'w-40 h-40 text-xl',
  };

  const colorClasses = {
    golden: 'bg-golden-300 text-brown-800 border-brown-800',
    brown: 'bg-brown-600 text-warm-cream border-warm-cream',
    cream: 'bg-warm-cream text-brown-800 border-brown-800',
    coral: 'bg-coral-400 text-white border-brown-800',
  };

  const badgeContent = (
    <>
      {Icon && <Icon size={size === 'lg' ? 32 : size === 'md' ? 24 : 20} className="mb-1" />}
      <span className="text-center leading-tight px-2">{text}</span>
    </>
  );

  const badgeClasses = `
    ${sizeClasses[size]}
    ${colorClasses[color]}
    rounded-full
    border-4
    flex flex-col items-center justify-center
    font-heading font-bold uppercase
    transform transition-all duration-300
    hover:rotate-6 hover:scale-110
    shadow-lg
    cursor-pointer
  `;

  return (
    <div className={`relative ${className}`}>
      {to ? (
        <Link to={to} className={badgeClasses}>
          {badgeContent}
        </Link>
      ) : href ? (
        <a href={href} target="_blank" rel="noopener noreferrer" className={badgeClasses}>
          {badgeContent}
        </a>
      ) : (
        <div className={badgeClasses}>
          {badgeContent}
        </div>
      )}
      {withDots && (
        <svg
          className="absolute -bottom-12 left-1/2 transform -translate-x-1/2"
          width="60"
          height="50"
          viewBox="0 0 60 50"
        >
          <path
            d="M30,0 Q30,25 50,50"
            stroke="currentColor"
            strokeWidth="3"
            strokeDasharray="4 4"
            fill="none"
          />
        </svg>
      )}
    </div>
  );
}
