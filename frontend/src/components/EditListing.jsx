import { useState, useContext, useEffect } from 'react';
import { useNavigate, useParams } from 'react-router-dom';
import { apiCallGet, apiCallPut } from '../utils';
import { AuthContext } from '../context/AuthContext';
import styles from './EditListing.module.css';
import { Typography } from '@mui/material';
import { LoadingContainer } from './common/LoadingContainer';
import ListingForm from './create-listing/ListingForm';
import ErrorBanner from './common/ErrorBanner';

const EditListing = () => {
  const { token } = useContext(AuthContext);
  const navigate = useNavigate();
  const { id } = useParams();
  const [error, setError] = useState('');
  const [loading, setLoading] = useState(true);

  const [form, setForm] = useState({
    title: '',
    address: '',
    price: '',
    thumbnail: '',
    propertyType: '',
    bathrooms: '',
    bedrooms: [{ beds: '', type: '' }],
    amenities: '',
    images: [''],
  });

  useEffect(() => {
    const fetchListing = async () => {
      try {
        const res = await apiCallGet(token, `listings/${id}`);
        setForm({
          title: res.listing.title || '',
          address: res.listing.address || '',
          price: res.listing.price || '',
          thumbnail: res.listing.thumbnail || '',
          propertyType: res.listing.metadata?.propertyType || '',
          bathrooms: res.listing.metadata?.bathrooms || '',
          bedrooms: res.listing.metadata?.bedrooms || [{ beds: '', type: '' }],
          amenities: res.listing.metadata?.amenities || '',
          images: res.listing.metadata?.images || [''],
        });
        setLoading(false);
      } catch (err) {
        setError(err.message || 'Failed to fetch listing.');
        setLoading(false);
      }
    };

    if (token && id) {
      fetchListing();
    }
  }, [token, id]);

  const handleSubmit = async (e) => {
    e.preventDefault();
    setError('');

    const payload = {
      title: form.title,
      address: form.address,
      price: form.price,
      thumbnail: form.thumbnail,
      metadata: {
        propertyType: form.propertyType,
        bathrooms: form.bathrooms,
        bedrooms: form.bedrooms,
        amenities: form.amenities,
        images: form.images.filter((img) => img.trim() !== ''),
      },
    };
    try {
      await apiCallPut(token, `listings/${id}`, payload);
      navigate('/my-listings');
    } catch (err) {
      setError(err.message || 'Failed to update listing.');
    }
  };

  if (loading) {
    return <LoadingContainer />;
  }
  return (
    <div className={styles.container}>
      <Typography variant="h4" align="center">
        Edit Listing
      </Typography>
      <ErrorBanner message={error} />

      <ListingForm form={form} setForm={setForm} onSubmit={handleSubmit} showImages={true} isEditing={true} />
    </div>
  );
};

export default EditListing;
