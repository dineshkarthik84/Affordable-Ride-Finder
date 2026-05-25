const express = require("express");
const router = express.Router();

// Simulated geocoding endpoint (replace with Google Maps API)
router.get("/geocode", async (req, res) => {
  const { query } = req.query;
  if (!query) return res.status(400).json({ success: false, message: "Query required" });

  // Simulated results for Hyderabad area
  const mockResults = [
    { address: `${query} - HITEC City, Hyderabad`, lat: 17.4435 + Math.random() * 0.05, lng: 78.3772 + Math.random() * 0.05 },
    { address: `${query} - Banjara Hills, Hyderabad`, lat: 17.4126 + Math.random() * 0.05, lng: 78.4489 + Math.random() * 0.05 },
    { address: `${query} - Gachibowli, Hyderabad`, lat: 17.4401 + Math.random() * 0.05, lng: 78.3489 + Math.random() * 0.05 },
  ];

  res.json({ success: true, results: mockResults });
});

// Popular locations
router.get("/popular", (req, res) => {
  const popularLocations = [
    { name: "Rajiv Gandhi International Airport", lat: 17.2403, lng: 78.4294 },
    { name: "HITEC City", lat: 17.4435, lng: 78.3772 },
    { name: "Charminar", lat: 17.3616, lng: 78.4747 },
    { name: "Secunderabad Railway Station", lat: 17.4399, lng: 78.4983 },
    { name: "Banjara Hills", lat: 17.4126, lng: 78.4489 },
    { name: "Gachibowli", lat: 17.4401, lng: 78.3489 },
    { name: "Jubilee Hills", lat: 17.4323, lng: 78.4117 },
    { name: "Ameerpet", lat: 17.4374, lng: 78.4487 },
  ];
  res.json({ success: true, data: popularLocations });
});

module.exports = router;
