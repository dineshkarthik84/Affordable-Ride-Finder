# 🚖 Affordable Ride Finder

A full-stack fare comparison system that compares ride prices across **Uber, Rapido, Ola & InDrive** instantly.

---

## 📁 Project Structure

```
affordable-ride-finder/
├── backend/                    # Node.js + Express + MongoDB
│   ├── server.js               # Entry point
│   ├── .env                    # Environment variables
│   ├── models/
│   │   ├── User.js             # User schema (auth, preferences, saved locations)
│   │   └── Ride.js             # SearchHistory schema
│   ├── controllers/
│   │   ├── authController.js   # Register, Login, GetMe
│   │   ├── rideController.js   # compareRides, predictPrice (core logic)
│   │   ├── userController.js   # Profile, Preferences, Saved Locations
│   │   └── historyController.js# Search history & stats
│   ├── routes/
│   │   ├── authRoutes.js
│   │   ├── rideRoutes.js
│   │   ├── searchRoutes.js     # Geocoding & popular locations
│   │   ├── userRoutes.js
│   │   └── historyRoutes.js
│   └── middleware/
│       └── authMiddleware.js   # JWT protect middleware
│
└── frontend/                   # React.js
    ├── public/index.html
    └── src/
        ├── App.js              # Router + Auth wrapper
        ├── App.css             # Global design system
        ├── index.js            # React entry
        ├── context/
        │   └── AuthContext.js  # Global auth state
        ├── utils/
        │   └── api.js          # Axios API client + all endpoints
        ├── components/
        │   ├── Navbar.js       # Top navigation
        │   ├── RideCard.js     # Individual ride option card
        │   └── LocationInput.js# Autocomplete address input
        └── pages/
            ├── Home.js         # Landing page
            ├── Compare.js      # Main comparison page ⭐
            ├── Dashboard.js    # User stats & savings
            ├── History.js      # Search history
            ├── Profile.js      # Profile & preferences
            ├── Login.js
            └── Register.js
```

---

## ⚡ Quick Start

### Prerequisites
- Node.js v18+
- MongoDB (local or Atlas)
- npm or yarn

---

### 1. Backend Setup

```bash
cd backend
npm install
```

Edit `.env` with your values:
```env
PORT=5000
MONGODB_URI=mongodb://localhost:27017/affordable_ride_finder
JWT_SECRET=your_secret_here
```

Start the server:
```bash
npm run dev        # Development (nodemon)
npm start          # Production
```

Backend runs on: **http://localhost:5000**

---

### 2. Frontend Setup

```bash
cd frontend
npm install
npm start
```

Frontend runs on: **http://localhost:3000**

---

## 🔌 API Endpoints

### Auth
| Method | Endpoint | Description |
|--------|----------|-------------|
| POST | `/api/auth/register` | Register new user |
| POST | `/api/auth/login` | Login |
| GET | `/api/auth/me` | Get current user |

### Rides
| Method | Endpoint | Description |
|--------|----------|-------------|
| POST | `/api/rides/compare` | Compare fares (core feature) |
| POST | `/api/rides/predict` | Price prediction by time |

### Search
| Method | Endpoint | Description |
|--------|----------|-------------|
| GET | `/api/search/geocode?query=` | Address autocomplete |
| GET | `/api/search/popular` | Popular locations |

### User (Auth required)
| Method | Endpoint | Description |
|--------|----------|-------------|
| PUT | `/api/user/profile` | Update name/phone |
| PUT | `/api/user/preferences` | Update ride preferences |
| POST | `/api/user/locations` | Save a location |
| DELETE | `/api/user/locations/:id` | Remove saved location |

### History (Auth required)
| Method | Endpoint | Description |
|--------|----------|-------------|
| GET | `/api/history` | Paginated search history |
| GET | `/api/history/stats` | Total savings & provider usage |
| DELETE | `/api/history/:id` | Delete a history entry |

---

## 🚀 Features

- **Real-Time Comparison** — Compare Uber, Rapido, Ola, InDrive simultaneously
- **AI Price Prediction** — Peak hour surge forecasting
- **Filter & Sort** — By provider, cheapest, fastest ETA, or best rating
- **Savings Dashboard** — Track total money saved across all trips
- **Search History** — Paginated history with savings info
- **Saved Locations** — Quick access to frequent destinations
- **Ride Preferences** — Customize priority (cost/speed/comfort/rating)
- **JWT Auth** — Secure register/login with token-based auth

---

## 🔧 Integrating Real Ride APIs

The `rideController.js` uses simulated fare data. To connect real APIs:

1. Get API keys from [Uber Developer Portal](https://developer.uber.com), Rapido Business, Ola for Business
2. Add keys to `.env`
3. Replace the `generateRideOptions()` function in `rideController.js` with real API calls using `axios`

---

## 🛠 Tech Stack

| Layer | Technology |
|-------|-----------|
| Frontend | React 18, React Router v6, Axios |
| Backend | Node.js, Express.js |
| Database | MongoDB, Mongoose |
| Auth | JWT (jsonwebtoken), bcryptjs |
| Styling | Custom CSS with CSS Variables |
| Notifications | react-hot-toast |
