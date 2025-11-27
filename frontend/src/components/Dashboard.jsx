import { useState, useContext, useEffect } from 'react';
import { useNavigate } from 'react-router-dom';
import { AuthContext } from '../context/AuthContext';
import { apiCallGet } from '../utils';
import ListingsGrid from './ListingsGrid';
import styles from './Dashboard.module.css';
import { Container, Typography, Box, Button } from '@mui/material';
import FilterListIcon from '@mui/icons-material/FilterList';
import SearchBar from './search-filters/Searchbar';
import BedroomFilter from './search-filters/BedroomFilter';
import PriceFilter from './search-filters/PriceFilter';
import DateRangeFilter from './search-filters/DateRangeFilter';
import RatingFilter from './search-filters/RatingFilter';
import { LoadingContainer } from './common/LoadingContainer';
import ErrorBanner from './common/ErrorBanner';

const Dashboard = () => {
  const { token } = useContext(AuthContext);
  const navigate = useNavigate();
  const [error, setError] = useState('');
  const [allListings, setAllListings] = useState([]);
  const [filteredListings, setFilteredListings] = useState([]);
  const [loading, setLoading] = useState(true);

  const [searchQuery, setSearchQuery] = useState('');
  const [bedroomRange, setBedroomRange] = useState([0, 10]);
  const [priceRange, setPriceRange] = useState([0, 1000]);
  const [dateRange, setDateRange] = useState({ start: '', end: '' });
  const [sortOrder, setSortOrder] = useState('');

  useEffect(() => {
    const fetchPublishedListings = async () => {
      try {
        setLoading(true);
        const res = await apiCallGet(token, 'listings');

        const listingsWithDetails = await Promise.all(
          res.listings.map(async (l) => {
            const fullListing = await apiCallGet(token, `listings/${l.id}`);
            return {
              ...l,
              ...fullListing.listing,
            };
          })
        );

        const publishedListings = listingsWithDetails.filter((listing) => listing.published);
        setAllListings(publishedListings);
        setFilteredListings(publishedListings);
        setLoading(false);
      } catch (err) {
        setError(err.message || 'Failed to fetch listings.');
        setLoading(false);
      }
    };

    fetchPublishedListings();
  }, [token]);

  const handleSearch = () => {
    let results = [...allListings];

    // Text search filter
    if (searchQuery.trim()) {
      const queryWords = searchQuery
        .toLowerCase()
        .split(' ')
        .filter((word) => word);
      results = results.filter((listing) => {
        const title = listing.title?.toLowerCase() || '';
        const address = listing.address?.toLowerCase() || '';
        return queryWords.some((word) => title.includes(word) || address.includes(word));
      });
    }

    // Bedroom filter
    results = results.filter((listing) => {
      const bedrooms = listing.metadata?.bedrooms || [];
      const totalBeds = bedrooms.reduce((sum, room) => sum + (parseInt(room.beds) || 0), 0);
      return totalBeds >= bedroomRange[0] && totalBeds <= bedroomRange[1];
    });

    // Price filter
    results = results.filter((listing) => {
      const price = parseFloat(listing.price) || 0;
      return price >= priceRange[0] && price <= priceRange[1];
    });

    // Date range filter
    if (dateRange.start && dateRange.end) {
      const searchStart = new Date(dateRange.start);
      const searchEnd = new Date(dateRange.end);

      results = results.filter((listing) => {
        const availability = listing.availability || [];
        return availability.some((range) => {
          const availStart = new Date(range.start);
          const availEnd = new Date(range.end);
          return availStart <= searchStart && availEnd >= searchEnd;
        });
      });
    }

    // Sort by review rating
    if (sortOrder) {
      results.sort((a, b) => {
        const ratingA = calculateAverageRating(a.reviews || []);
        const ratingB = calculateAverageRating(b.reviews || []);
        return sortOrder === 'asc' ? ratingA - ratingB : ratingB - ratingA;
      });
    }

    setFilteredListings(results);
  };

  const calculateAverageRating = (reviews) => {
    if (!reviews || reviews.length === 0) return 0;
    const sum = reviews.reduce((acc, review) => acc + (review.rating || 0), 0);
    return sum / reviews.length;
  };

  const handleReset = () => {
    setSearchQuery('');
    setBedroomRange([0, 10]);
    setPriceRange([0, 1000]);
    setDateRange({ start: '', end: '' });
    setSortOrder('');
    setFilteredListings(allListings);
  };

  if (loading) {
    return <LoadingContainer />;
  }

  const handleListingClick = async (listing) => {
    navigate(`/view/${listing.id}`, {
      state: {
        dateRange: dateRange.start && dateRange.end ? dateRange : null,
      },
    });
  };

  return (
    <Container>
      <Typography variant="h4" align="center" sx={{ mt: 3, mb: 3 }}>
        AirBrb
      </Typography>

      {/* Search Section */}
      <Box className={styles.searchSection}>
        <SearchBar value={searchQuery} onChange={setSearchQuery} />

        {/* Filters */}
        <Box className={styles.filtersContainer}>
          <BedroomFilter value={bedroomRange} onChange={setBedroomRange} />
          <PriceFilter value={priceRange} onChange={setPriceRange} />
          <DateRangeFilter value={dateRange} onChange={setDateRange} />
          <RatingFilter value={sortOrder} onChange={setSortOrder} />
        </Box>

        {/* Action Buttons */}
        <Box className={styles.buttonGroup}>
          <Button variant="contained" onClick={handleSearch} startIcon={<FilterListIcon />}>
            Apply Filters
          </Button>
          <Button variant="outlined" onClick={handleReset}>
            Reset
          </Button>
        </Box>
      </Box>

      {error && <ErrorBanner message={error} />}

      <ListingsGrid
        listings={filteredListings}
        error={error}
        emptyMessage="No listings match your search criteria."
        isEditable={false}
        onListingClick={handleListingClick}
      />
    </Container>
  );
};

export default Dashboard;
