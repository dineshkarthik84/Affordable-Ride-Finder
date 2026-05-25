import axios from "axios";

const API = axios.create({
  baseURL: process.env.REACT_APP_API_URL || "http://localhost:5000/api",
  headers: { "Content-Type": "application/json" },
});

// Attach token to every request
API.interceptors.request.use((config) => {
  const token = localStorage.getItem("rideToken");
  if (token) config.headers.Authorization = `Bearer ${token}`;
  return config;
});

// Auth
export const registerUser = (data) => API.post("/auth/register", data);
export const loginUser = (data) => API.post("/auth/login", data);
export const getMe = () => API.get("/auth/me");

// Rides
export const compareRides = (data) => API.post("/rides/compare", data);
export const predictPrice = (data) => API.post("/rides/predict", data);

// Search
export const geocodeAddress = (query) => API.get(`/search/geocode?query=${encodeURIComponent(query)}`);
export const getPopularLocations = () => API.get("/search/popular");

// User
export const updateProfile = (data) => API.put("/user/profile", data);
export const updatePreferences = (data) => API.put("/user/preferences", data);
export const saveLocation = (data) => API.post("/user/locations", data);
export const deleteLocation = (id) => API.delete(`/user/locations/${id}`);

// History
export const getHistory = (page = 1) => API.get(`/history?page=${page}`);
export const getStats = () => API.get("/history/stats");
export const deleteHistory = (id) => API.delete(`/history/${id}`);

export default API;
