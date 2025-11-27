import { useContext, useState } from 'react';
import { useNavigate } from 'react-router-dom';
import { NotificationContext } from '../context/NotificationContext';
import styles from './NotificationsPanel.module.css';
import {
  Badge,
  IconButton,
  Popover,
  List,
  ListItem,
  ListItemText,
  Typography,
  Box,
  Button,
  Divider,
} from '@mui/material';
import NotificationsIcon from '@mui/icons-material/Notifications';
import CheckCircleIcon from '@mui/icons-material/CheckCircle';
import CancelIcon from '@mui/icons-material/Cancel';
import PendingIcon from '@mui/icons-material/Pending';

const NotificationsPanel = () => {
  const { notifications, unreadCount, markAsRead, markAllAsRead } = useContext(NotificationContext);
  const [anchorEl, setAnchorEl] = useState(null);
  const navigate = useNavigate();

  const handleClick = (event) => {
    setAnchorEl(event.currentTarget);
  };

  const handleClose = () => {
    setAnchorEl(null);
  };

  const handleNotificationClick = (notification) => {
    markAsRead(notification.id);

    if (notification.type === 'booking_request') {
      navigate(`/listing-bookings/${notification.listingId}`);
    } else if (notification.type === 'booking_status') {
      navigate(`/view/${notification.listingId}`);
    }

    handleClose();
  };

  const formatDate = (dateRange) => {
    const start = new Date(dateRange.start).toLocaleDateString();
    const end = new Date(dateRange.end).toLocaleDateString();
    return `${start} - ${end}`;
  };

  const getNotificationIcon = (notification) => {
    if (notification.type === 'booking_request') {
      return <PendingIcon color="warning" />;
    } else if (notification.status === 'accepted') {
      return <CheckCircleIcon color="success" />;
    } else if (notification.status === 'declined') {
      return <CancelIcon color="error" />;
    }
    return <NotificationsIcon sx={{ color: 'white' }} />;
  };

  const getNotificationText = (notification) => {
    if (notification.type === 'booking_request') {
      return {
        primary: `New booking request for "${notification.listingTitle}"`,
        secondary: `${notification.guestEmail} requested ${formatDate(notification.dateRange)} • $${
          notification.totalPrice
        }`,
      };
    } else if (notification.type === 'booking_status') {
      return {
        primary: `Booking ${notification.status}`,
        secondary: `Your booking for ${formatDate(notification.dateRange)} was ${notification.status} • $${
          notification.totalPrice
        }`,
      };
    }
    return { primary: 'Notification', secondary: '' };
  };

  const open = Boolean(anchorEl);

  return (
    <>
      <IconButton onClick={handleClick} color="inherit" className={styles.notificationButton}>
        <Badge badgeContent={unreadCount} color="error">
          <NotificationsIcon sx={{ color: 'white' }} />
        </Badge>
      </IconButton>

      <Popover
        open={open}
        anchorEl={anchorEl}
        onClose={handleClose}
        anchorOrigin={{
          vertical: 'bottom',
          horizontal: 'right',
        }}
        transformOrigin={{
          vertical: 'top',
          horizontal: 'right',
        }}
        className={styles.popover}
      >
        <Box className={styles.notificationsContainer}>
          <Box className={styles.header}>
            <Typography variant="h6">Notifications</Typography>
            {notifications.length > 0 && unreadCount > 0 && (
              <Button size="small" onClick={markAllAsRead}>
                Mark all read
              </Button>
            )}
          </Box>
          <Divider />

          {notifications.length === 0 ? (
            <Box className={styles.emptyState}>
              <NotificationsIcon className={styles.emptyIcon} sx={{ color: 'white' }} />
              <Typography variant="body2" color="text.secondary">
                You have no new notifications
              </Typography>
            </Box>
          ) : (
            <List className={styles.notificationsList}>
              {notifications.map((notification) => {
                const { primary, secondary } = getNotificationText(notification);
                return (
                  <ListItem
                    key={notification.id}
                    button
                    onClick={() => handleNotificationClick(notification)}
                    className={`${styles.notificationItem} ${!notification.read ? styles.unread : ''}`}
                  >
                    <Box className={styles.notificationIcon}>{getNotificationIcon(notification)}</Box>
                    <ListItemText
                      primary={primary}
                      secondary={secondary}
                      slotProps={{
                        primary: {
                          variant: 'body2',
                          className: !notification.read ? styles.unreadText : '',
                        },
                        secondary: {
                          variant: 'caption',
                        },
                      }}
                    />
                    {!notification.read && <Box className={styles.unreadDot} />}
                  </ListItem>
                );
              })}
            </List>
          )}
        </Box>
      </Popover>
    </>
  );
};

export default NotificationsPanel;
