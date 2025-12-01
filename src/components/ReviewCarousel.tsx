import { useState, useRef, useEffect } from 'react';
import { Star, ChevronLeft, ChevronRight } from 'lucide-react';

interface Review {
  author: string;
  rating: number;
  text: string;
  timeAgo: string;
}

interface ReviewCarouselProps {
  reviews: Review[];
}

export default function ReviewCarousel({ reviews }: ReviewCarouselProps) {
  const [currentIndex, setCurrentIndex] = useState(0);
  const [isDragging, setIsDragging] = useState(false);
  const [startX, setStartX] = useState(0);
  const [translateX, setTranslateX] = useState(0);
  const containerRef = useRef<HTMLDivElement>(null);

  const goToNext = () => {
    setCurrentIndex((prev) => (prev + 1) % reviews.length);
  };

  const goToPrev = () => {
    setCurrentIndex((prev) => (prev - 1 + reviews.length) % reviews.length);
  };

  const goToIndex = (index: number) => {
    setCurrentIndex(index);
  };

  const handleTouchStart = (e: React.TouchEvent) => {
    setIsDragging(true);
    setStartX(e.touches[0].clientX);
  };

  const handleMouseDown = (e: React.MouseEvent) => {
    setIsDragging(true);
    setStartX(e.clientX);
  };

  const handleTouchMove = (e: React.TouchEvent) => {
    if (!isDragging) return;
    const currentX = e.touches[0].clientX;
    const diff = currentX - startX;
    setTranslateX(diff);
  };

  const handleMouseMove = (e: React.MouseEvent) => {
    if (!isDragging) return;
    const currentX = e.clientX;
    const diff = currentX - startX;
    setTranslateX(diff);
  };

  const handleDragEnd = () => {
    if (!isDragging) return;
    setIsDragging(false);

    const threshold = 50;
    if (translateX > threshold) {
      goToPrev();
    } else if (translateX < -threshold) {
      goToNext();
    }
    setTranslateX(0);
  };

  useEffect(() => {
    const handleMouseUp = () => handleDragEnd();
    if (isDragging) {
      document.addEventListener('mouseup', handleMouseUp);
      return () => document.removeEventListener('mouseup', handleMouseUp);
    }
  }, [isDragging, translateX]);

  useEffect(() => {
    const handleKeyDown = (e: KeyboardEvent) => {
      if (e.key === 'ArrowLeft') goToPrev();
      if (e.key === 'ArrowRight') goToNext();
    };
    window.addEventListener('keydown', handleKeyDown);
    return () => window.removeEventListener('keydown', handleKeyDown);
  }, []);

  return (
    <div className="relative max-w-6xl mx-auto px-4 sm:px-8">
      <div className="relative overflow-hidden" ref={containerRef}>
        <div
          className="flex transition-transform duration-300 ease-out touch-pan-y"
          style={{
            transform: `translateX(calc(-${currentIndex * 100}% + ${translateX}px))`,
            cursor: isDragging ? 'grabbing' : 'grab',
          }}
          onTouchStart={handleTouchStart}
          onTouchMove={handleTouchMove}
          onTouchEnd={handleDragEnd}
          onMouseDown={handleMouseDown}
          onMouseMove={handleMouseMove}
          onMouseLeave={handleDragEnd}
        >
          {reviews.map((review, index) => (
            <div
              key={index}
              className="flex-none w-full px-2 sm:px-4"
              style={{ userSelect: isDragging ? 'none' : 'auto' }}
            >
              <div className="bg-brown-600/50 backdrop-blur-sm rounded-2xl p-6 sm:p-8 border border-golden-300/20 mx-auto max-w-2xl">
                <div className="flex gap-1 mb-3">
                  {[...Array(5)].map((_, i) => (
                    <Star key={i} size={16} className="fill-golden-300 text-golden-300" />
                  ))}
                </div>
                <p className="text-warm-cream/90 mb-4 leading-relaxed text-sm sm:text-base">
                  "{review.text}"
                </p>
                <p className="text-golden-200 font-heading">— {review.author}</p>
              </div>
            </div>
          ))}
        </div>
      </div>

      <button
        onClick={goToPrev}
        className="absolute left-0 top-1/2 -translate-y-1/2 z-20 bg-brown-800/80 hover:bg-brown-800 text-warm-cream p-2 sm:p-3 rounded-full transition-all hover:scale-110 focus:outline-none focus:ring-2 focus:ring-golden-300"
        aria-label="Previous review"
      >
        <ChevronLeft size={20} className="sm:w-6 sm:h-6" />
      </button>

      <button
        onClick={goToNext}
        className="absolute right-0 top-1/2 -translate-y-1/2 z-20 bg-brown-800/80 hover:bg-brown-800 text-warm-cream p-2 sm:p-3 rounded-full transition-all hover:scale-110 focus:outline-none focus:ring-2 focus:ring-golden-300"
        aria-label="Next review"
      >
        <ChevronRight size={20} className="sm:w-6 sm:h-6" />
      </button>

      <div className="flex justify-center gap-2 mt-8" role="tablist" aria-label="Review pagination">
        {reviews.map((_, index) => (
          <button
            key={index}
            onClick={() => goToIndex(index)}
            className={`w-2 h-2 rounded-full transition-all focus:outline-none focus:ring-2 focus:ring-golden-300 ${
              index === currentIndex
                ? 'bg-golden-300 w-8'
                : 'bg-golden-300/40 hover:bg-golden-300/60'
            }`}
            aria-label={`Go to review ${index + 1}`}
            role="tab"
            aria-selected={index === currentIndex}
          />
        ))}
      </div>
    </div>
  );
}
