import { Card, CardContent, Typography, Divider } from '@mui/material';
import styles from '../ViewListing.module.css';

export const NoReviews = () => {
  return (
    <>
      <Card className={styles.reviewsCard}>
        <CardContent>
          <Typography variant="h6" gutterBottom>
            Reviews
          </Typography>
          <Divider className={styles.divider} />

          <Typography variant="body2" className={styles.noReviews}>
            No reviews yet
          </Typography>
        </CardContent>
      </Card>
    </>
  );
};
