import { MapPin, Phone, Instagram, Facebook } from 'lucide-react';

export default function Footer() {
  return (
    <footer className="bg-brown-700 text-warm-cream py-16">
      <div className="container mx-auto px-6">
        <div className="grid grid-cols-1 md:grid-cols-3 gap-12 mb-8">
          <div>
            <h3 className="text-xl mb-4 font-heading font-bold text-golden-300">Location</h3>
            <div className="flex items-start gap-2 text-warm-cream/90 font-body">
              <MapPin size={20} className="mt-1 flex-shrink-0" />
              <div>
                <p className="mb-2">
                  24 Sardis Rd Unit D<br />
                  Asheville, NC 28806
                </p>
                <a
                  href="https://www.google.com/maps/dir//Crust+Never+Sleeps,+24+Sardis+Rd+Unit+D,+Asheville,+NC+28806"
                  target="_blank"
                  rel="noopener noreferrer"
                  className="text-golden-300 hover:text-golden-200 transition-colors underline"
                >
                  Get Directions
                </a>
              </div>
            </div>
          </div>

          <div>
            <h3 className="text-xl mb-4 font-heading font-bold text-golden-300">Hours</h3>
            <div className="text-warm-cream/90 space-y-1 font-body">
              <p><span className="font-semibold">Saturday:</span> 8:00 AM – 2:00 PM</p>
              <p><span className="font-semibold">Sunday:</span> 9:00 AM – 2:00 PM</p>
              <p className="text-golden-200 italic mt-2">Closed Monday – Friday</p>
            </div>
          </div>

          <div>
            <h3 className="text-xl mb-4 font-heading font-bold text-golden-300">Connect</h3>
            <div className="space-y-3">
              <div className="flex items-center gap-2 text-warm-cream/90">
                <Phone size={20} />
                <a href="tel:+18286331550" className="hover:text-golden-300 transition-colors font-body">
                  (828) 633-1550
                </a>
              </div>
              <div className="flex items-center gap-2 text-warm-cream/90">
                <Instagram size={20} />
                <a
                  href="https://www.instagram.com/crustneversleepsbakery"
                  target="_blank"
                  rel="noopener noreferrer"
                  className="hover:text-golden-300 transition-colors font-body"
                >
                  @crustneversleepsbakery
                </a>
              </div>
              <div className="flex items-center gap-2 text-warm-cream/90">
                <Facebook size={20} />
                <a
                  href="https://www.facebook.com/p/Crust-Never-Sleeps-Bakery-100086646751275/"
                  target="_blank"
                  rel="noopener noreferrer"
                  className="hover:text-golden-300 transition-colors font-body"
                >
                  Crust Never Sleeps Bakery
                </a>
              </div>
            </div>
          </div>
        </div>

        <div className="border-t border-golden-300/20 pt-8 text-center text-warm-cream/70 text-sm font-body">
          <p>Made with flour, butter, and love.</p>
          <p className="mt-2">&copy; {new Date().getFullYear()} Crust Never Sleeps. All rights reserved.</p>
        </div>
      </div>
    </footer>
  );
}
