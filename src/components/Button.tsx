import { Link } from 'react-router-dom';

interface ButtonProps {
  to?: string;
  href?: string;
  onClick?: () => void;
  variant?: 'primary' | 'secondary';
  children: React.ReactNode;
  className?: string;
  type?: 'button' | 'submit';
}

export default function Button({
  to,
  href,
  onClick,
  variant = 'primary',
  children,
  className = '',
  type = 'button',
}: ButtonProps) {
  const baseStyles =
    'inline-block px-8 py-4 rounded-full font-heading font-bold text-lg transition-all hover:shadow-xl hover:scale-110 text-center uppercase';

  const variantStyles = {
    primary: 'bg-golden-300 text-brown-800 hover:bg-golden-400 border-4 border-brown-800',
    secondary: 'bg-brown-600 text-warm-cream hover:bg-brown-700 border-4 border-warm-cream',
  };

  const combinedClassName = `${baseStyles} ${variantStyles[variant]} ${className}`;

  if (to) {
    return (
      <Link to={to} className={combinedClassName}>
        {children}
      </Link>
    );
  }

  if (href) {
    return (
      <a href={href} className={combinedClassName} target="_blank" rel="noopener noreferrer">
        {children}
      </a>
    );
  }

  return (
    <button type={type} onClick={onClick} className={combinedClassName}>
      {children}
    </button>
  );
}
