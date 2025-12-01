import CircleBadge from '../components/CircleBadge';
import WavyLine from '../components/WavyLine';
import BlobShape from '../components/BlobShape';
import { Coffee, Award, Clock, Instagram, Star, Heart, ChevronDown, ChevronUp } from 'lucide-react';
import { useState } from 'react';
import { businessData } from '../data/businessData';

export default function Home() {
  const [showAllPhotos, setShowAllPhotos] = useState(false);

  const instagramPhotos = [
    'https://places.googleapis.com/v1/places/ChIJ0-0UAkKNWYgRp0nv5c6BbYw/photos/AWn5SU6VEtkOIK4T_cLk9ZefHfqBGuYnunQoEycDU3EpCVvfmPO-CAZkce2SWmMJmqeSTqra6TeDR4ki8LhvEVobzqXTHOXvooqqVZK-cYxdWUancBmtxqKBpoglTeyVtbgfjZ-6-GIih0XGgn2I7Wy8dICCATLw71OWfNsoZFLrRMIeLQ3v7lzTZyCtIu6kzvJfnXNyuKrhWSOmFypJHJUGbMeU8b9am5wUHz4S0R4fywQudlw_cjljdWULBAc41Q-tpUbJbMFmk9R_ZqjSLhu6GMHoH1WChc2zy97iwqtQObZlug/media?maxWidthPx=1600&key=AIzaSyC77Dy_srmbCx4eoXthXdpVUWNniuRCWMk',
    'https://places.googleapis.com/v1/places/ChIJ0-0UAkKNWYgRp0nv5c6BbYw/photos/AWn5SU7LI_e2JqbrAeSf3xg8VrEbITgeHcEP3GlhM52VO3RLjtlss1GAEBLMeRx84KNPEIX5hszFk-oKtI17jktj9v1rzM3o6LZ1heNF5qXXwcWj3sQWsF-kc96AnPbl_BMX9pT9hywBlEv1gJEKanmsZav4UDR4q7Zvo1XiG5Fm27VuH-bZnqawB5xRIsuG18d65URSq5Hf_AJIMAC-ZLK7wl1j3lZHQuntGBC1VvrvuEgyof-FzyQRiAtkq8nkh82g3F-aJSx1PwSHo41BXRz5FVYsSX9iKXDyTmcwoTXo74e5Jw/media?maxWidthPx=1600&key=AIzaSyC77Dy_srmbCx4eoXthXdpVUWNniuRCWMk',
    'https://places.googleapis.com/v1/places/ChIJ0-0UAkKNWYgRp0nv5c6BbYw/photos/AWn5SU4coD9gGozLFQtpjtAIvo5NO7sSBHxH97BjwgSl5WSypOd6RaD1x8xQ9msAIW3QxWEkeIzbh9RT0IjQOq-NZ_GM9xaKpEt8L4F0J6Lq1gWLChAVJsa44Aoo3SqnG_21K17oaGiomYeNoDJBCWyP6aWz5cIFFBc3MR4EZbm4cdPo1fEn8GTaFt_U1kBGzFv_uuBr3J8CcYjYt30PHrdyD79fu5zNrkmSMh0oClRnwxpTK4JXiShI05PAiWrkt7rC_UF-1BegrRc94gvRcUFpRhoL-HQE1yorZyTjNeYIuFyUgRM-P7laPVQHt_zLwlY1zqVkRVAXOYcedt3yWdcD6JA71sW-Z4lPZZJ_TfafmauQttkQh56DYp11AgWcUHeR1xG0E1XQyFfP9EY6PEddNixGNC4K8NIhH1yimD3qfua70njW/media?maxWidthPx=1600&key=AIzaSyC77Dy_srmbCx4eoXthXdpVUWNniuRCWMk',
    'https://places.googleapis.com/v1/places/ChIJ0-0UAkKNWYgRp0nv5c6BbYw/photos/AWn5SU458ij73Ch7AhcOT37aC0DZLcn7jCesv1EqeyQl1hdUidm_AAFkKmrQc10DcmDXDZOnPU3j81XwF39NBRV9zcNYWVaWCOO9emeSzuHtOC_oMbvIYrC0GD9N8KiS8nZ8QuD0p45lt5z83zeUtNjo8-Zb_Ie04ZHzc6suzEdvDwHqyXWXnIirEu0eUTVXib0VMDYOE4bs-Xntv7ZKfmbIAllQjosbv_xvCFjXeBdF_sGxUvuVRbOudAt0WIxvbZZPIgMpU7OmbXYtN-FqwpnmsnrlhqKLkjjTnjiqKhJlchWL-V731zVFwQi5bA7MR8q8CUDVPFG7RlHS1O8uJqnXADfyUun0VS_b4rteGQEVszr7hgDZQwYXSEHAFyaqiGbPp6SCfBB4_tZs-k8zQGVfe-wcI_Rjc23PHm_uV6AFP-IuIQ/media?maxWidthPx=1600&key=AIzaSyC77Dy_srmbCx4eoXthXdpVUWNniuRCWMk',
    '/pastry-apple-cider-morning-buns.jpg',
    '/pastry-butter-croissant-closeup.jpg',
  ];

  const additionalPhotos = [
    { src: '/pastry-everything-croissants.jpg', category: 'Pastry' },
    { src: '/pastry-glazed-apple-tarts.jpg', category: 'Pastry' },
    { src: '/pastry-sausage-puff-tarts.jpg', category: 'Pastry' },
    { src: '/pastry-smores-croissants.png', category: 'Pastry' },
    { src: '/pastry-tomato-basil-croissants.jpg', category: 'Pastry' },
    { src: '/pastry-croissant-cross-section.png', category: 'Pastry' },
    { src: '/bread-seeded-sourdough-trio.jpg', category: 'Bread' },
    { src: '/bread-pumpernickel-trio.jpg', category: 'Bread' },
    { src: '/bread-marble-rye-slices.png', category: 'Bread' },
    { src: '/bread-oat-loaves-cast-iron.jpg', category: 'Bread' },
    { src: '/bread-sourdough-cooling-rack.png', category: 'Bread' },
    { src: '/bread-charcuterie-sourdough.jpg', category: 'Bread' },
    { src: '/cookie-chocolate-sea-salt.jpg', category: 'Treats' },
    { src: '/pretzel-everything-pile.png', category: 'Treats' },
    { src: '/scene-farmers-market-display.jpg', category: 'Behind the Scenes' },
  ];

  return (
    <div className="overflow-hidden">
      <section className="relative min-h-screen flex items-center justify-center pt-24 pb-16">
        <div
          className="absolute inset-0 bg-cover bg-center"
          style={{
            backgroundImage: `url('https://places.googleapis.com/v1/places/ChIJ0-0UAkKNWYgRp0nv5c6BbYw/photos/AWn5SU6VEtkOIK4T_cLk9ZefHfqBGuYnunQoEycDU3EpCVvfmPO-CAZkce2SWmMJmqeSTqra6TeDR4ki8LhvEVobzqXTHOXvooqqVZK-cYxdWUancBmtxqKBpoglTeyVtbgfjZ-6-GIih0XGgn2I7Wy8dICCATLw71OWfNsoZFLrRMIeLQ3v7lzTZyCtIu6kzvJfnXNyuKrhWSOmFypJHJUGbMeU8b9am5wUHz4S0R4fywQudlw_cjljdWULBAc41Q-tpUbJbMFmk9R_ZqjSLhu6GMHoH1WChc2zy97iwqtQObZlug/media?maxWidthPx=1600&key=AIzaSyC77Dy_srmbCx4eoXthXdpVUWNniuRCWMk')`,
          }}
        />
        <div className="absolute inset-0 bg-brown-700/75" />

        <BlobShape variant={1} color="#FFE24D" className="absolute top-20 right-10 opacity-40" size={300} />
        <BlobShape variant={2} color="#FF8F6E" className="absolute bottom-20 left-10 opacity-35" size={250} />

        <div className="container mx-auto px-6 text-center relative z-10">
          <WavyLine color="#FFE24D" className="max-w-md mx-auto mb-8" />
          <h1 className="mb-6 text-warm-cream text-shadow">
            WEEKEND PASTRY MAGIC
          </h1>
          <p className="text-xl md:text-2xl mb-12 text-warm-cream font-heading max-w-2xl mx-auto">
            Artisan croissants, breads & treats in West Asheville. Open Saturday 8–2, Sunday 9–2.
          </p>
          <WavyLine color="#F4C542" className="max-w-md mx-auto mb-12" />

          <div className="flex flex-col sm:flex-row gap-8 justify-center items-center">
            <CircleBadge text="See Menu" size="lg" color="golden" withDots to="/menu" />
            <CircleBadge text="Visit Us" size="lg" color="cream" withDots to="/visit" />
          </div>
        </div>
      </section>

      <section className="py-20 bg-golden-100 relative overflow-hidden">
        <BlobShape variant={3} color="#FFFCF7" className="absolute -top-20 -left-20 opacity-60" size={400} />
        <BlobShape variant={1} color="#FFE8E0" className="absolute -bottom-20 -right-20 opacity-50" size={350} />

        <div className="container mx-auto px-6 relative z-10">
          <h2 className="text-center mb-4 text-brown-800">Why We're Special</h2>
          <WavyLine color="#9A8268" className="max-w-xs mx-auto mb-12" />

          <div className="flex flex-wrap justify-center items-center gap-12 md:gap-16">
            <CircleBadge text="Small Batch" icon={Coffee} size="md" color="brown" />
            <CircleBadge text="Hidden Gem" icon={Award} size="md" color="cream" />
            <CircleBadge text="Weekend Only" icon={Clock} size="md" color="brown" />
          </div>
        </div>
      </section>

      <section className="py-20 bg-warm-cream relative">
        <div className="container mx-auto px-6">
          <WavyLine color="#FFE24D" className="max-w-md mx-auto mb-8" />
          <h2 className="text-center mb-4 text-brown-800">This Weekend's Hits</h2>
          <p className="text-center text-brown-600 mb-12 max-w-2xl mx-auto font-heading text-lg">
            Our menu changes weekly. Here's what we're excited about right now!
          </p>

          <div className="grid grid-cols-1 md:grid-cols-2 gap-8 max-w-4xl mx-auto mb-12">
            <div className="bg-golden-50 rounded-3xl p-8 shadow-lg transform hover:-rotate-1 transition-transform">
              <h3 className="text-brown-800 mb-3">Chocolate Croissant</h3>
              <p className="text-brown-700 leading-relaxed">
                Flaky, buttery layers wrapped around rich dark chocolate. The best you'll ever have.
              </p>
              <div className="mt-4 inline-block bg-brown-600 text-warm-cream px-4 py-1 rounded-full text-sm font-heading font-semibold">
                Weekend Special
              </div>
            </div>

            <div className="bg-coral-50 rounded-3xl p-8 shadow-lg transform hover:rotate-1 transition-transform">
              <h3 className="text-brown-800 mb-3">Apple Cider Morning Bun</h3>
              <p className="text-brown-700 leading-relaxed">
                Crunchy with sugar, sticky and tart with apple cider. Pure weekend magic.
              </p>
              <div className="mt-4 inline-block bg-brown-600 text-warm-cream px-4 py-1 rounded-full text-sm font-heading font-semibold">
                Weekend Special
              </div>
            </div>

            <div className="bg-coral-50 rounded-3xl p-8 shadow-lg transform hover:rotate-1 transition-transform">
              <h3 className="text-brown-800 mb-3">Dulce de Leche Brownies</h3>
              <p className="text-brown-700 leading-relaxed">
                Chocolatey, fudgey, with a little hint of salt. Worth coming back for.
              </p>
            </div>

            <div className="bg-golden-50 rounded-3xl p-8 shadow-lg transform hover:-rotate-1 transition-transform">
              <h3 className="text-brown-800 mb-3">Black Garlic Gouda Bread</h3>
              <p className="text-brown-700 leading-relaxed">
                Savory sourdough with black garlic and aged gouda. Pairs perfectly with everything.
              </p>
            </div>
          </div>

          <div className="flex justify-center">
            <CircleBadge text="Full Menu" size="md" color="golden" to="/menu" />
          </div>
        </div>
      </section>

      <section className="py-20 bg-brown-700 text-warm-cream relative overflow-hidden">
        <BlobShape variant={2} color="#FFE24D" className="absolute top-10 right-10 opacity-25" size={300} />

        <div className="relative z-10">
          <div className="text-center mb-12">
            <div className="flex justify-center gap-2 mb-4">
              {[...Array(5)].map((_, i) => (
                <Star key={i} size={32} className="fill-golden-300 text-golden-300" />
              ))}
            </div>
            <h2 className="font-heading text-2xl mb-2">What Our Customers Say</h2>
          </div>

          <div className="relative">
            <div className="absolute left-0 top-0 bottom-0 w-32 bg-gradient-to-r from-brown-700 to-transparent z-10" />
            <div className="absolute right-0 top-0 bottom-0 w-32 bg-gradient-to-l from-brown-700 to-transparent z-10" />

            <div className="overflow-hidden">
              <div className="flex gap-6 animate-scroll hover:pause-animation">
                {[...businessData.reviews, ...businessData.reviews].map((review, index) => (
                  <div
                    key={index}
                    className="flex-none w-[500px] bg-brown-600/50 backdrop-blur-sm rounded-2xl p-6 border border-golden-300/20"
                  >
                    <div className="flex gap-1 mb-3">
                      {[...Array(5)].map((_, i) => (
                        <Star key={i} size={16} className="fill-golden-300 text-golden-300" />
                      ))}
                    </div>
                    <p className="text-warm-cream/90 mb-4 leading-relaxed line-clamp-4">
                      "{review.text}"
                    </p>
                    <p className="text-golden-200 font-heading">— {review.author}</p>
                  </div>
                ))}
              </div>
            </div>
          </div>

          <div className="flex justify-center mt-12">
            <CircleBadge text="Read Reviews" size="md" color="golden" to="/reviews" />
          </div>
        </div>
      </section>

      <section className="py-20 bg-warm-cream">
        <div className="container mx-auto px-6">
          <a
            href="https://www.instagram.com/crustneversleepsbakery"
            target="_blank"
            rel="noopener noreferrer"
            className="flex items-center justify-center gap-4 mb-4 hover:opacity-80 transition-opacity"
          >
            <Instagram size={40} className="text-brown-600" />
            <h2 className="text-brown-800">Follow Us</h2>
          </a>
          <WavyLine color="#F4C542" className="max-w-xs mx-auto mb-12" />

          <div className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-6 gap-4 mb-12">
            {instagramPhotos.map((photo, index) => (
              <a
                key={index}
                href="https://www.instagram.com/crustneversleepsbakery"
                target="_blank"
                rel="noopener noreferrer"
                className="aspect-square overflow-hidden rounded-3xl hover:scale-105 transition-transform duration-300 shadow-lg"
              >
                <img src={photo} alt={`Instagram post ${index + 1}`} className="w-full h-full object-cover" />
              </a>
            ))}
          </div>

          {showAllPhotos && (
            <div className="mb-12">
              <div className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-4 gap-4">
                {additionalPhotos.map((photo, index) => (
                  <div
                    key={index}
                    className="relative aspect-square overflow-hidden rounded-3xl hover:scale-105 transition-transform duration-300 shadow-lg group"
                  >
                    <img
                      src={photo.src}
                      alt={photo.category}
                      className="w-full h-full object-cover"
                    />
                    <div className="absolute inset-0 bg-brown-800/0 group-hover:bg-brown-800/60 transition-all duration-300 flex items-end p-4">
                      <span className="text-warm-cream font-heading font-semibold opacity-0 group-hover:opacity-100 transition-opacity duration-300">
                        {photo.category}
                      </span>
                    </div>
                  </div>
                ))}
              </div>
            </div>
          )}

          <div className="text-center space-y-6">
            <button
              onClick={() => setShowAllPhotos(!showAllPhotos)}
              className="inline-flex items-center gap-2 bg-golden-200 text-brown-800 px-6 py-3 rounded-full font-heading font-bold hover:bg-golden-300 transition-all hover:scale-105 border-2 border-brown-600"
            >
              {showAllPhotos ? (
                <>
                  <ChevronUp size={20} />
                  Show Less
                </>
              ) : (
                <>
                  <ChevronDown size={20} />
                  View All Our Creations
                </>
              )}
            </button>

            <div>
              <a
                href="https://www.instagram.com/crustneversleepsbakery"
                target="_blank"
                rel="noopener noreferrer"
                className="inline-block bg-brown-600 text-warm-cream px-8 py-4 rounded-full font-heading font-bold hover:bg-brown-700 transition-all hover:scale-110 border-4 border-brown-800 uppercase"
              >
                @crustneversleepsbakery
              </a>
            </div>
          </div>
        </div>
      </section>
    </div>
  );
}
