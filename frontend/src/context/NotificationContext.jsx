import { createContext, useState, useEffect, useContext } from 'react';
import { AuthContext } from './AuthContext';
import { apiCallGet } from '../utils';

export const NotificationContext = createContext();

export const NotificationProvider = ({ children }) => {
  const { token, userEmail } = useContext(AuthContext);
  const [notifications, setNotifications] = useState([]);
  const [unreadCount, setUnreadCount] = useState(0);

  const storageKey = userEmail ? `notifications_${userEmail}` : 'notifications';

  useEffect(() => {
    if (userEmail) {
      const saved = localStorage.getItem(storageKey);
      if (saved) {
        const parsed = JSON.parse(saved);
        setNotifications(parsed);
        setUnreadCount(parsed.filter((n) => !n.read).length);
      }
    } else {
      setNotifications([]);
      setUnreadCount(0);
    }
  }, [userEmail]);

  useEffect(() => {
    if (userEmail && notifications.length > 0) {
      localStorage.setItem(storageKey, JSON.stringify(notifications));
    }
    setUnreadCount(notifications.filter((n) => !n.read).length);
  }, [notifications, userEmail, storageKey]);

  useEffect(() => {
    if (!token || !userEmail) {
      setNotifications([]);
      setUnreadCount(0);
      return;
    }

    const checkNotifications = async () => {
      try {
        const [listingsRes, bookingsRes] = await Promise.all([
          apiCallGet(token, 'listings'),
          apiCallGet(token, 'bookings'),
        ]);

        const newNotifications = [];
        const myListings = listingsRes.listings.filter((l) => l.owner === userEmail);
        const myListingIds = myListings.map((l) => l.id);

        const hostBookings = bookingsRes.bookings.filter(
          (b) => myListingIds.includes(Number(b.listingId)) && b.owner !== userEmail
        );

        hostBookings.forEach((booking) => {
          const listing = myListings.find((l) => l.id === booking.listingId);
          if (booking.status === 'pending') {
            newNotifications.push({
              id: `booking-request-${booking.id}`,
              type: 'booking_request',
              bookingId: booking.id,
              listingId: booking.listingId,
              listingTitle: listing?.title || 'Unknown Listing',
              guestEmail: booking.owner,
              dateRange: booking.dateRange,
              totalPrice: booking.totalPrice,
              timestamp: new Date().toISOString(),
              read: false,
            });
          }
        });

        const guestBookings = bookingsRes.bookings.filter((b) => b.owner === userEmail);
        guestBookings.forEach((booking) => {
          if (booking.status === 'accepted' || booking.status === 'declined') {
            newNotifications.push({
              id: `booking-status-${booking.id}`,
              type: 'booking_status',
              bookingId: booking.id,
              listingId: booking.listingId,
              status: booking.status,
              dateRange: booking.dateRange,
              totalPrice: booking.totalPrice,
              timestamp: new Date().toISOString(),
              read: false,
            });
          }
        });

        setNotifications((prev) => {
          const existingNotifMap = new Map(prev.map((n) => [n.id, n]));
          const currentNotifIds = new Set(newNotifications.map(n => n.id));
          const stillValid = prev.filter(n => currentNotifIds.has(n.id));
          newNotifications.forEach((notif) => {
            if (!existingNotifMap.has(notif.id)) {
              stillValid.push(notif);
            }
          });

          const filtered = stillValid.filter(n => !n.read);
          return filtered;
        });
      } catch (err) {
        console.error('Failed to fetch notifications:', err);
      }
    };

    checkNotifications();
    const interval = setInterval(checkNotifications, 5000);

    return () => clearInterval(interval);
  }, [token, userEmail]);

  const markAsRead = (notificationId) => {
    setNotifications((prev) => prev.filter((n) => n.id !== notificationId));
  };

  const markAllAsRead = () => {
    setNotifications([]);
  };

  return (
    <NotificationContext.Provider
      value={{
        notifications,
        unreadCount,
        markAsRead,
        markAllAsRead,
      }}
    >
      {children}
    </NotificationContext.Provider>
  );
};
