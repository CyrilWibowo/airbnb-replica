# AirBrB - Accommodation Booking Platform

A full-stack accommodation booking platform built with ReactJS and Express, similar to Airbnb. This single-page application allows users to list properties, search for accommodations, make bookings, and manage their hosting business.

## 🚀 Features

### Authentication & User Management
- User registration and login with JWT authentication
- Secure password confirmation during registration
- Protected routes for authenticated users
- Persistent login sessions

### Host Features
- **Listing Management**
  - Create, edit, and delete property listings
  - Upload multiple property images
  - Set property details (title, address, price, amenities, bedrooms, bathrooms)
  - Publish/unpublish listings with availability date ranges
  - YouTube video thumbnails support
  - JSON file upload for bulk listing creation
- **Booking Management**
  - View all booking requests for hosted listings
  - Accept or deny booking requests
  - View booking history and status
  - Track listing performance metrics:
    - Days online
    - Days booked this year
    - Profit generated this year
- **Analytics Dashboard**
  - 30-day profit graph across all listings
  - Visual representation of daily earnings

### Guest Features
- **Browse & Search**
  - View all published listings
  - Advanced search with multiple filters:
    - Text search (title/location)
    - Number of bedrooms (min/max)
    - Date range availability
    - Price range (min/max)
    - Review ratings
  - Sort results by various criteria
  - Prioritized display of user's own bookings
- **Booking System**
  - Make bookings for available date ranges
  - View booking status (pending/accepted/denied)
  - Multiple bookings per listing supported
- **Reviews**
  - Leave reviews with ratings and comments
  - View detailed rating breakdowns
  - Filter reviews by star rating

### Live Features
- Real-time notifications via polling:
  - Hosts notified of new booking requests
  - Guests notified of booking status changes
- Notification panel with unread indicators
- Accessible from all screens

## 🛠️ Tech Stack

### Frontend
- **ReactJS** - Single Page Application framework
- **React Router** - Client-side routing
- **Axios** - HTTP client for API requests
- **HTML5** - Markup structure
- **CSS3** - Styling and layouts
- **JavaScript (ES6+)** - Programming language
- **Vite** - Build tool and dev server

### Backend
- **Node.js** - Runtime environment
- **Express.js** - Web application framework
- **JWT** - Authentication tokens
- **JavaScript** - Server-side programming
- **File System** - Data persistence (adjust if using a database)

### Development Tools
- **npm** - Package manager
- **ESLint** - Code linting (if used)
- **Git** - Version control

## 📦 Installation

### Prerequisites
- Node.js (v14 or higher)
- npm or yarn package manager

### Setup Instructions

1. **Clone the repository**
```bash
git clone <repository-url>
cd airbrb
```

2. **Install Backend Dependencies**
```bash
cd backend
npm install
```

3. **Install Frontend Dependencies**
```bash
cd ../frontend
npm install
```

## 🚀 Running the Application

### Start the Backend Server
```bash
cd backend
npm start
```
The backend server will run on `http://localhost:5005` (adjust port if different)

### Start the Frontend Development Server
```bash
cd frontend
npm run dev
```
The frontend will run on `http://localhost:5173` (or the port specified by Vite/your build tool)

### Access the Application
Open your browser and navigate to `http://localhost:5173`

## 📁 Project Structure

```
airbrb/
├── frontend/
│   ├── src/
│   │   ├── __test__/       # Component testing
│   │   ├── components/     # Reusable React components
│   │   ├── utils.js        # Helper functions
│   │   ├── App.jsx         # Main application component
│   │   └── main.jsx        # Application entry point
│   ├── public/             # Static assets
│   ├── package.json
├── backend/
│   ├── src/
│   │   ├── service.js      # API route handlers
│   │   ├── error.js        # Error logic
│   │   └── server.js       # Server entry point
│   ├── database.json/      # Data storage (if applicable)
│   └── package.json
└── README.md
```