import { useState } from 'react';
import { Card, CardContent, Typography, Divider, Rating } from '@mui/material';
import styles from '../ViewListing.module.css';
import { calculateAverageRating, getRatingBreakdown, getRatingPercentage } from './ReviewsHelpers';
import { NoReviews } from './NoReviews';

const ReviewsCard = ({ listing, reviews, setSelectedRatingFilter }) => {
  const [showRatingBreakdown, setShowRatingBreakdown] = useState(false);

  if (!reviews || reviews.length === 0) {
    return <NoReviews />;
  }

  const avg = calculateAverageRating(reviews);

  return (
    <Card className={styles.reviewsCard} sx={{ overflow: 'visible' }}>
      <CardContent>
        <Typography variant="h6" gutterBottom>
          Reviews
        </Typography>

        <Divider className={styles.divider} />

        {/* Header */}
        <div className={styles.reviewsHeader}>
          <div
            className={styles.ratingContainer}
            onMouseEnter={() => setShowRatingBreakdown(true)}
            onMouseLeave={() => setShowRatingBreakdown(false)}
          >
            <Rating value={avg} precision={0.1} readOnly size="large" />

            <Typography variant="h5" className={styles.ratingValue}>
              {avg.toFixed(1)}
            </Typography>

            <Typography variant="body2" className={styles.reviewCount}>
              {reviews.length} {reviews.length === 1 ? 'review' : 'reviews'}
            </Typography>

            {/* Tooltip Breakdown */}
            {showRatingBreakdown && (
              <div
                className={styles.ratingTooltip}
                onMouseEnter={() => setShowRatingBreakdown(true)}
                onMouseLeave={() => setShowRatingBreakdown(false)}
              >
                <Typography variant="subtitle2" className={styles.tooltipTitle}>
                  Rating Breakdown
                </Typography>
                <Divider sx={{ my: 1 }} />

                {[5, 4, 3, 2, 1].map((rating) => {
                  const breakdown = getRatingBreakdown(listing);
                  const percentage = getRatingPercentage(rating, listing);

                  return (
                    <div
                      key={rating}
                      className={styles.tooltipRow}
                      onClick={() => {
                        setSelectedRatingFilter(rating);
                        setShowRatingBreakdown(false);
                      }}
                    >
                      <Typography variant="body2" className={styles.tooltipStars}>
                        {rating} ★
                      </Typography>

                      <div className={styles.tooltipBar}>
                        <div className={styles.tooltipBarFill} style={{ width: `${percentage}%` }} />
                      </div>

                      <Typography variant="body2" className={styles.tooltipCount}>
                        {percentage}% ({breakdown[rating]})
                      </Typography>
                    </div>
                  );
                })}
              </div>
            )}
          </div>
        </div>

        {/* Reviews List */}
        <div className={styles.reviewsList}>
          {[...reviews].reverse().map((review, index) => (
            <div key={index} className={styles.reviewItem}>
              <div className={styles.reviewHeader}>
                <Typography variant="subtitle2" className={styles.reviewOwner}>
                  {review.owner}
                </Typography>
                <Rating value={review.rating} readOnly size="small" />
              </div>
              {review.comment && (
                <Typography variant="body2" className={styles.reviewComment}>
                  {review.comment}
                </Typography>
              )}
            </div>
          ))}
        </div>
      </CardContent>
    </Card>
  );
};

export default ReviewsCard;
