import { Routes, Route, Navigate } from 'react-router-dom';
import { useContext } from 'react';
import { AuthContext } from './context/AuthContext';
import { ThemeProvider, createTheme, CssBaseline } from '@mui/material';
import Login from './components/Login';
import Register from './components/Register';
import Navigation from './components/Navigation';
import HostedListings from './components/MyListings';
import CreateListing from './components/CreateListing';
import EditListing from './components/EditListing';
import Dashboard from './components/Dashboard';
import ViewListing from './components/ViewListing';
import ListingBookings from './components/ListingBookings';
import { NotificationProvider } from './context/NotificationContext';
import PrivateRoute from './components/PrivateRoute';

const theme = createTheme({
  palette: { mode: 'light' },
  primary: {
    main: '#646cff',
  },
  components: {
    MuiButton: {
      styleOverrides: {
        root: {
          backgroundColor: '#646cff',
          color: '#fff',
          '&:hover': {
            backgroundColor: '#0059c1',
          },
        },
      },
    },
  },
});

function App() {
  const { token } = useContext(AuthContext);
  return (
    <>
      <ThemeProvider theme={theme}>
        <CssBaseline />
        <NotificationProvider>
          {token && <Navigation />}
          <Routes>
            {/* Dashboard, or login screen if no token */}
            <Route path="/" element={<Navigate to="/login" replace />} />
            {/* Public routes */}
            <Route path="/login" element={<Login />} />
            <Route path="/register" element={token ? <Navigate to="/my-listings" replace /> : <Register />} />
            <Route path="/listings" element={<Dashboard />} />
            <Route path="/view/:id" element={<ViewListing />}></Route>
            {/* Private routes */}
            <Route
              path="/my-listings"
              element={
                <PrivateRoute>
                  <HostedListings />
                </PrivateRoute>
              }
            />
            <Route
              path="/create-listing"
              element={
                <PrivateRoute>
                  <CreateListing />
                </PrivateRoute>
              }
            />
            <Route
              path="/edit-listing/:id"
              element={
                <PrivateRoute>
                  <EditListing />
                </PrivateRoute>
              }
            />
            <Route
              path="/listing-bookings/:id"
              element={
                <PrivateRoute>
                  <ListingBookings />
                </PrivateRoute>
              }
            />
          </Routes>
        </NotificationProvider>
      </ThemeProvider>
    </>
  );
}

export default App;
