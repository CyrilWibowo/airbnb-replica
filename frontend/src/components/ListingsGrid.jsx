import ErrorBanner from './common/ErrorBanner';
import { useNavigate } from 'react-router-dom';
import styles from './ListingsGrid.module.css';
import { useState } from 'react';
import PublishModal from './PublishModal';
import { apiCallPut } from '../utils';
import ThumbnailDisplay from './ThumbnailDisplay';

const ListingsGrid = ({
  listings,
  error,
  emptyMessage,
  isEditable = true,
  token,
  onPublishSuccess,
  onListingClick,
}) => {
  const navigate = useNavigate();
  const [publishModalOpen, setPublishModalOpen] = useState(false);
  const [selectedListing, setSelectedListing] = useState(null);
  const [, setPublishError] = useState('');
  const [, setUnpublishError] = useState('');

  const handlePublishClick = (listing) => {
    // console.log(listing);
    setSelectedListing(listing);
    setPublishModalOpen(true);
    setPublishError('');
  };

  const handlePublish = async (availabilities) => {
    try {
      await apiCallPut(token, `listings/publish/${selectedListing.id}`, { availability: availabilities });
      setPublishModalOpen(false);
      setSelectedListing(null);
      if (onPublishSuccess) {
        onPublishSuccess();
      }
    } catch (err) {
      setPublishError(err.message || 'Failed to publish listing.');
    }
  };

  const handleListingClick = async (listing) => {
    if (onListingClick) {
      onListingClick(listing);
    } else {
      navigate(`/view/${listing.id}`);
    }
  };

  const handleCloseModal = () => {
    setPublishModalOpen(false);
    setSelectedListing(null);
    setPublishError('');
  };

  const handleUnpublish = async (listing) => {
    if (
      !window.confirm(
        `Are you sure you want to unpublish "${listing.title}"? This will remove all availability and hide it from users.`
      )
    ) {
      return;
    }

    try {
      await apiCallPut(token, `listings/unpublish/${listing.id}`, {});
      if (onPublishSuccess) {
        onPublishSuccess();
      }
    } catch (err) {
      setUnpublishError(err.message || 'Failed to unpublish listing.');
    }
  };

  if (error) {
    return <ErrorBanner message={error} />;
  }

  return (
    <>
      {listings.length === 0 ? (
        <p className={styles.empty}>{emptyMessage}</p>
      ) : (
        <div className={styles.listingsGrid}>
          {listings.map((listing) => (
            <div key={listing.id} className={styles.card}>
              <ThumbnailDisplay thumbnail={listing.thumbnail} className={styles.thumbnail} />
              <div className={styles.details}>
                <h3 onClick={() => handleListingClick(listing)}>{listing.title}</h3>
                <p>{listing.address}</p>
                <p>${listing.price} per night</p>
                {isEditable && (
                  <div className={styles.buttonGroup}>
                    <button className={styles.editButton} onClick={() => navigate(`/edit-listing/${listing.id}`)}>
                      Edit
                    </button>
                    {listing.published && (
                      <button
                        className={styles.bookingsButton}
                        onClick={() => navigate(`/listing-bookings/${listing.id}`)}
                      >
                        View Bookings
                      </button>
                    )}

                    {!listing.published ? (
                      <button className={styles.publishButton} onClick={() => handlePublishClick(listing)}>
                        Publish
                      </button>
                    ) : (
                      <button className={styles.unpublishButton} onClick={() => handleUnpublish(listing)}>
                        Unpublish
                      </button>
                    )}
                  </div>
                )}
              </div>
            </div>
          ))}
        </div>
      )}
      <PublishModal
        isOpen={publishModalOpen}
        onClose={handleCloseModal}
        onPublish={handlePublish}
        listingTitle={selectedListing?.title || ''}
      />
    </>
  );
};

export default ListingsGrid;
