export const calculateAverageRating = (reviews) => {
  if (!reviews || reviews.length === 0) return 0;
  const sum = reviews.reduce((acc, review) => acc + (review.rating || 0), 0);
  return sum / reviews.length;
};

export const getRatingBreakdown = (listing) => {
  if (!listing || !listing.reviews || listing.reviews.length === 0) {
    return { 1: 0, 2: 0, 3: 0, 4: 0, 5: 0 };
  }

  const breakdown = { 1: 0, 2: 0, 3: 0, 4: 0, 5: 0 };
  listing.reviews.forEach((review) => {
    const rating = Math.round(review.rating);
    if (rating >= 1 && rating <= 5) {
      breakdown[rating]++;
    }
  });

  return breakdown;
};

export const getRatingPercentage = (rating, listing) => {
  if (!listing || !listing.reviews || listing.reviews.length === 0) return 0;
  const breakdown = getRatingBreakdown();
  return ((breakdown[rating] / listing.reviews.length) * 100).toFixed(1);
};
