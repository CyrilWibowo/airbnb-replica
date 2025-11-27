import { useNavigate, useLocation } from 'react-router-dom';
import { useContext } from 'react';
import { AuthContext } from '../context/AuthContext';
import { apiCallPost } from '../utils';
import styles from './Navigation.module.css';
import NotificationsPanel from './NotificationsPanel';

const Navigation = () => {
  const { token, logout, userEmail } = useContext(AuthContext);
  const navigate = useNavigate();
  const location = useLocation();

  if (!token) return null;

  const handleLogout = async () => {
    try {
      await apiCallPost(token, 'user/auth/logout', {});
      logout();
      navigate('/login');
    } catch (err) {
      console.error('Logout failed:', err);
      // Even if logout fails, clear token locally
      logout();
      navigate('/login');
    }
  };

  const isActive = (path) => location.pathname === path;

  return (
    <nav className={styles.nav}>
      <div className={styles.navContent}>
        <span className={styles.loggedInMessage}>Logged in as {userEmail}</span>
        <button
          onClick={() => navigate('/listings')}
          className={`${styles.navButton} ${isActive('/listings') ? styles.activeButton : ''}`}
        >
          Dashboard
        </button>
        <button
          onClick={() => navigate('/my-listings')}
          className={`${styles.navButton} ${isActive('/my-listings') ? styles.activeButton : ''}`}
        >
          My Hosted Listings
        </button>
        <NotificationsPanel />
        <button onClick={handleLogout} className={styles.logoutButton}>
          Logout
        </button>
      </div>
    </nav>
  );
};

export default Navigation;
