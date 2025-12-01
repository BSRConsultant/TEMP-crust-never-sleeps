import { Star } from 'lucide-react';

interface TestimonialCardProps {
  author: string;
  rating: number;
  text: string;
  timeAgo: string;
}

export default function TestimonialCard({ author, rating, text, timeAgo }: TestimonialCardProps) {
  return (
    <div className="bg-warm-beige rounded-3xl p-8 shadow-lg hover:shadow-xl hover:scale-105 hover:rotate-1 transition-all duration-300">
      <div className="flex items-center gap-1 mb-4">
        {[...Array(5)].map((_, i) => (
          <Star
            key={i}
            size={20}
            className={i < rating ? 'fill-golden-400 text-golden-400' : 'text-brown-300'}
          />
        ))}
      </div>
      <p className="text-brown-700 leading-relaxed mb-4">"{text}"</p>
      <div className="flex items-center justify-between text-sm">
        <p className="font-heading font-bold text-brown-800">{author}</p>
        <p className="text-brown-600">{timeAgo}</p>
      </div>
    </div>
  );
}
