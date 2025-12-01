import TestimonialCard from '../components/TestimonialCard';
import WavyLine from '../components/WavyLine';
import BlobShape from '../components/BlobShape';
import { Star } from 'lucide-react';

export default function Reviews() {
  const reviews = [
    {
      author: 'D Vello',
      rating: 5,
      text: "The chocolate croissant and raspberry cream cheese croissant were really good. But the star of the show were the dulce de leche brownies. OMG. Just chocolately, fudgey, with a little hint of salt. We stopped by the very next day to get MORE brownies on our way out of town! What a hidden gem with the sweetest owners.",
      timeAgo: '2 weeks ago',
    },
    {
      author: 'Elizabeth S',
      rating: 5,
      text: "Finally a bakery with exceptional baked goods! I'm a classically trained pastry chef and frequently find myself disappointed, but I can say with certainty that this place is doing it right. You can taste and feel the difference when top notch ingredients are being used. Worth the drive, worth the price, worth the wait!",
      timeAgo: '2 weeks ago',
    },
    {
      author: 'Lisa Schwartz',
      rating: 5,
      text: 'The Apple Cider Morning Bun was amazing. Crunchy with sugar, sticky and tart with apple cider. And the black garlic/gouda bread, the pretzels… nomnomnom.',
      timeAgo: '2 months ago',
    },
    {
      author: 'Elijah',
      rating: 5,
      text: "This is Asheville's best hidden gem. After trying many pastries from various bakeries, I can say that this one is going to be my go-to from now on. The chocolate croissant is the best I've ever had. Everything was delicious - especially paired with coffee. Highly recommend!",
      timeAgo: 'a year ago',
    },
    {
      author: 'Courtney Cogswell',
      rating: 5,
      text: "Unbelievably delicious bread, pastries, cookies... Stopped here on a whim and left with a box of savory, a box of sweet treats, and a loaf of bread. I'm in love with the pizza pretzel and don't get me started on the morning bun. So flaky, light and texture is outstanding on every single thing. Absolutely fantastic!",
      timeAgo: '9 months ago',
    },
    {
      author: 'Steve K',
      rating: 5,
      text: 'Everything we tried was fantastic. The croissants are buttery and perfectly flaky. The breads have incredible flavor and texture. This is what a real bakery should be - small batch, high quality, and worth every penny.',
      timeAgo: '3 months ago',
    },
  ];

  return (
    <div className="pt-24 pb-20">
      <div className="bg-brown-700 text-warm-cream py-20 relative overflow-hidden">
        <BlobShape variant={1} color="#FFE24D" className="absolute top-10 right-10 opacity-25" size={300} />
        <div className="container mx-auto px-6 text-center relative z-10">
          <div className="inline-flex items-center gap-2 bg-golden-300/20 px-6 py-3 rounded-full mb-6">
            <span className="text-6xl font-display text-golden-300">5.0</span>
            <div className="text-left">
              <div className="flex items-center gap-1">
                {[...Array(5)].map((_, i) => (
                  <Star key={i} size={20} className="fill-golden-300 text-golden-300" />
                ))}
              </div>
              <p className="text-sm text-warm-cream/90 mt-1 font-heading">Based on 129 reviews</p>
            </div>
          </div>
          <h1 className="mb-4 text-shadow">Rave Reviews</h1>
          <WavyLine color="#FFE24D" className="max-w-md mx-auto mb-6" />
          <p className="text-xl text-warm-cream font-heading max-w-2xl mx-auto">
            Don't just take our word for it. Here's what our neighbors have to say.
          </p>
        </div>
      </div>

      <div className="container mx-auto px-6 py-20">
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
          {reviews.map((review, index) => (
            <TestimonialCard key={index} {...review} />
          ))}
        </div>

        <div className="mt-16 text-center bg-golden-100 rounded-3xl p-8">
          <p className="text-brown-800 text-lg mb-4 font-heading font-semibold">
            Want to share your experience?
          </p>
          <a
            href="https://www.google.com/maps/place/Crust+Never+Sleeps/@35.5267521,-82.611865,17z/data=!4m8!3m7!1s0x88598d420214edd3:0x8c6d81cee5ef49a7!8m2!3d35.5267521!4d-82.6092901!9m1!1b1!16s%2Fg%2F11s8wm6c_f?entry=ttu&g_ep=EgoyMDI1MTEyMy4xIKXMDSoASAFQAw%3D%3D"
            target="_blank"
            rel="noopener noreferrer"
            className="inline-block bg-golden-300 text-brown-800 px-8 py-4 rounded-full font-heading font-bold hover:bg-golden-400 transition-all hover:shadow-xl hover:scale-110 border-4 border-brown-800 uppercase"
          >
            Leave a Review on Google
          </a>
        </div>
      </div>
    </div>
  );
}
