import { Box, TextField, Typography } from '@mui/material';

const DateRangeFilter = ({ value, onChange }) => (
  <Box>
    <Typography variant="body2">Available Dates</Typography>
    <Box sx={{ display: 'flex', gap: 1 }}>
      <TextField
        type="date"
        label="Start Date"
        value={value.start}
        onChange={(e) => onChange({ ...value, start: e.target.value })}
        InputLabelProps={{ shrink: true }}
        fullWidth
      />
      <TextField
        type="date"
        label="End Date"
        value={value.end}
        onChange={(e) => onChange({ ...value, end: e.target.value })}
        InputLabelProps={{ shrink: true }}
        fullWidth
      />
    </Box>
  </Box>
);

export default DateRangeFilter;
