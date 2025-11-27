import { useState, useContext, useEffect } from 'react';
import { useNavigate } from 'react-router-dom';
import { AuthContext } from '../context/AuthContext';
import { apiCallGet } from '../utils';
import ListingsGrid from './ListingsGrid';
import styles from './MyListings.module.css';
import { Box, Button, Typography } from '@mui/material';
import ErrorBanner from './common/ErrorBanner';
import ProfitGraph from './my-listings/ProfitGraph';
import { calculateProfitData } from '../utils';

const MyListings = () => {
  const { token, userEmail } = useContext(AuthContext);
  const navigate = useNavigate();
  const [error, setError] = useState('');
  const [listings, setListings] = useState([]);
  const [profitData, setProfitData] = useState([]);

  const fetchListings = async () => {
    try {
      const res = await apiCallGet(token, 'listings');
      const allListings = res.listings || [];
      const myListings = allListings.filter((listing) => listing.owner === userEmail);

      const listingsWithDetails = await Promise.all(
        myListings.map(async (listing) => {
          const fullListing = await apiCallGet(token, `listings/${listing.id}`);
          return { ...listing, ...fullListing.listing };
        })
      );

      setListings(listingsWithDetails);

      if (listingsWithDetails.length > 0) {
        const chartData = await calculateProfitData(token, listingsWithDetails);
        setProfitData(chartData);
      }
    } catch (err) {
      setError(err.message || 'Failed to fetch listings.');
    }
  };

  useEffect(() => {
    if (token && userEmail) {
      fetchListings();
    }
  }, [token, userEmail]);

  const handleClick = async (e) => {
    void e;
    navigate('/create-listing');
  };

  return (
    <>
      <div className={styles.container}>
        <Box className={styles.header}>
          <Typography variant="h4">My Listings</Typography>

          <Button variant="contained" onClick={handleClick}>
            Create New Listing
          </Button>
        </Box>

        {/* Profit Graph */}
        {listings.length > 0 && profitData.length > 0 && <ProfitGraph data={profitData} />}
        {error && <ErrorBanner message={error} />}

        <ListingsGrid
          listings={listings}
          error={error}
          emptyMessage="You have no listings yet 😗🎶."
          isEditable={true}
          token={token}
          onPublishSuccess={fetchListings}
        />
      </div>
    </>
  );
};

export default MyListings;
