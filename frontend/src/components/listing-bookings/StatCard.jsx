import { Card, CardContent, Typography } from '@mui/material';
import styles from '../ListingBookings.module.css';

const StatCard = ({ icon: Icon, iconColour, value, label }) => {
  return (
    <Card className={styles.statCard}>
      <CardContent>
        {Icon && <Icon color={iconColour} className={styles.statIcon} />}
        <Typography variant="h4" className={styles.statValue}>
          {value}
        </Typography>
        <Typography variant="body2" color="text.secondary">
          {label}
        </Typography>
      </CardContent>
    </Card>
  );
};

export default StatCard;
