import { useState, useContext, useEffect } from 'react';
import { useParams, useNavigate } from 'react-router-dom';
import { AuthContext } from '../context/AuthContext';
import { apiCallGet, apiCallPut, calculateDaysOnline, calculateYearStats, getStatusColor } from '../utils';
import styles from './ListingBookings.module.css';
import { Container, Typography, Box, Card, CardContent, Button, Chip, Alert, Stack } from '@mui/material';
import CheckCircleIcon from '@mui/icons-material/CheckCircle';
import CancelIcon from '@mui/icons-material/Cancel';
import CalendarTodayIcon from '@mui/icons-material/CalendarToday';
import AttachMoneyIcon from '@mui/icons-material/AttachMoney';
import { LoadingContainer } from './common/LoadingContainer';
import StatCard from './listing-bookings/StatCard';
import ListingCard from './listing-bookings/ListingCard';

const ListingBookings = () => {
  const { token, userEmail } = useContext(AuthContext);
  const { id } = useParams();
  const navigate = useNavigate();

  const [listing, setListing] = useState(null);
  const [bookings, setBookings] = useState([]);
  const [error, setError] = useState('');
  const [loading, setLoading] = useState(true);
  const [actionLoading, setActionLoading] = useState(null);

  useEffect(() => {
    fetchData();
  }, [id, token]);

  const fetchData = async () => {
    try {
      setLoading(true);
      const listingData = await apiCallGet(token, `listings/${id}`);

      if (listingData.listing.owner !== userEmail) {
        setError('You do not have permission to view bookings for this listing.');
        setLoading(false);
        return;
      }

      setListing(listingData.listing);

      const bookingsData = await apiCallGet(token, 'bookings');
      const listingBookings = bookingsData.bookings.filter((booking) => booking.listingId === id);

      setBookings(listingBookings);
      setLoading(false);
    } catch (err) {
      setError(err.message || 'Failed to fetch booking data.');
      setLoading(false);
    }
  };

  const handleAccept = async (bookingId) => {
    try {
      setActionLoading(bookingId);
      await apiCallPut(token, `bookings/accept/${bookingId}`, {});
      await fetchData();
    } catch (err) {
      setError(err.message || 'Failed to accept booking.');
    } finally {
      setActionLoading(null);
    }
  };

  const handleDecline = async (bookingId) => {
    try {
      setActionLoading(bookingId);
      await apiCallPut(token, `bookings/decline/${bookingId}`, {});
      await fetchData();
    } catch (err) {
      setError(err.message || 'Failed to decline booking.');
    } finally {
      setActionLoading(null);
    }
  };

  const pendingBookings = bookings.filter((b) => b.status === 'pending');
  const bookingHistory = bookings.filter((b) => b.status !== 'pending');
  const yearStats = listing ? calculateYearStats(bookings) : { totalDays: 0, totalProfit: 0 };

  if (loading) {
    return <LoadingContainer />;
  }

  if (error && !listing) {
    return (
      <Container>
        <Alert severity="error" sx={{ mt: 4 }}>
          {error}
        </Alert>
        <Button variant="outlined" onClick={() => navigate('/my-listings')} sx={{ mt: 2 }}>
          Back to My Listings
        </Button>
      </Container>
    );
  }

  return (
    <Container maxWidth="lg" className={styles.container}>
      <Box className={styles.header}>
        <Typography variant="h4">Booking Management</Typography>
        <Button variant="outlined" onClick={() => navigate('/my-listings')}>
          Back to My Listings
        </Button>
      </Box>

      {listing && <ListingCard listing={listing} />}
      {error && (
        <Alert severity="error" sx={{ mb: 2 }} onClose={() => setError('')}>
          {error}
        </Alert>
      )}

      <Box className={styles.statsGrid}>
        <StatCard
          icon={CalendarTodayIcon}
          iconColour="primary"
          value={calculateDaysOnline(listing)}
          label="Days Online"
        />
        <StatCard
          icon={CalendarTodayIcon}
          iconColour="success"
          value={yearStats.totalDays}
          label="Days Booked This Year"
        />
        <StatCard
          icon={AttachMoneyIcon}
          iconColour="success"
          value={`$${yearStats.totalProfit.toFixed(2)}`}
          label="Profit This Year"
        />
      </Box>

      {pendingBookings.length > 0 && (
        <Box className={styles.section}>
          <Typography variant="h5" gutterBottom>
            Pending Booking Requests
          </Typography>
          <Stack spacing={2}>
            {pendingBookings.map((booking) => (
              <Card key={booking.id} className={styles.bookingCard}>
                <CardContent>
                  <Box className={styles.bookingHeader}>
                    <Box>
                      <Typography variant="subtitle1" className={styles.bookingOwner}>
                        Guest: {booking.owner}
                      </Typography>
                      <Typography variant="body2" color="text.secondary">
                        {new Date(booking.dateRange.start).toLocaleDateString()} -{' '}
                        {new Date(booking.dateRange.end).toLocaleDateString()}
                      </Typography>
                      <Typography variant="body2" color="text.secondary">
                        Total: ${booking.totalPrice}
                      </Typography>
                    </Box>
                    <Box className={styles.bookingActions}>
                      <Button
                        variant="contained"
                        color="success"
                        startIcon={<CheckCircleIcon />}
                        onClick={() => handleAccept(booking.id)}
                        disabled={actionLoading === booking.id}
                      >
                        Accept
                      </Button>
                      <Button
                        variant="contained"
                        color="error"
                        startIcon={<CancelIcon />}
                        onClick={() => handleDecline(booking.id)}
                        disabled={actionLoading === booking.id}
                      >
                        Decline
                      </Button>
                    </Box>
                  </Box>
                </CardContent>
              </Card>
            ))}
          </Stack>
        </Box>
      )}

      <Box className={styles.section}>
        <Typography variant="h5" gutterBottom>
          Booking History
        </Typography>
        {bookingHistory.length === 0 ? (
          <Typography variant="body2" color="text.secondary" className={styles.emptyMessage}>
            No booking history yet
          </Typography>
        ) : (
          <Stack spacing={2}>
            {bookingHistory.map((booking) => (
              <Card key={booking.id} className={styles.historyCard}>
                <CardContent>
                  <Box className={styles.historyItem}>
                    <Box className={styles.historyDetails}>
                      <Typography variant="subtitle2">Guest: {booking.owner}</Typography>
                      <Typography variant="body2" color="text.secondary">
                        {new Date(booking.dateRange.start).toLocaleDateString()} -{' '}
                        {new Date(booking.dateRange.end).toLocaleDateString()}
                      </Typography>
                      <Typography variant="body2" color="text.secondary">
                        Total: ${booking.totalPrice}
                      </Typography>
                    </Box>
                    <Chip
                      label={booking.status.charAt(0).toUpperCase() + booking.status.slice(1)}
                      color={getStatusColor(booking.status)}
                      size="small"
                    />
                  </Box>
                </CardContent>
              </Card>
            ))}
          </Stack>
        )}
      </Box>
    </Container>
  );
};

export default ListingBookings;
