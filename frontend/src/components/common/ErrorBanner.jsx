import styles from './Common.module.css';

export const ErrorBanner = ({ message }) => {
  if (!message) return null;
  return (
    <div aria-live="polite" className={styles.error}>
      {message}
    </div>
  );
};

export default ErrorBanner;
