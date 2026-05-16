import Image from 'next/image';
import Link from 'next/link';
import { Park } from '@/data/parks';
import StarDisplay from './StarDisplay';

interface ParkCardProps {
  park: Park;
}

export default function ParkCard({ park }: ParkCardProps) {
  return (
    <div className="bg-white rounded-lg shadow-md overflow-hidden flex flex-col">
      <div className="relative h-48">
        <Image
          src={park.imageUrl}
          alt={park.name}
          fill
          className="object-cover"
          sizes="(max-width: 768px) 100vw, 33vw"
        />
      </div>
      <div className="px-4 py-4 flex flex-col flex-1">
        <h3 className="font-semibold text-lg text-gray-900 leading-tight">{park.name}</h3>
        <p className="text-sm text-gray-500 mb-1">{park.state}</p>
        <div className="flex items-center gap-2 mb-2">
          <StarDisplay rating={park.rating} />
          <span className="text-xs text-gray-500">
            {park.rating.toFixed(1)} ({park.reviewCount} reviews)
          </span>
        </div>
        <p className="text-sm text-gray-600 line-clamp-2 flex-1">{park.description}</p>
        <Link
          href={`/browse`}
          className="text-sm font-medium mt-3 inline-block"
          style={{ color: '#355A32' }}
        >
          View Reviews →
        </Link>
      </div>
    </div>
  );
}
