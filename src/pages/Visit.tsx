import OpenBadge from '../components/OpenBadge';
import WavyLine from '../components/WavyLine';
import BlobShape from '../components/BlobShape';
import { MapPin, Phone, Clock, Coffee, Car, Zap, Sunrise, ShoppingBag, Instagram, CreditCard } from 'lucide-react';

export default function Visit() {
  return (
    <div className="pt-24 pb-20">
      <div className="bg-brown-700 text-warm-cream py-20 relative overflow-hidden">
        <BlobShape variant={2} color="#FFE24D" className="absolute top-10 left-10 opacity-25" size={300} />
        <div className="container mx-auto px-6 text-center relative z-10">
          <h1 className="mb-6 text-shadow">Visit Us</h1>
          <WavyLine color="#FFE24D" className="max-w-md mx-auto mb-6" />
          <p className="text-xl text-warm-cream font-heading max-w-2xl mx-auto mb-6">
            Weekend mornings in West Asheville. Come early, come hungry.
          </p>
          <OpenBadge />
        </div>
      </div>

      <div className="container mx-auto px-6 py-20">
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 mb-16">
          <div>
            <div className="aspect-video rounded-lg overflow-hidden shadow-xl">
              <iframe src="https://www.google.com/maps/embed?pb=!1m14!1m8!1m3!1d3247.0908673832837!2d-82.611865!3d35.5267521!3m2!1i1024!2i768!4f13.1!3m3!1m2!1s0x88598d420214edd3%3A0x8c6d81cee5ef49a7!2sCrust%20Never%20Sleeps!5e0!3m2!1sen!2sus!4v1764550788557!5m2!1sen!2sus"
                width="100%"
                height="100%"
                style={{ border: 0 }}
                allowFullScreen
                loading="lazy"
                referrerPolicy="no-referrer-when-downgrade"
                title="Crust Never Sleeps Location"
              />
            </div>
          </div>

          <div className="space-y-8">
            <div>
              <div className="flex items-center gap-3 mb-4">
                <Clock size={28} className="text-cherry" />
                <h2 className="text-2xl text-brown-800">Hours</h2>
              </div>
              <div className="bg-warm-beige rounded-3xl p-6 space-y-3">
                <div className="flex justify-between items-center">
                  <span className="font-heading font-bold text-brown-800">Saturday</span>
                  <span className="text-brown-700">8:00 AM – 2:00 PM</span>
                </div>
                <div className="flex justify-between items-center">
                  <span className="font-heading font-bold text-brown-800">Sunday</span>
                  <span className="text-brown-700">9:00 AM – 2:00 PM</span>
                </div>
                <div className="border-t border-golden-300/20 pt-3 mt-3">
                  <p className="text-golden-600 font-heading font-semibold">Closed Monday through Friday</p>
                  <p className="text-brown-600 text-sm mt-1">(We need rest too!)</p>
                </div>
              </div>
            </div>

            <div>
              <div className="flex items-center gap-3 mb-4">
                <MapPin size={28} className="text-cherry" />
                <h2 className="text-2xl text-brown-800">Location</h2>
              </div>
              <div className="bg-warm-beige rounded-3xl p-6">
                <p className="text-brown-700 mb-2 font-heading">24 Sardis Rd Unit D</p>
                <p className="text-brown-700 mb-4 font-heading">Asheville, NC 28806</p>
                <a
                  href="https://www.google.com/maps/dir//Crust+Never+Sleeps,+24+Sardis+Rd+Unit+D,+Asheville,+NC+28806"
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-block bg-golden-300 text-brown-800 px-6 py-3 rounded-full font-heading font-bold hover:bg-golden-400 transition-all hover:scale-110 border-2 border-brown-800"
                >
                  Get Directions
                </a>
              </div>
            </div>

            <div>
              <div className="flex items-center gap-3 mb-4">
                <Phone size={28} className="text-cherry" />
                <h2 className="text-2xl text-brown-800">Contact</h2>
              </div>
              <div className="bg-warm-beige rounded-3xl p-6">
                <a
                  href="tel:+18286331550"
                  className="text-brown-800 hover:text-golden-500 transition-colors text-lg font-heading font-bold"
                >
                  (828) 633-1550
                </a>
              </div>
            </div>
          </div>
        </div>

        <div className="bg-brown-700 text-warm-cream rounded-3xl p-8 mb-16">
          <h2 className="text-center mb-8">Good to Know</h2>
          <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
            <div className="flex items-start gap-3">
              <Coffee size={24} className="text-golden-300 flex-shrink-0 mt-1" />
              <div>
                <h3 className="font-heading font-bold mb-1">Takeout Only</h3>
                <p className="text-warm-cream/90 text-sm">No indoor seating, but you can enjoy your treats at nearby parks.</p>
              </div>
            </div>
            <div className="flex items-start gap-3">
              <Zap size={24} className="text-golden-300 flex-shrink-0 mt-1" />
              <div>
                <h3 className="font-heading font-bold mb-1">Lines Move Fast</h3>
                <p className="text-warm-cream/90 text-sm">Don't be intimidated! We keep things moving smoothly.</p>
              </div>
            </div>
            <div className="flex items-start gap-3">
              <Car size={24} className="text-golden-300 flex-shrink-0 mt-1" />
              <div>
                <h3 className="font-heading font-bold mb-1">Parking Out Front</h3>
                <p className="text-warm-cream/90 text-sm">Convenient parking available right outside.</p>
              </div>
            </div>
          </div>
        </div>

        <div className="bg-golden-100 rounded-3xl p-8">
          <h2 className="text-brown-800 text-center mb-8">Pro Tips</h2>
          <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
            <div className="flex items-start gap-3">
              <Sunrise size={24} className="text-golden-600 flex-shrink-0 mt-1" />
              <div>
                <h3 className="font-heading font-bold mb-1 text-brown-800">Arrive Early</h3>
                <p className="text-brown-700 text-sm">Our most popular items often sell out by mid-morning.</p>
              </div>
            </div>
            <div className="flex items-start gap-3">
              <ShoppingBag size={24} className="text-golden-600 flex-shrink-0 mt-1" />
              <div>
                <h3 className="font-heading font-bold mb-1 text-brown-800">Bring a Pastry Home for Later</h3>
                <p className="text-brown-700 text-sm">They reheat beautifully (if they last that long).</p>
              </div>
            </div>
            <div className="flex items-start gap-3">
              <Instagram size={24} className="text-golden-600 flex-shrink-0 mt-1" />
              <div>
                <h3 className="font-heading font-bold mb-1 text-brown-800">Check Instagram for Specials</h3>
                <p className="text-brown-700 text-sm">We post weekly updates on what we're baking.</p>
              </div>
            </div>
            <div className="flex items-start gap-3">
              <CreditCard size={24} className="text-golden-600 flex-shrink-0 mt-1" />
              <div>
                <h3 className="font-heading font-bold mb-1 text-brown-800">Cash and Card Accepted</h3>
                <p className="text-brown-700 text-sm">Both payment methods are welcome.</p>
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
