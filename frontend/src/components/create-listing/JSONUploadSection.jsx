import { useState } from 'react';
import UploadFileIcon from '@mui/icons-material/UploadFile';
import { Button, Box } from '@mui/material';
import { validateListingData } from '../../utils';
import styles from '../CreateListing.module.css';

const JSONUploadSection = ({ setForm }) => {
  const [uploadError, setUploadError] = useState('');
  const [uploadSuccess, setUploadSuccess] = useState('');

  const handleFileUpload = (e) => {
    const file = e.target.files?.[0];
    if (!file) return;

    setUploadError('');
    setUploadSuccess('');

    const reader = new FileReader();
    reader.onload = (event) => {
      try {
        const data = JSON.parse(event.target.result);
        const errors = validateListingData(data);

        if (errors.length > 0) {
          setUploadError(errors.join('\n'));
          return;
        }

        setForm({
          title: data.title ?? '',
          address: data.address ?? '',
          price: String(data.price ?? ''),
          thumbnail: data.thumbnail ?? '',
          propertyType: data.metadata?.propertyType ?? '',
          bathrooms: String(data.metadata?.bathrooms ?? ''),
          bedrooms: data.metadata?.bedrooms ?? [{ beds: '', type: '' }],
          amenities: data.metadata?.amenities ?? '',
          images: data.metadata?.images ?? [''],
        });

        setUploadSuccess('JSON imported!');
      } catch {
        setUploadError('Invalid JSON format.');
      }
    };

    reader.readAsText(file);
    e.target.value = '';
  };

  return (
    <Box className={styles.uploadSection}>
      <input type="file" accept=".json" id="json-upload" hidden onChange={handleFileUpload} />

      <label htmlFor="json-upload">
        <Button variant="outlined" component="span" startIcon={<UploadFileIcon />} fullWidth>
          Upload Listing JSON
        </Button>
      </label>

      {uploadSuccess && <div className={styles.uploadSuccess}>{uploadSuccess}</div>}
      {uploadError && <div className={styles.uploadError}>{uploadError}</div>}
    </Box>
  );
};

export default JSONUploadSection;
