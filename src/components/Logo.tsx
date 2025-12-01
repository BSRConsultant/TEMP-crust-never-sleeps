import { Link } from 'react-router-dom';

export default function Logo() {
  return (
    <Link to="/" className="block group">
      <div className="flex items-center gap-2 md:gap-3">
        <div className="relative flex-shrink-0">
          <svg width="44" height="44" viewBox="0 0 50 50" className="transform group-hover:rotate-12 transition-transform md:w-[50px] md:h-[50px]">
            <circle cx="25" cy="25" r="22" fill="#D4A500" />
            <g transform="translate(25, 25)">
              <line x1="-16" y1="-3" x2="16" y2="-3" stroke="#6F5A3A" strokeWidth="2" />
              <line x1="-16" y1="0" x2="16" y2="0" stroke="#6F5A3A" strokeWidth="2" />
              <line x1="-16" y1="3" x2="16" y2="3" stroke="#6F5A3A" strokeWidth="2" />
              <line x1="-16" y1="6" x2="16" y2="6" stroke="#6F5A3A" strokeWidth="2" />
              <line x1="-14" y1="-6" x2="14" y2="-6" stroke="#6F5A3A" strokeWidth="2" />
              <line x1="-14" y1="9" x2="14" y2="9" stroke="#6F5A3A" strokeWidth="2" />
              <line x1="-12" y1="-9" x2="12" y2="-9" stroke="#6F5A3A" strokeWidth="2" />
              <line x1="-12" y1="12" x2="12" y2="12" stroke="#6F5A3A" strokeWidth="2" />
              <line x1="-10" y1="-12" x2="10" y2="-12" stroke="#6F5A3A" strokeWidth="1.5" />
              <line x1="-10" y1="15" x2="10" y2="15" stroke="#6F5A3A" strokeWidth="1.5" />
            </g>
          </svg>
        </div>
        <div className="font-display text-lg md:text-xl lg:text-2xl text-warm-cream tracking-wide leading-none" style={{ textShadow: '2px 2px 0px rgba(0,0,0,0.3)' }}>
          CRUST NEVER SLEEPS
        </div>
      </div>
    </Link>
  );
}
