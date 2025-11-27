import { useState } from 'react';
import styles from './PublishModal.module.css';
import ErrorBanner from './common/ErrorBanner';

const PublishModal = ({ isOpen, onClose, onPublish, listingTitle }) => {
  const [availabilities, setAvailabilities] = useState([{ start: '', end: '' }]);
  const [error, setError] = useState('');

  const today = new Date().toISOString().split('T')[0];

  const handleAvailabilityChange = (index, field, value) => {
    const updated = [...availabilities];
    updated[index][field] = value;
    setAvailabilities(updated);
  };

  const addAvailability = () => {
    setAvailabilities([...availabilities, { start: '', end: '' }]);
  };

  const removeAvailability = (index) => {
    const updated = availabilities.filter((_, i) => i !== index);
    setAvailabilities(updated);
  };

  const handleSubmit = (e) => {
    e.preventDefault();
    setError('');

    const hasEmpty = availabilities.some((av) => !av.start || !av.end);
    if (hasEmpty) {
      setError('Please fill in all availability dates');
      return;
    }

    const hasInvalid = availabilities.some((av) => new Date(av.end) < new Date(av.start));
    if (hasInvalid) {
      setError('End date must be after start date');
      return;
    }

    const hasPastDates = availabilities.some(
      (av) => new Date(av.start) < new Date(today) || new Date(av.end) < new Date(today)
    );
    if (hasPastDates) {
      setError('Availability dates cannot be in the past');
      return;
    }

    onPublish(availabilities);
  };

  if (!isOpen) return null;

  return (
    <div className={styles.modalOverlay} onClick={onClose}>
      <div
        className={styles.modalContent}
        role="dialog"
        aria-modal="true"
        aria-labelledby="publishModalTitle"
        onClick={(e) => e.stopPropagation()}
      >
        <h2>Publish Listing</h2>
        <p className={styles.subtitle}>Set availability for: {listingTitle}</p>

        {error && <ErrorBanner message={error} />}

        <form onSubmit={handleSubmit} className={styles.form}>
          <div className={styles.availabilitiesSection}>
            <label>Availability Dates</label>
            {availabilities.map((availability, index) => (
              <div key={index} className={styles.availabilityRow}>
                <div className={styles.dateInputs}>
                  <input
                    type="date"
                    name="startDate"
                    value={availability.start}
                    onChange={(e) => handleAvailabilityChange(index, 'start', e.target.value)}
                    className={styles.dateInput}
                    required
                    min={today}
                  />
                  <span className={styles.dateSeparator}>to</span>
                  <input
                    type="date"
                    name="endDate"
                    value={availability.end}
                    onChange={(e) => handleAvailabilityChange(index, 'end', e.target.value)}
                    className={styles.dateInput}
                    required
                    min={availability.start || today}
                  />
                </div>
                {availabilities.length > 1 && (
                  <button type="button" onClick={() => removeAvailability(index)} className={styles.removeButton}>
                    Remove
                  </button>
                )}
              </div>
            ))}
            <button type="button" onClick={addAvailability} className={styles.addButton}>
              Add Another Date Range
            </button>
          </div>

          <div className={styles.buttonGroup}>
            <button type="button" onClick={onClose} className={styles.cancelButton}>
              Cancel
            </button>
            <button type="submit" className={styles.publishButton}>
              Publish Listing
            </button>
          </div>
        </form>
      </div>
    </div>
  );
};

export default PublishModal;
