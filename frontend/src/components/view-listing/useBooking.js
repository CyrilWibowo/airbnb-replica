import { useState, useEffect } from 'react';
import { apiCallGet, apiCallPost, getAvailabilityDates } from '../../utils';

export const useBooking = ({ token, userEmail, listingId, listingPrice }) => {
  const [bookingDates, setBookingDates] = useState({ start: '', end: '' });
  const [bookingError, setBookingError] = useState('');
  const [bookingLoading, setBookingLoading] = useState(false);
  const [showBookingSuccess, setShowBookingSuccess] = useState(false);
  const [bookings, setBookings] = useState([]);
  const [listing, setListing] = useState(null);
  const { start, end } = getAvailabilityDates(listing || { availability: [{ start: '', end: '' }] });

  useEffect(() => {
    const loadListing = async () => {
      try {
        const data = await apiCallGet(token, `listings/${listingId}`);
        setListing(data.listing);
      } catch (err) {
        console.error(err);
      }
    };

    loadListing();
  }, [token, listingId]);

  const calculateBookingTotal = () => {
    if (!bookingDates.start || !bookingDates.end) return null;

    const startDate = new Date(bookingDates.start);
    const endDate = new Date(bookingDates.end);

    if (startDate >= endDate) return null;

    const nights = Math.ceil((endDate - startDate) / (1000 * 60 * 60 * 24));
    return {
      nights,
      total: nights * parseFloat(listingPrice),
    };
  };

  const refreshBookings = async () => {
    if (!token || !userEmail) return;

    const bookingsData = await apiCallGet(token, 'bookings');
    const userBookingsForListing = bookingsData.bookings.filter(
      (b) => b.listingId === listingId && b.owner === userEmail
    );
    setBookings(userBookingsForListing);
  };

  const handleMakeBooking = async () => {
    setBookingError('');

    if (!bookingDates.start || !bookingDates.end) {
      setBookingError('Please select both start and end dates.');
      return;
    }

    const { nights, total } = calculateBookingTotal() || {};
    if (!nights) {
      setBookingError('End date must be after start date.');
      return;
    }

    if (bookingDates.start < start || bookingDates.end > end) {
      setBookingError(`This property is only available from ${start} to ${end}.`);
      return;
    }

    setBookingLoading(true);
    try {
      await apiCallPost(token, `bookings/new/${listingId}`, {
        dateRange: { start: bookingDates.start, end: bookingDates.end },
        totalPrice: total,
      });

      setShowBookingSuccess(true);
      setBookingDates({ start: '', end: '' });
      await refreshBookings();
    } catch (err) {
      setBookingError(err.message || 'Failed to create booking.');
    } finally {
      setBookingLoading(false);
    }
  };

  useEffect(() => {
    if (listingId) {
      refreshBookings();
    }
  }, [listingId]);

  return {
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
  };
};
