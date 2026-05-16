'use client';

import Image from 'next/image';
import { useEffect, useState } from 'react';
import Navbar from '@/components/Navbar';
import Footer from '@/components/Footer';
import { getReviews, Review } from '@/lib/reviews';
import StarDisplay from '@/components/StarDisplay';

const ROTATIONS = [-2, 1.5, -1, 2.5, -1.5, 1];

function EmptyCard({ rotation }: { rotation: number }) {
  return (
    <div
      className="bg-white rounded-lg border-2 border-dashed border-gray-300 flex flex-col items-center justify-center p-6 min-h-48"
      style={{ transform: `rotate(${rotation}deg)` }}
    >
      <div className="w-3 h-3 rounded-full bg-gray-300 mb-4" />
      <p className="text-sm text-gray-400 text-center">Your story will appear here</p>
    </div>
  );
}

function ReviewCard({ review, rotation }: { review: Review; rotation: number }) {
  const snippet = review.overallExperience || review.hiringProcess || '';
  const preview = snippet.length > 120 ? snippet.slice(0, 120) + '…' : snippet;

  return (
    <div
      className="bg-white rounded-lg shadow-md p-5 min-h-48 relative"
      style={{ transform: `rotate(${rotation}deg)` }}
    >
      {/* Pushpin */}
      <div
        className="absolute top-3 left-1/2 -translate-x-1/2 w-3 h-3 rounded-full border-2 border-gray-300"
        style={{ backgroundColor: '#8B5E3C' }}
      />
      <div className="mt-4">
        <h3 className="font-semibold text-gray-900 text-sm mb-0.5">{review.park}</h3>
        <p className="text-xs text-gray-500 mb-2">{review.position}</p>
        <StarDisplay rating={review.rating} />
        {preview && (
          <p className="font-caveat text-gray-700 mt-3 text-base leading-snug">{preview}</p>
        )}
        {review.recommend !== null && (
          <p
            className="text-xs font-medium mt-3"
            style={{ color: review.recommend ? '#355A32' : '#dc2626' }}
          >
            {review.recommend ? '✓ Recommends working here' : '✗ Does not recommend'}
          </p>
        )}
      </div>
    </div>
  );
}

export default function ProfilePage() {
  const [reviews, setReviews] = useState<Review[]>([]);

  useEffect(() => {
    setReviews(getReviews());
  }, []);

  const slots = Array.from({ length: 6 }, (_, i) => reviews[i] ?? null);

  return (
    <div className="flex flex-col min-h-screen">
      {/* Profile Header */}
      <section className="relative min-h-[60vh] flex flex-col">
        <Image
          src="https://images.unsplash.com/photo-1448375240586-882707db888b?w=1600&q=80"
          alt="Forest"
          fill
          className="object-cover"
          priority
          sizes="100vw"
        />
        <div className="absolute inset-0 bg-black/55" />
        <Navbar />
        <div className="relative z-10 flex flex-col items-center justify-center flex-1 px-4 text-center">
          {/* Avatar */}
          <div
            className="w-20 h-20 rounded-full flex items-center justify-center text-white text-2xl font-semibold mb-4 border-4 border-white/30"
            style={{ backgroundColor: '#355A32' }}
          >
            AJ
          </div>
          <h1 className="text-3xl font-semibold text-white mb-1">Alex Johnson</h1>
          <p className="text-white/60 text-sm mb-6">National Park Employee</p>
          {/* Tab */}
          <div className="flex gap-8">
            <button className="text-white font-medium text-sm border-b-2 border-white pb-1">
              My Reviews
            </button>
          </div>
        </div>
      </section>

      {/* Cork Board */}
      <section className="flex-1 py-16 px-8" style={{ backgroundColor: '#C4A882' }}>
        <div className="max-w-5xl mx-auto">
          {/* Board header */}
          <div className="flex items-center justify-between mb-8">
            <h2 className="text-xl font-semibold text-amber-900">
              {reviews.length > 0
                ? `${reviews.length} Review${reviews.length !== 1 ? 's' : ''}`
                : 'No reviews yet'}
            </h2>
            {reviews.length === 0 && (
              <p className="text-amber-800/70 text-sm">
                Submit a review to see it pinned here
              </p>
            )}
          </div>

          {/* Cork board inner */}
          <div
            className="rounded-2xl p-8 shadow-inner"
            style={{
              backgroundColor: '#C4A882',
              backgroundImage:
                'repeating-linear-gradient(0deg, transparent, transparent 24px, rgba(0,0,0,0.03) 24px, rgba(0,0,0,0.03) 25px), repeating-linear-gradient(90deg, transparent, transparent 24px, rgba(0,0,0,0.03) 24px, rgba(0,0,0,0.03) 25px)',
              border: '6px solid #A0784A',
              boxShadow: 'inset 0 2px 8px rgba(0,0,0,0.15)',
            }}
          >
            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
              {slots.map((review, i) =>
                review ? (
                  <ReviewCard key={review.id} review={review} rotation={ROTATIONS[i]} />
                ) : (
                  <EmptyCard key={i} rotation={ROTATIONS[i]} />
                )
              )}
            </div>
          </div>
        </div>
      </section>

      <Footer />
    </div>
  );
}
