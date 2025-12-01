import CircleBadge from '../components/CircleBadge';
import WavyLine from '../components/WavyLine';
import BlobShape from '../components/BlobShape';
import { Heart, Sparkles, Clock, Users } from 'lucide-react';

export default function About() {
  return (
    <div className="pt-24 pb-20">
      <div className="bg-brown-700 text-warm-cream py-20 relative overflow-hidden">
        <BlobShape variant={2} color="#FFE24D" className="absolute top-10 right-10 opacity-25" size={300} />
        <div className="container mx-auto px-6 text-center relative z-10">
          <WavyLine color="#FFE24D" className="max-w-md mx-auto mb-8" />
          <h1 className="mb-6 text-shadow">Dawn & Jonathan</h1>
          <p className="text-2xl text-warm-cream font-heading max-w-2xl mx-auto">
            The Weekend Bakers
          </p>
        </div>
      </div>

      <div className="container mx-auto px-6 py-20">
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 items-center mb-20">
          <div>
            <img
              src="/dawn-and-jonathan.jpg"
              alt="Dawn and Jonathan, the bakers behind Crust Never Sleeps"
              className="rounded-3xl shadow-xl w-full"
            />
          </div>
          <div>
            <h2 className="text-brown-800 mb-6">Our Story</h2>
            <div className="space-y-4 text-brown-700 text-lg leading-relaxed">
              <p>
                We're Dawn and Jonathan. Every weekend, we wake up way too early to bake everything from scratch. No
                shortcuts, just love and really good butter.
              </p>
              <p>
                Our little bakery on Sardis Road has become a gathering spot for neighbors, visitors, and anyone who
                appreciates a proper croissant. We started this journey with a simple belief: if you're going to make
                something, make it right.
              </p>
              <p>
                Being weekend-only isn't just about our sanity (though it helps). It means every item is special. Every
                batch is limited. Every visit is an occasion. We're not trying to feed the masses—we're trying to make
                your Saturday morning a little more magical.
              </p>
            </div>
          </div>
        </div>

        <div className="bg-golden-100 rounded-3xl p-12 mb-20 relative overflow-hidden">
          <BlobShape variant={1} color="#FFFCF7" className="absolute -top-10 -right-10 opacity-40" size={200} />
          <h2 className="text-brown-800 text-center mb-8 relative z-10">What We Believe In</h2>
          <WavyLine color="#9A8268" className="max-w-xs mx-auto mb-12 relative z-10" />
          <div className="flex flex-wrap justify-center items-center gap-12 relative z-10">
            <CircleBadge text="Quality Ingredients" icon={Heart} size="md" color="brown" />
            <CircleBadge text="Small Batches" icon={Sparkles} size="md" color="cream" />
            <CircleBadge text="Community First" icon={Users} size="md" color="brown" />
            <CircleBadge text="Weekend Magic" icon={Clock} size="md" color="cream" />
          </div>
        </div>

        <div className="bg-brown-700 text-warm-cream rounded-3xl p-12 text-center relative overflow-hidden">
          <BlobShape variant={3} color="#FFE24D" className="absolute bottom-0 right-0 opacity-15" size={250} />
          <blockquote className="font-heading text-2xl md:text-3xl mb-6 leading-relaxed relative z-10">
            "Where do we see ourselves in five years? Celebrating the five-year anniversary of someone discovering our
            pumpernickel."
          </blockquote>
          <p className="text-golden-200 font-heading relative z-10">— Jonathan, probably</p>
        </div>
      </div>
    </div>
  );
}
