'use client';

import Image from 'next/image';
import { useState } from 'react';
import Navbar from '@/components/Navbar';
import Footer from '@/components/Footer';
import ParkCard from '@/components/ParkCard';
import { parks, Park } from '@/data/parks';

type SortOption = 'highest-rated' | 'most-reviews' | 'name-az';

function sortParks(list: Park[], sort: SortOption): Park[] {
  const copy = [...list];
  switch (sort) {
    case 'highest-rated':
      return copy.sort((a, b) => b.rating - a.rating);
    case 'most-reviews':
      return copy.sort((a, b) => b.reviewCount - a.reviewCount);
    case 'name-az':
      return copy.sort((a, b) => a.name.localeCompare(b.name));
    default:
      return copy;
  }
}

export default function BrowsePage() {
  const [sort, setSort] = useState<SortOption>('highest-rated');
  const sorted = sortParks(parks, sort);

  return (
    <div className="flex flex-col min-h-screen">
      {/* Hero */}
      <section className="relative min-h-[70vh] flex flex-col">
        <Image
          src="https://images.unsplash.com/photo-1551632811-561732d1e306?w=1600&q=80"
          alt="Forest and cliffs"
          fill
          className="object-cover"
          priority
          sizes="100vw"
        />
        <div className="absolute inset-0 bg-black/50" />
        <Navbar />
        <div className="relative z-10 flex flex-col items-center justify-center flex-1 px-4 text-center">
          <h1 className="text-5xl font-semibold text-white">Browse Parks</h1>
          <p className="text-white/70 mt-3 text-lg">Explore reviews from employees across the country</p>
        </div>
      </section>

      {/* Park Grid */}
      <section className="bg-white py-16 flex-1">
        <div className="max-w-6xl mx-auto px-8">
          <div className="flex items-center justify-between mb-8">
            <h2 className="text-2xl font-semibold text-gray-900">
              {parks.length} National Parks
            </h2>
            <div className="flex items-center gap-3">
              <label htmlFor="sort" className="text-sm text-gray-600 font-medium">
                Sort by:
              </label>
              <select
                id="sort"
                value={sort}
                onChange={(e) => setSort(e.target.value as SortOption)}
                className="border border-gray-200 rounded-lg px-3 py-2 text-sm text-gray-700 bg-white outline-none focus:border-forest cursor-pointer"
              >
                <option value="highest-rated">Highest Rated</option>
                <option value="most-reviews">Most Reviews</option>
                <option value="name-az">Name A–Z</option>
              </select>
            </div>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
            {sorted.map((park) => (
              <ParkCard key={park.id} park={park} />
            ))}
          </div>

          <div className="flex justify-center mt-12">
            <button
              className="px-8 py-3 rounded-lg text-white font-medium text-base"
              style={{ backgroundColor: '#355A32' }}
            >
              Load More
            </button>
          </div>
        </div>
      </section>

      <Footer />
    </div>
  );
}
