'use client';

import Image from 'next/image';
import { useState } from 'react';
import { useRouter } from 'next/navigation';
import Navbar from '@/components/Navbar';
import Footer from '@/components/Footer';
import StarPicker from '@/components/StarPicker';
import { saveReview } from '@/lib/reviews';

export default function ReviewPage() {
  const router = useRouter();
  const [park, setPark] = useState('');
  const [position, setPosition] = useState('');
  const [rating, setRating] = useState(0);
  const [hiringProcess, setHiringProcess] = useState('');
  const [transportation, setTransportation] = useState('');
  const [hiking, setHiking] = useState('');
  const [overallExperience, setOverallExperience] = useState('');
  const [recommend, setRecommend] = useState<boolean | null>(null);
  const [submitting, setSubmitting] = useState(false);

  function handleSubmit(e: React.FormEvent) {
    e.preventDefault();
    if (!park || !position || rating === 0) return;
    setSubmitting(true);
    saveReview({
      park,
      position,
      rating,
      hiringProcess,
      transportation,
      hiking,
      overallExperience,
      recommend,
    });
    router.push('/profile');
  }

  return (
    <div className="flex flex-col min-h-screen">
      {/* Hero */}
      <section className="relative min-h-[70vh] flex flex-col">
        <Image
          src="https://images.unsplash.com/photo-1464822759023-fed622ff2c3b?w=1600&q=80"
          alt="Mountain landscape"
          fill
          className="object-cover"
          priority
          sizes="100vw"
        />
        <div className="absolute inset-0 bg-black/55" />
        <Navbar />
        <div className="relative z-10 flex flex-col items-center justify-center flex-1 px-4 text-center">
          <h1 className="text-5xl font-semibold text-white">Share Your Story</h1>
          <p className="text-white/70 mt-3 text-lg">Help future employees by sharing your honest experience</p>
        </div>
      </section>

      {/* Form */}
      <section className="bg-white py-16 flex-1">
        <div className="max-w-2xl mx-auto px-8">
          <form onSubmit={handleSubmit} className="space-y-8">
            {/* Park + Position */}
            <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
              <div>
                <label className="block text-sm font-medium text-gray-700 mb-2">
                  Park Name <span className="text-red-500">*</span>
                </label>
                <input
                  type="text"
                  value={park}
                  onChange={(e) => setPark(e.target.value)}
                  placeholder="e.g. Yosemite National Park"
                  required
                  className="w-full border border-gray-200 rounded-lg px-4 py-3 text-gray-800 text-sm outline-none focus:border-forest"
                />
              </div>
              <div>
                <label className="block text-sm font-medium text-gray-700 mb-2">
                  Position <span className="text-red-500">*</span>
                </label>
                <input
                  type="text"
                  value={position}
                  onChange={(e) => setPosition(e.target.value)}
                  placeholder="e.g. Park Ranger"
                  required
                  className="w-full border border-gray-200 rounded-lg px-4 py-3 text-gray-800 text-sm outline-none focus:border-forest"
                />
              </div>
            </div>

            {/* Star Rating */}
            <div>
              <label className="block text-sm font-medium text-gray-700 mb-3">
                Overall Rating <span className="text-red-500">*</span>
              </label>
              <StarPicker value={rating} onChange={setRating} />
            </div>

            {/* Textareas */}
            <div>
              <label className="block text-sm font-medium text-gray-700 mb-2">
                Hiring Process
              </label>
              <textarea
                value={hiringProcess}
                onChange={(e) => setHiringProcess(e.target.value)}
                placeholder="How was the application and hiring process? How long did it take?"
                rows={4}
                className="w-full border border-gray-200 rounded-lg px-4 py-3 text-gray-800 text-sm outline-none focus:border-forest resize-none"
              />
            </div>

            <div>
              <label className="block text-sm font-medium text-gray-700 mb-2">
                Transportation and Accommodations
              </label>
              <textarea
                value={transportation}
                onChange={(e) => setTransportation(e.target.value)}
                placeholder="What was housing like? How did you get around? Was transportation provided?"
                rows={4}
                className="w-full border border-gray-200 rounded-lg px-4 py-3 text-gray-800 text-sm outline-none focus:border-forest resize-none"
              />
            </div>

            <div>
              <label className="block text-sm font-medium text-gray-700 mb-2">
                Things to Do &amp; Hiking
              </label>
              <textarea
                value={hiking}
                onChange={(e) => setHiking(e.target.value)}
                placeholder="What did you do on your days off? Best trails, activities, hidden gems?"
                rows={4}
                className="w-full border border-gray-200 rounded-lg px-4 py-3 text-gray-800 text-sm outline-none focus:border-forest resize-none"
              />
            </div>

            <div>
              <label className="block text-sm font-medium text-gray-700 mb-2">
                Overall Experience
              </label>
              <textarea
                value={overallExperience}
                onChange={(e) => setOverallExperience(e.target.value)}
                placeholder="Summarize your experience. What would you tell someone considering working here?"
                rows={5}
                className="w-full border border-gray-200 rounded-lg px-4 py-3 text-gray-800 text-sm outline-none focus:border-forest resize-none"
              />
            </div>

            {/* Recommend */}
            <div>
              <label className="block text-sm font-medium text-gray-700 mb-3">
                Would you recommend working here?
              </label>
              <div className="flex gap-3">
                <button
                  type="button"
                  onClick={() => setRecommend(true)}
                  className="px-6 py-2 rounded-full text-sm font-medium border-2 transition-colors"
                  style={{
                    backgroundColor: recommend === true ? '#355A32' : 'transparent',
                    borderColor: recommend === true ? '#355A32' : '#d1d5db',
                    color: recommend === true ? '#ffffff' : '#6b7280',
                  }}
                >
                  Yes
                </button>
                <button
                  type="button"
                  onClick={() => setRecommend(false)}
                  className="px-6 py-2 rounded-full text-sm font-medium border-2 transition-colors"
                  style={{
                    backgroundColor: recommend === false ? '#dc2626' : 'transparent',
                    borderColor: recommend === false ? '#dc2626' : '#d1d5db',
                    color: recommend === false ? '#ffffff' : '#6b7280',
                  }}
                >
                  No
                </button>
              </div>
            </div>

            {/* Submit */}
            <button
              type="submit"
              disabled={submitting || !park || !position || rating === 0}
              className="w-full py-4 rounded-lg text-white font-semibold text-base transition-opacity disabled:opacity-50"
              style={{ backgroundColor: '#355A32' }}
            >
              {submitting ? 'Submitting...' : 'Share My Story'}
            </button>
          </form>
        </div>
      </section>

      <Footer />
    </div>
  );
}
