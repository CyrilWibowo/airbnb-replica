import { Box, Typography } from '@mui/material';
import { LineChart, Line, XAxis, YAxis, CartesianGrid, Tooltip, Legend, ResponsiveContainer } from 'recharts';
import styles from '../MyListings.module.css';

const ProfitGraph = ({ data }) => {
  if (!data || data.length === 0) return null;

  return (
    <Box className={styles.profitGraphContainer}>
      <Typography variant="h5" className={styles.profitGraphTitle}>
        My Profits (Last 30 Days)
      </Typography>
      <ResponsiveContainer width="100%" height={300}>
        <LineChart data={data} margin={{ top: 10, right: 30, left: 20, bottom: 15 }}>
          <CartesianGrid strokeDasharray="3 3" />
          <XAxis dataKey="daysAgo" label={{ value: 'Days Ago', position: 'insideBottom', offset: -10 }} reversed />
          <YAxis
            label={{
              value: 'Bookings Profit ($AUD)',
              dy: 90,
              angle: -90,
              position: 'insideLeft',
            }}
          />
          <Tooltip
            formatter={(value) => [`$${value.toFixed(2)}`, 'Profit']}
            labelFormatter={(label) => (label === 0 ? 'Today' : `${label} days ago`)}
          />
          <Legend verticalAlign="top" height={30} />
          <Line
            type="monotone"
            dataKey="profit"
            stroke="#646cff"
            strokeWidth={2}
            dot={{ fill: '#646cff', r: 4 }}
            activeDot={{ r: 6 }}
            name="Daily Profit"
          />
        </LineChart>
      </ResponsiveContainer>
    </Box>
  );
};

export default ProfitGraph;
