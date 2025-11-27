const port = 5005;

export const apiCallPost = (token, path, body) => {
  return fetch(`http://localhost:${port}/${path}`, {
    method: 'POST',
    headers: {
      'Content-type': 'application/json',
      Authorization: `Bearer ${token}`,
    },
    body: JSON.stringify(body),
  })
    .then((response) => response.json())
    .then((data) => {
      if (data.error) {
        throw new Error(data.error);
      } else {
        return Promise.resolve(data);
      }
    });
};

export const apiCallGet = (token, path) => {
  return fetch(`http://localhost:${port}/${path}`, {
    method: 'GET',
    headers: {
      'Content-type': 'application/json',
      Authorization: `Bearer ${token}`,
    },
  })
    .then((response) => response.json())
    .then((data) => {
      if (data.error) {
        throw new Error(data.error);
      } else {
        return Promise.resolve(data);
      }
    });
};

export const apiCallPut = (token, path, body) => {
  return fetch(`http://localhost:${port}/${path}`, {
    method: 'PUT',
    headers: {
      'Content-type': 'application/json',
      Authorization: `Bearer ${token}`,
    },
    body: JSON.stringify(body),
  })
    .then((response) => response.json())
    .then((data) => {
      if (data.error) {
        throw new Error(data.error);
      } else {
        return Promise.resolve(data);
      }
    });
};

export const apiCallDelete = (token, path) => {
  return fetch(`http://localhost:${port}/${path}`, {
    method: 'DELETE',
    headers: {
      'Content-type': 'application/json',
      Authorization: `Bearer ${token}`,
    },
  })
    .then((response) => response.json())
    .then((data) => {
      if (data.error) {
        throw new Error(data.error);
      } else {
        return Promise.resolve(data);
      }
    });
};

export const getListingFromMetadata = async (token, listing) => {
  try {
    const res = await apiCallGet(token, `listings/${listing.id}`);
    return res;
  } catch (err) {
    return;
  }
};

export const validateListingData = (data) => {
  const errors = [];

  if (!data.title || typeof data.title !== 'string') {
    errors.push('Title is required and must be a string');
  }
  if (!data.address || typeof data.address !== 'string') {
    errors.push('Address is required and must be a string');
  }
  if (!data.price || (typeof data.price !== 'string' && typeof data.price !== 'number')) {
    errors.push('Price is required and must be a string or number');
  }
  if (!data.thumbnail || typeof data.thumbnail !== 'string') {
    errors.push('Thumbnail is required and must be a string');
  }

  if (data.metadata) {
    if (data.metadata.propertyType && typeof data.metadata.propertyType !== 'string') {
      errors.push('Property type must be a string');
    }
    if (
      data.metadata.bathrooms &&
      typeof data.metadata.bathrooms !== 'string' &&
      typeof data.metadata.bathrooms !== 'number'
    ) {
      errors.push('Bathrooms must be a string or number');
    }
    if (data.metadata.bedrooms) {
      if (!Array.isArray(data.metadata.bedrooms)) {
        errors.push('Bedrooms must be an array');
      } else {
        data.metadata.bedrooms.forEach((bedroom, index) => {
          if (!bedroom.beds || (typeof bedroom.beds !== 'string' && typeof bedroom.beds !== 'number')) {
            errors.push(`Bedroom ${index + 1}: beds is required and must be a string or number`);
          }
          if (!bedroom.type || typeof bedroom.type !== 'string') {
            errors.push(`Bedroom ${index + 1}: type is required and must be a string`);
          }
        });
      }
    }
    if (data.metadata.amenities && typeof data.metadata.amenities !== 'string') {
      errors.push('Amenities must be a string');
    }
    if (data.metadata.images) {
      if (!Array.isArray(data.metadata.images)) {
        errors.push('Images must be an array');
      } else {
        data.metadata.images.forEach((img, index) => {
          if (typeof img !== 'string') {
            errors.push(`Image ${index + 1} must be a string`);
          }
        });
      }
    }
  }

  return errors;
};

// Takes in token and current user's listings and calculates profit data from bookings for last 30 days
export const calculateProfitData = async (token, listings) => {
  const today = new Date();
  const profitByDay = Array(31).fill(0);

  // Fetch all bookings
  const data = await apiCallGet(token, 'bookings');
  if (data.error || !data.bookings) return [];

  listings.forEach((listing) => {
    if (!listing.availability) return;

    // get all bookings for current listing
    const listingBookings = data.bookings.filter(
      (booking) => Number(booking.listingId) === listing.id && booking.status === 'accepted'
    );

    // calculate profits
    listingBookings.forEach((booking) => {
      const bookingStart = new Date(booking.dateRange.start);
      const bookingEnd = new Date(booking.dateRange.end);
      const pricePerNight = parseFloat(listing.price);

      let currentDate = new Date(bookingStart);
      while (currentDate < bookingEnd) {
        const normalize = (d) => new Date(d.getFullYear(), d.getMonth(), d.getDate());
        const daysAgo = Math.floor((normalize(today) - normalize(currentDate)) / (1000 * 60 * 60 * 24));

        if (daysAgo >= 0 && daysAgo <= 30) {
          profitByDay[daysAgo] += pricePerNight;
        }

        currentDate.setDate(currentDate.getDate() + 1);
      }
    });
  });

  // Build chart data
  return profitByDay.map((profit, daysAgo) => ({
    daysAgo,
    profit: parseFloat(profit.toFixed(2)),
  }));
};

export const calculateStayPrice = (pricePerNight, startDate, endDate) => {
  if (!startDate || !endDate) return null;
  const start = new Date(startDate);
  const end = new Date(endDate);
  const nights = Math.ceil((end - start) / (1000 * 60 * 60 * 24));
  return nights * parseFloat(pricePerNight);
};

export const isYouTubeUrl = (url) => {
  return url.includes('youtube.com') || url.includes('youtu.be');
};

// Calculate the number of days a listing has been online
export const calculateDaysOnline = (listing) => {
  if (!listing || !listing.postedOn) return 0;
  const posted = new Date(listing.postedOn);
  const now = new Date();
  const diffTime = Math.abs(now - posted);
  return Math.ceil(diffTime / (1000 * 60 * 60 * 24));
};

// Calculate total days booked and total profit from bookings in the current year
export const calculateYearStats = (bookings) => {
  const currentYear = new Date().getFullYear();
  const acceptedBookings = bookings.filter(
    (b) =>
      b.status === 'accepted' &&
      (new Date(b.dateRange.start).getFullYear() === currentYear ||
        new Date(b.dateRange.end).getFullYear() === currentYear)
  );

  let totalDays = 0;
  let totalProfit = 0;

  acceptedBookings.forEach((booking) => {
    const start = new Date(booking.dateRange.start);
    const end = new Date(booking.dateRange.end);
    const nights = Math.ceil((end - start) / (1000 * 60 * 60 * 24));
    totalDays += nights;
    totalProfit += booking.totalPrice || 0;
  });

  return { totalDays, totalProfit };
};

// Map booking status to UI color
export const getStatusColor = (status) => {
  switch (status) {
  case 'accepted':
    return 'success';
  case 'pending':
    return 'warning';
  case 'declined':
    return 'error';
  default:
    return 'default';
  }
};

// Extract start and end dates from listing availability
export const getAvailabilityDates = (listing) => {
  let { start, end } = listing.availability[0];
  start = new Date(start).toLocaleDateString();
  end = new Date(end).toLocaleDateString();

  return { start, end };
};
