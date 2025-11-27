import { useState, useContext } from 'react';
import { useNavigate } from 'react-router-dom';
import { apiCallPost } from '../utils';
import { AuthContext } from '../context/AuthContext';
import { Typography } from '@mui/material';
import styles from './CreateListing.module.css';
import ListingForm from './create-listing/ListingForm';

const CreateListing = () => {
  const { token } = useContext(AuthContext);
  const navigate = useNavigate();
  const [error, setError] = useState('');

  const [form, setForm] = useState({
    title: '',
    address: '',
    price: '',
    thumbnail: '',
    propertyType: '',
    bathrooms: '',
    bedrooms: [{ beds: '', type: '' }],
    amenities: '',
  });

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
      },
    };

    try {
      await apiCallPost(token, 'listings/new', payload);
      navigate('/my-listings');
    } catch (err) {
      setError(err.message || 'Failed to create listing.');
    }
  };

  return (
    <>
      <div className={styles.container}>
        <Typography variant="h4" align="center">
          Create New Listing
        </Typography>
        {error && (
          <div aria-live="polite" className={styles.error}>
            {error}
          </div>
        )}

        <ListingForm
          form={form}
          setForm={setForm}
          onSubmit={handleSubmit}
          showJsonUpload={true}
          showImages={false}
          isEditing={false}
        />
      </div>
    </>
  );
};

export default CreateListing;
