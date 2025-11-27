import { Card, CardContent, Typography, Divider } from '@mui/material';
import styles from '../ViewListing.module.css';

export const AmenitiesCard = ({ listing }) => {
  return (
    <>
      {listing.metadata?.amenities && (
        <Card className={styles.card}>
          <CardContent>
            <Typography variant="h6" gutterBottom>
              Amenities
            </Typography>
            <Divider className={styles.divider} />
            <Typography variant="body1" className={styles.amenitiesText}>
              {listing.metadata.amenities}
            </Typography>
          </CardContent>
        </Card>
      )}
    </>
  );
};
