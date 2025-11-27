import { Box, TextField, Typography } from '@mui/material';

const BedroomFilter = ({ value, onChange }) => (
  <Box>
    <Typography variant="body2">Number of Bedrooms</Typography>
    <Box sx={{ display: 'flex', gap: 1 }}>
      <TextField
        type="number"
        label="Min"
        value={value[0]}
        onChange={(e) => {
          const v = e.target.value;
          onChange([v === '' ? '' : Number(v), value[1]]);
        }}
        inputProps={{ min: 0 }}
        size="small"
        fullWidth
      />
      <TextField
        type="number"
        label="Max"
        value={value[1]}
        onChange={(e) => {
          const v = e.target.value;
          onChange([value[0], v === '' ? '' : Number(v)]);
        }}
        inputProps={{ min: 0 }}
        size="small"
        fullWidth
      />
    </Box>
  </Box>
);

export default BedroomFilter;
