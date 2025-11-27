import { Card, CardContent, Typography, Divider, Stack } from '@mui/material';
import HotelIcon from '@mui/icons-material/Hotel';
import BathtubIcon from '@mui/icons-material/Bathtub';
import BedroomParentIcon from '@mui/icons-material/BedroomParent';
import styles from '../ViewListing.module.css';

export const PropertyDetailsCard = ({ listing }) => {
  if (!listing) return null;

  const getTotalBeds = (bedrooms) => {
    if (!bedrooms || bedrooms.length === 0) return 0;
    return bedrooms.reduce((sum, room) => sum + (parseInt(room.beds) || 0), 0);
  };

  return (
    <>
      <Card className={styles.card}>
        <CardContent>
          <Typography variant="h6" gutterBottom>
            Property Details
          </Typography>
          <Divider className={styles.divider} />
          <Stack spacing={2}>
            <div className={styles.iconText}>
              <BedroomParentIcon color="action" />
              <Typography variant="body1">
                <strong>Bedrooms:</strong> {listing.metadata?.bedrooms?.length || 0}
              </Typography>
            </div>

            <div className={styles.iconText}>
              <HotelIcon color="action" />
              <Typography variant="body1">
                <strong>Beds:</strong> {getTotalBeds(listing.metadata?.bedrooms)}
              </Typography>
            </div>

            <div className={styles.iconText}>
              <BathtubIcon color="action" />
              <Typography variant="body1">
                <strong>Bathrooms:</strong> {listing.metadata?.bathrooms || 0}
              </Typography>
            </div>
          </Stack>
        </CardContent>
      </Card>
    </>
  );
};
