import { Card, CardContent, Typography, Divider, Stack, TextField, Button, Alert, Box } from '@mui/material';
import CalendarTodayIcon from '@mui/icons-material/CalendarToday';
import styles from '../ViewListing.module.css';
import { getAvailabilityDates } from '../../utils';

const BookingForm = ({
  bookingDates,
  setBookingDates,
  bookingError,
  setBookingError,
  bookingLoading,
  calculateBookingTotal,
  handleMakeBooking,
  listing,
}) => {
  const { start, end } = getAvailabilityDates(listing);

  return (
    <Card className={styles.bookingCard}>
      <CardContent>
        <Typography variant="h6" gutterBottom>
          Make a Booking
        </Typography>
        <Typography variant="body2" color="text.secondary" gutterBottom sx={{ mb: 2 }}>
          Available from {start} to {end}
        </Typography>

        <Divider className={styles.divider} />

        <Stack spacing={2}>
          {/* Check-in */}
          <TextField
            type="date"
            label="Check-in Date"
            name="checkIn"
            value={bookingDates.start}
            onChange={(e) => setBookingDates({ ...bookingDates, start: e.target.value })}
            InputLabelProps={{ shrink: true }}
            fullWidth
            slotProps={{
              input: {
                min: start,
                max: end,
              },
            }}
          />

          {/* Check-out */}
          <TextField
            type="date"
            label="Check-out Date"
            name="checkOut"
            value={bookingDates.end}
            onChange={(e) => setBookingDates({ ...bookingDates, end: e.target.value })}
            InputLabelProps={{ shrink: true }}
            fullWidth
            slotProps={{
              input: {
                min: bookingDates.start || start,
                max: end,
              },
            }}
          />

          {/* Price summary */}
          {calculateBookingTotal() && (
            <Box className={styles.bookingSummary}>
              <Typography variant="body2">
                <strong>{calculateBookingTotal().nights}</strong>{' '}
                {calculateBookingTotal().nights === 1 ? 'night' : 'nights'}
              </Typography>

              <Typography variant="h6" color="primary">
                Total: ${calculateBookingTotal().total.toFixed(2)}
              </Typography>
            </Box>
          )}

          {/* Error */}
          {bookingError && (
            <Alert severity="error" onClose={() => setBookingError('')}>
              {bookingError}
            </Alert>
          )}

          {/* Submit */}
          <Button
            variant="contained"
            fullWidth
            onClick={handleMakeBooking}
            disabled={bookingLoading || !bookingDates.start || !bookingDates.end}
            startIcon={<CalendarTodayIcon />}
          >
            {bookingLoading ? 'Booking...' : 'Confirm Booking'}
          </Button>
        </Stack>
      </CardContent>
    </Card>
  );
};

export default BookingForm;
