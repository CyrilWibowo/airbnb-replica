import { Card, CardContent, Typography, Stack, Chip } from '@mui/material';
import styles from '../ViewListing.module.css';

export const BookingsSection = ({ bookings }) => {
  const getBookingStatusColor = (status) => {
    switch (status) {
    case 'accepted':
      return 'success';
    case 'pending':
      return 'warning';
    case 'declined':
      return 'error';
    default:
      return 'default';
    }
  };
  return (
    <>
      {bookings.length > 0 && (
        <Card className={styles.bookingsCard}>
          <CardContent>
            <Typography variant="h6" gutterBottom>
              Your Bookings
            </Typography>
            <Stack spacing={2}>
              {bookings.map((booking) => (
                <div key={booking.id} className={styles.bookingItem}>
                  <div className={styles.bookingDetails}>
                    <Typography variant="body2">
                      <strong>Dates:</strong> {new Date(booking.dateRange.start).toLocaleDateString()} -{' '}
                      {new Date(booking.dateRange.end).toLocaleDateString()}
                    </Typography>
                    <Typography variant="body2" color="text.secondary">
                      Total: ${booking.totalPrice}
                    </Typography>
                  </div>
                  <Chip
                    label={booking.status.charAt(0).toUpperCase() + booking.status.slice(1)}
                    color={getBookingStatusColor(booking.status)}
                    size="small"
                  />
                </div>
              ))}
            </Stack>
          </CardContent>
        </Card>
      )}
    </>
  );
};
