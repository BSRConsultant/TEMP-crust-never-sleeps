interface ItemCardProps {
  name: string;
  description: string;
  category?: string;
  isSpecial?: boolean;
  image?: string;
}

const getCategoryColors = (category: string) => {
  switch (category) {
    case 'Pastries':
      return {
        border: 'border-l-coral-400',
        badge: 'bg-coral-100 text-coral-700',
        special: 'bg-coral-500 text-warm-cream',
        shadow: 'group-hover:shadow-coral-200',
        glow: 'group-hover:ring-2 group-hover:ring-coral-300/50',
      };
    case 'Breads':
      return {
        border: 'border-l-golden-400',
        badge: 'bg-golden-100 text-golden-700',
        special: 'bg-golden-500 text-brown-800',
        shadow: 'group-hover:shadow-golden-200',
        glow: 'group-hover:ring-2 group-hover:ring-golden-300/50',
      };
    case 'Sweet Treats':
      return {
        border: 'border-l-cherry-400',
        badge: 'bg-cherry-100 text-cherry-700',
        special: 'bg-cherry-500 text-warm-cream',
        shadow: 'group-hover:shadow-cherry-200',
        glow: 'group-hover:ring-2 group-hover:ring-cherry-300/50',
      };
    case 'Savory':
      return {
        border: 'border-l-sage-500',
        badge: 'bg-sage-100 text-sage-700',
        special: 'bg-sage-600 text-warm-cream',
        shadow: 'group-hover:shadow-sage-200',
        glow: 'group-hover:ring-2 group-hover:ring-sage-300/50',
      };
    case 'Seasonal':
      return {
        border: 'border-l-coral-500',
        badge: 'bg-coral-50 text-coral-800',
        special: 'bg-coral-600 text-warm-cream',
        shadow: 'group-hover:shadow-coral-300',
        glow: 'group-hover:ring-2 group-hover:ring-coral-400/50',
      };
    default:
      return {
        border: 'border-l-brown-400',
        badge: 'bg-golden-100 text-brown-700',
        special: 'bg-brown-600 text-warm-cream',
        shadow: 'group-hover:shadow-brown-200',
        glow: 'group-hover:ring-2 group-hover:ring-brown-300/50',
      };
  }
};

export default function ItemCard({ name, description, category, isSpecial, image }: ItemCardProps) {
  const colors = getCategoryColors(category || '');

  return (
    <div className={`bg-warm-beige rounded-3xl overflow-hidden shadow-lg hover:shadow-xl hover:scale-105 hover:rotate-1 transition-all duration-300 group border-2 border-brown-200 border-l-8 ${colors.border} ${colors.glow} ${colors.shadow}`}>
      {image && (
        <div className="aspect-[4/3] overflow-hidden bg-golden-100">
          <img
            src={image}
            alt={name}
            className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-300"
          />
        </div>
      )}
      <div className="p-6">
        <div className="flex items-start justify-between gap-2 mb-2">
          <h3 className="text-xl font-heading font-bold text-brown-800">{name}</h3>
          {isSpecial && (
            <span className={`${colors.special} text-xs px-3 py-1 rounded-full font-heading font-bold whitespace-nowrap`}>
              Weekend Special
            </span>
          )}
        </div>
        <p className="text-brown-700 mb-3 leading-relaxed">{description}</p>
        {category && (
          <span className={`inline-block ${colors.badge} px-3 py-1 rounded-full text-sm font-heading font-semibold`}>
            {category}
          </span>
        )}
      </div>
    </div>
  );
}
