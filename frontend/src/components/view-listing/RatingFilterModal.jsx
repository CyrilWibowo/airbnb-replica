import { Card, CardContent, Typography, Divider, Stack, Rating, Button } from '@mui/material';
import styles from '../ViewListing.module.css';

const RatingFilterModal = ({ selectedRating, reviews, onClose }) => {
  if (!selectedRating) return null;

  const filtered = reviews.filter((r) => Math.round(r.rating) === selectedRating);

  return (
    <div className={styles.modalOverlay} onClick={onClose}>
      <div className={styles.modalContent} onClick={(e) => e.stopPropagation()}>
        <div className={styles.modalHeader}>
          <Typography variant="h6">{selectedRating} Star Reviews</Typography>

          <Button variant="text" onClick={onClose} sx={{ minWidth: 'auto' }}>
            ✕
          </Button>
        </div>

        <Divider />

        <div className={styles.modalBody}>
          {filtered.length > 0 ? (
            <Stack spacing={2}>
              {filtered.map((review, index) => (
                <Card key={index} className={styles.modalReviewCard}>
                  <CardContent>
                    <div className={styles.reviewHeader}>
                      <Typography variant="subtitle2" className={styles.reviewOwner}>
                        {review.owner}
                      </Typography>
                      <Rating value={review.rating} readOnly size="small" />
                    </div>

                    {review.comment && (
                      <Typography variant="body2" className={styles.reviewComment} sx={{ mt: 1 }}>
                        {review.comment}
                      </Typography>
                    )}
                  </CardContent>
                </Card>
              ))}
            </Stack>
          ) : (
            <Typography variant="body2" className={styles.noReviews}>
              No {selectedRating}-star reviews yet
            </Typography>
          )}
        </div>
      </div>
    </div>
  );
};

export default RatingFilterModal;
