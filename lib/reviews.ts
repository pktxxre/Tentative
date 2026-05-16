export interface Review {
  id: string;
  park: string;
  position: string;
  rating: number;
  hiringProcess: string;
  transportation: string;
  hiking: string;
  overallExperience: string;
  recommend: boolean | null;
  submittedAt: string;
}

const KEY = 'tentative_reviews';

export function getReviews(): Review[] {
  if (typeof window === 'undefined') return [];
  try {
    return JSON.parse(localStorage.getItem(KEY) || '[]');
  } catch {
    return [];
  }
}

export function saveReview(data: Omit<Review, 'id' | 'submittedAt'>): Review {
  const review: Review = {
    ...data,
    id: crypto.randomUUID(),
    submittedAt: new Date().toISOString(),
  };
  const all = getReviews();
  all.unshift(review);
  localStorage.setItem(KEY, JSON.stringify(all));
  return review;
}
