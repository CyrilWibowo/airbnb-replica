import { Box, TextField, Button, Typography } from '@mui/material';
import styles from '../CreateListing.module.css';

const ImagesSection = ({ images, onChange, onAdd, onRemove }) => {
  return (
    <Box className={styles.section}>
      <Typography variant="body1" sx={{ mb: 1 }}>
        Property Images
      </Typography>
      {images.map((image, index) => (
        <Box key={index} className={styles.imageRow} sx={{ display: 'flex', gap: 1, mb: 1 }}>
          <TextField
            fullWidth
            size="small"
            placeholder="Image URL"
            name="propertyImages"
            value={image}
            onChange={(e) => onChange(index, e.target.value)}
          />
          {images.length > 1 && (
            <Button variant="outlined" color="error" onClick={() => onRemove(index)} size="small">
              Remove
            </Button>
          )}
        </Box>
      ))}
      <Button variant="outlined" onClick={onAdd} size="small">
        Add Image
      </Button>
    </Box>
  );
};

export default ImagesSection;
