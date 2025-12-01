import { LucideIcon } from 'lucide-react';

interface FeatureCardProps {
  icon: LucideIcon;
  title: string;
  description: string;
}

export default function FeatureCard({ icon: Icon, title, description }: FeatureCardProps) {
  return (
    <div className="text-center p-6">
      <div className="inline-flex items-center justify-center w-16 h-16 bg-crust/10 rounded-full mb-4">
        <Icon size={32} className="text-crust" />
      </div>
      <h3 className="text-xl font-playfair font-semibold text-midnight mb-2">{title}</h3>
      <p className="text-midnight/70 leading-relaxed">{description}</p>
    </div>
  );
}
