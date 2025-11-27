import { Box, TextField, Typography } from '@mui/material';
import styles from '../CreateListing.module.css';

const AmenitiesField = ({ form, onChange }) => {
  return (
    <Box className={styles.field}>
      <label htmlFor="amenities">Amenities</label>
      <TextField
        id="amenities"
        name="amenities"
        value={form.amenities}
        onChange={(e) => onChange('amenities', e.target.value)}
        multiline
        rows={3}
        placeholder="List amenities separated by commas or line breaks"
        fullWidth
        variant="outlined"
        size="small"
      />
      <Typography variant="caption" color="textSecondary" sx={{ mt: 0.5, display: 'block' }}>
        Example: Wi-Fi, Air Conditioning, Pool, Free Parking
      </Typography>
    </Box>
  );
};

export default AmenitiesField;
