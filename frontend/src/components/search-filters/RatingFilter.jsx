import { FormControl, InputLabel, Select, MenuItem } from '@mui/material';

const RatingFilter = ({ value, onChange }) => (
  <FormControl fullWidth>
    <InputLabel>Sort by Rating</InputLabel>
    <Select value={value} label="Sort by Rating" onChange={(e) => onChange(e.target.value)}>
      <MenuItem value="">None</MenuItem>
      <MenuItem value="desc">Highest to Lowest</MenuItem>
      <MenuItem value="asc">Lowest to Highest</MenuItem>
    </Select>
  </FormControl>
);

export default RatingFilter;
