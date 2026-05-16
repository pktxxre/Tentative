import Image from 'next/image';
import Link from 'next/link';
import Navbar from '@/components/Navbar';
import Footer from '@/components/Footer';

export default function HomePage() {
  return (
    <div className="flex flex-col min-h-screen">
      {/* Hero */}
      <section className="relative min-h-screen flex flex-col">
        <Image
          src="https://images.unsplash.com/photo-1469854523086-cc02fe5d8800?w=1600&q=80"
          alt="Mountain landscape"
          fill
          className="object-cover"
          priority
          sizes="100vw"
        />
        <div className="absolute inset-0 bg-black/50" />
        <Navbar />
        <div className="relative z-10 flex flex-col items-center justify-center flex-1 px-4 text-center">
          <h1 className="text-5xl md:text-6xl font-semibold text-white max-w-3xl leading-tight mb-6">
            Real Experiences from Real Park Employees
          </h1>
          <p className="text-lg text-white/80 mb-10 max-w-xl">
            Honest insights from the people who know these parks best.
          </p>
          <div className="w-full max-w-xl">
            <input
              type="text"
              placeholder="Search for a national park..."
              className="w-full px-6 py-4 rounded-full text-gray-800 text-base bg-white shadow-lg outline-none focus:ring-2"
              style={{ '--tw-ring-color': '#B0C171' } as React.CSSProperties}
            />
          </div>
        </div>
      </section>

      {/* What is this section */}
      <section className="bg-white py-20">
        <div className="max-w-6xl mx-auto px-8 flex flex-col md:flex-row items-center gap-12">
          <div className="flex-1">
            <h2 className="text-3xl font-semibold text-gray-900 mb-4">
              So what exactly is this?
            </h2>
            <p className="text-gray-600 leading-relaxed text-base">
              Tentative is a platform built by and for national park employees. Whether you worked a summer
              season at Yellowstone or spent years as a ranger in the Smoky Mountains, your experience
              matters. We give park workers a place to share candid, honest reviews about what it&apos;s really
              like to live and work inside America&apos;s most beloved wild places — from hiring processes and
              housing conditions to the trails you&apos;ll hike on your days off.
            </p>
            <p className="text-gray-600 leading-relaxed text-base mt-4">
              No corporate spin. No tourism fluff. Just real stories from the people on the ground.
            </p>
            <Link
              href="/browse"
              className="inline-block mt-6 px-6 py-3 rounded-lg text-white font-medium"
              style={{ backgroundColor: '#355A32' }}
            >
              Browse Reviews
            </Link>
          </div>
          <div className="flex-1">
            <div className="relative h-72 rounded-xl overflow-hidden shadow-lg">
              <Image
                src="https://images.unsplash.com/photo-1501854140801-50d01698950b?w=800&q=80"
                alt="Nature scene"
                fill
                className="object-cover"
                sizes="(max-width: 768px) 100vw, 50vw"
              />
            </div>
          </div>
        </div>
      </section>

      {/* Trail Sign CTA */}
      <section className="relative h-96 flex items-center justify-center overflow-hidden">
        <Image
          src="https://images.unsplash.com/photo-1500534314209-a25ddb2bd429?w=1600&q=80"
          alt="Mountain meadow"
          fill
          className="object-cover"
          sizes="100vw"
        />
        <div className="absolute inset-0 bg-black/20" />
        <div className="relative z-10 flex flex-col items-center">
          <div className="flex flex-col items-center">
            {/* Browse sign - arrow pointing right */}
            <Link
              href="/browse"
              className="text-white font-semibold text-base shadow-lg flex items-center"
              style={{
                backgroundColor: '#8B5E3C',
                padding: '12px 40px 12px 24px',
                clipPath: 'polygon(0% 0%, 88% 0%, 100% 50%, 88% 100%, 0% 100%)',
                minWidth: '200px',
              }}
            >
              Browse Parks &rarr;
            </Link>
            {/* Post segment between signs */}
            <div className="w-3 h-5" style={{ backgroundColor: '#6B4423' }} />
            {/* Share sign - arrow pointing left */}
            <Link
              href="/review"
              className="text-white font-semibold text-base shadow-lg flex items-center justify-end"
              style={{
                backgroundColor: '#8B5E3C',
                padding: '12px 24px 12px 40px',
                clipPath: 'polygon(12% 0%, 100% 0%, 100% 100%, 12% 100%, 0% 50%)',
                minWidth: '200px',
              }}
            >
              &larr; Share Your Story
            </Link>
            {/* Post base */}
            <div className="w-3 h-16" style={{ backgroundColor: '#6B4423' }} />
          </div>
        </div>
      </section>

      <Footer />
    </div>
  );
}
