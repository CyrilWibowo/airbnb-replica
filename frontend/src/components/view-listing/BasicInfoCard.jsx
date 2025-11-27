import { Card, CardContent, Typography, Stack } from '@mui/material';
import HomeIcon from '@mui/icons-material/Home';
import styles from '../ViewListing.module.css';
import { calculateStayPrice } from '../../utils';

const BasicInfoCard = ({ listing, searchDates }) => {
  if (!listing) return null;

  return (
    <>
      <Card className={styles.card}>
        <CardContent>
          <Stack spacing={2}>
            <div className={styles.iconText}>
              <HomeIcon color="action" />
              <Typography variant="body1">
                <strong>Property Type:</strong> {listing.metadata?.propertyType || 'Not specified'}
              </Typography>
            </div>

            <Typography variant="body1">
              <strong>Address:</strong> {listing.address}
            </Typography>

            <div>
              <Typography variant="body1">
                <strong>Price:</strong>{' '}
                {searchDates?.start && searchDates?.end ? (
                  <span>
                    ${calculateStayPrice(listing.price, searchDates.start, searchDates.end)} per stay
                    <span className={styles.priceCaption}>(${listing.price} per night)</span>
                  </span>
                ) : (
                  <span>${listing.price} per night</span>
                )}
              </Typography>
            </div>
          </Stack>
        </CardContent>
      </Card>
    </>
  );
};

export default BasicInfoCard;
