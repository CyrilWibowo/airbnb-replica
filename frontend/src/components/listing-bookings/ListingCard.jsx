import { Card, CardContent, Typography } from '@mui/material';
import styles from '../ListingBookings.module.css';
import { getAvailabilityDates } from '../../utils';

const ListingCard = ({ listing }) => {
  const { start, end } = getAvailabilityDates(listing);

  return (
    <Card className={styles.listingCard}>
      <CardContent>
        <Typography variant="h5" gutterBottom>
          {listing.title}
        </Typography>
        <Typography variant="body2" color="text.secondary">
          {listing.address}
          <br></br>
          Available from {start} to {end}
        </Typography>
      </CardContent>
    </Card>
  );
};

export default ListingCard;
