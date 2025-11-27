import { Box, TextField, Typography } from '@mui/material';
import styles from '../CreateListing.module.css';

const ThumbnailField = ({ form, onChange }) => {
  return (
    <Box className={styles.field}>
      <label htmlFor="thumbnail">Thumbnail (Image URL or YouTube URL)</label>
      <TextField
        id="thumbnail"
        name="thumbnail"
        value={form.thumbnail}
        onChange={(e) => onChange('thumbnail', e.target.value)}
        placeholder="Enter image URL or YouTube video URL"
        fullWidth
        variant="outlined"
        size="small"
      />
      <Typography variant="caption" color="textSecondary" sx={{ mt: 0.5, display: 'block' }}>
        Supports image URLs or YouTube links (e.g., https://www.youtube.com/watch?v=...)
      </Typography>
    </Box>
  );
};

export default ThumbnailField;
