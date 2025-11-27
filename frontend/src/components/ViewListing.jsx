import { useState, useContext, useEffect } from 'react';
import { useParams, useLocation } from 'react-router-dom';
import { apiCallGet } from '../utils';
import { AuthContext } from '../context/AuthContext';
import styles from './ViewListing.module.css';
import { Container, Typography, Alert, Snackbar } from '@mui/material';
import ErrorBanner from './common/ErrorBanner';
import HeroSection from './view-listing/HeroSection';
import { BookingsSection } from './view-listing/BookingsSection';
import BasicInfoCard from './view-listing/BasicInfoCard';
import { PropertyDetailsCard } from './view-listing/PropertyDetailsCard';
import { AmenitiesCard } from './view-listing/AmenitiesCard';
import ImagesCard from './view-listing/ImagesCard';
import ReviewsCard from './view-listing/ReviewsCard';
import RatingFilterModal from './view-listing/RatingFilterModal';
import { useBooking } from './view-listing/useBooking';
import BookingForm from './view-listing/BookingForm';
import ReviewForm from './view-listing/ReviewForm';
import { LoadingContainer } from './common/LoadingContainer';

const ViewListing = () => {
  const { token, userEmail } = useContext(AuthContext);
  const { id } = useParams();
  const location = useLocation();

  const [listing, setListing] = useState(null);
  const [error, setError] = useState('');
  const [searchDates, setSearchDates] = useState(null);
  const [selectedRatingFilter, setSelectedRatingFilter] = useState(null);

  // Bookings
  const {
    bookingDates,
    setBookings,
    setBookingDates,
    bookingError,
    setBookingError,
    bookingLoading,
    handleMakeBooking,
    calculateBookingTotal,
    showBookingSuccess,
    setShowBookingSuccess,
    bookings,
    refreshBookings,
  } = useBooking({
    token,
    userEmail,
    listingId: id,
    listingPrice: listing ? listing.price : null,
  });

  void refreshBookings;

  const loadListing = async () => {
    try {
      const data = await apiCallGet(token, `listings/${id}`);
      setListing(data.listing);

      if (token && userEmail) {
        try {
          const bookingsData = await apiCallGet(token, 'bookings');
          const userBookingsForListing = bookingsData.bookings.filter(
            (booking) => booking.listingId === id && booking.owner === userEmail
          );
          setBookings(userBookingsForListing);
        } catch (err) {
          console.error('Failed to fetch bookings:', err);
        }
      }
    } catch (err) {
      setError(err.message || 'Failed to load listing.');
    }
  };

  useEffect(() => {
    if (location.state?.dateRange) {
      setSearchDates(location.state.dateRange);
    }

    loadListing();
  }, [id, token, userEmail, location.state]);

  const canLeaveReview = () => {
    return token && userEmail && bookings.some((b) => b.status === 'accepted');
  };

  const allImages = listing
    ? [listing.thumbnail, ...(listing.metadata?.images || [])].filter((img) => img && img.trim() !== '')
    : [];

  return (
    <div>
      {listing ? (
        <Container maxWidth="lg" className={styles.container}>
          <HeroSection listing={listing} />

          <BookingsSection bookings={bookings} />

          {/* Main Content Grid */}
          <div className={styles.mainGrid}>
            {/* Left Column */}
            <div>
              <BasicInfoCard listing={listing} searchDates={searchDates} />
              <PropertyDetailsCard listing={listing} />
              <AmenitiesCard listing={listing} />
              <ImagesCard images={allImages} />
            </div>

            {/* Right Column - Reviews and Booking */}
            <div>
              <Typography sx={{ mb: 2, textAlign: 'center', color: '#1f1f22ff' }}>Hosted by {listing.owner}</Typography>
              <ReviewsCard
                listing={listing}
                reviews={listing.reviews}
                setSelectedRatingFilter={setSelectedRatingFilter}
              />

              <RatingFilterModal
                selectedRating={selectedRatingFilter}
                reviews={listing.reviews || []}
                onClose={() => setSelectedRatingFilter(null)}
              />

              {/* Booking Form */}
              {token && userEmail && (
                <BookingForm
                  bookingDates={bookingDates}
                  setBookingDates={setBookingDates}
                  bookingError={bookingError}
                  setBookingError={setBookingError}
                  bookingLoading={bookingLoading}
                  calculateBookingTotal={calculateBookingTotal}
                  handleMakeBooking={handleMakeBooking}
                  listing={listing}
                />
              )}

              {/* Leave a Review */}
              <ReviewForm
                token={token}
                userEmail={userEmail}
                bookings={bookings}
                canLeaveReview={canLeaveReview}
                listingId={id}
                onReviewSubmitted={loadListing}
              />
            </div>
          </div>
        </Container>
      ) : (
        <LoadingContainer />
      )}

      {error && ErrorBanner({ message: error })}

      <Snackbar
        open={showBookingSuccess}
        autoHideDuration={6000}
        onClose={() => setShowBookingSuccess(false)}
        anchorOrigin={{ vertical: 'top', horizontal: 'center' }}
      >
        <Alert onClose={() => setShowBookingSuccess(false)} severity="success" sx={{ width: '100%' }}>
          Booking confirmed! Check your notifications for status updates.
        </Alert>
      </Snackbar>
    </div>
  );
};

export default ViewListing;
