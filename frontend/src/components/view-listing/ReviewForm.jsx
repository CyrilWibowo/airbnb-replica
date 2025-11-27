import { useState } from 'react';
import { Card, CardContent, Typography, Divider, Button, Stack, Box, Rating, TextField, Alert } from '@mui/material';
import styles from '../ViewListing.module.css';
import { apiCallPut } from '../../utils';

const ReviewForm = ({ token, userEmail, bookings, canLeaveReview, listingId, onReviewSubmitted }) => {
  const [showReviewForm, setShowReviewForm] = useState(false);
  const [reviewData, setReviewData] = useState({ rating: 5, comment: '' });
  const [reviewError, setReviewError] = useState('');
  const [reviewLoading, setReviewLoading] = useState(false);

  if (!token || !userEmail || !canLeaveReview()) return null;

  const getAcceptedBookingId = () => {
    const acceptedBookings = bookings.filter((b) => b.status === 'accepted');
    return acceptedBookings.length > 0 ? acceptedBookings[0].id : null;
  };

  // submit review
  const handleSubmitReview = async () => {
    setReviewError('');

    if (!reviewData.comment.trim()) {
      setReviewError('Please enter a comment.');
      return;
    }

    const bookingId = getAcceptedBookingId();
    if (!bookingId) {
      setReviewError('You need an accepted booking to leave a review.');
      return;
    }

    setReviewLoading(true);

    try {
      await apiCallPut(token, `listings/${listingId}/review/${bookingId}`, {
        review: {
          rating: reviewData.rating,
          comment: reviewData.comment,
        },
      });

      setShowReviewForm(false);
      setReviewData({ rating: 5, comment: '' });

      // Refresh listing to show new review
      await onReviewSubmitted();
    } catch (err) {
      setReviewError(err.message || 'Failed to submit review.');
    } finally {
      setReviewLoading(false);
    }
  };

  return (
    <Card className={styles.reviewFormCard}>
      <CardContent>
        <Typography variant="h6" gutterBottom>
          Leave a Review
        </Typography>
        <Divider className={styles.divider} />

        {!showReviewForm ? (
          <Button variant="outlined" fullWidth onClick={() => setShowReviewForm(true)}>
            Write a Review
          </Button>
        ) : (
          <Stack spacing={2}>
            <Box>
              <Typography variant="body2" gutterBottom>
                Rating
              </Typography>
              <Rating
                value={reviewData.rating}
                onChange={(_, newValue) => setReviewData({ ...reviewData, rating: newValue || 1 })}
                size="large"
              />
            </Box>

            <TextField
              label="Your Review"
              multiline
              rows={4}
              value={reviewData.comment}
              onChange={(e) => setReviewData({ ...reviewData, comment: e.target.value })}
              placeholder="Share your experience with this property..."
              fullWidth
            />

            {reviewError && (
              <Alert severity="error" onClose={() => setReviewError('')}>
                {reviewError}
              </Alert>
            )}

            <Box className={styles.reviewFormActions}>
              <Button
                variant="outlined"
                onClick={() => {
                  setShowReviewForm(false);
                  setReviewData({ rating: 5, comment: '' });
                  setReviewError('');
                }}
                disabled={reviewLoading}
              >
                Cancel
              </Button>

              <Button variant="contained" onClick={handleSubmitReview} disabled={reviewLoading}>
                {reviewLoading ? 'Submitting...' : 'Submit Review'}
              </Button>
            </Box>
          </Stack>
        )}
      </CardContent>
    </Card>
  );
};

export default ReviewForm;
