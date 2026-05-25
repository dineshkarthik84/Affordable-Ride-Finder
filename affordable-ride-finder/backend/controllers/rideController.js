const axios = require("axios");
const SearchHistory = require("../models/Ride");

// ──────────────────────────────────────────────
// Simulated ride provider data (replace with real API calls)
// ──────────────────────────────────────────────

const calculateBaseFare = (distance, duration, provider, vehicleType) => {
  const rates = {
    Uber: {
      auto:     { base: 20, perKm: 12, perMin: 1.5, surge: Math.random() > 0.7 },
      uberGo:   { base: 50, perKm: 14, perMin: 2.0, surge: Math.random() > 0.8 },
      premier:  { base: 80, perKm: 18, perMin: 2.5, surge: Math.random() > 0.85 },
    },
    Rapido: {
      bike:     { base: 15, perKm: 8,  perMin: 1.0, surge: Math.random() > 0.6 },
      auto:     { base: 18, perKm: 10, perMin: 1.2, surge: Math.random() > 0.7 },
    },
    Ola: {
      auto:     { base: 20, perKm: 11, perMin: 1.3, surge: Math.random() > 0.75 },
      mini:     { base: 45, perKm: 13, perMin: 1.8, surge: Math.random() > 0.8 },
      prime:    { base: 75, perKm: 17, perMin: 2.2, surge: Math.random() > 0.85 },
    },
    InDrive: {
      cab:      { base: 40, perKm: 12, perMin: 1.6, surge: false },
    },
  };

  const providerRates = rates[provider];
  if (!providerRates || !providerRates[vehicleType]) return null;

  const { base, perKm, perMin, surge } = providerRates[vehicleType];
  const surgeMultiplier = surge ? (1.2 + Math.random() * 0.8).toFixed(2) : 1.0;
  const rawFare = base + perKm * distance + perMin * duration;
  const fare = Math.round(rawFare * surgeMultiplier);

  return { fare, surgeMultiplier: parseFloat(surgeMultiplier), isSurge: surge };
};

const generateRideOptions = (distance, duration) => {
  const providers = [
    { provider: "Uber",    vehicles: ["auto", "uberGo", "premier"], logo: "/logos/uber.png" },
    { provider: "Rapido",  vehicles: ["bike", "auto"],              logo: "/logos/rapido.png" },
    { provider: "Ola",     vehicles: ["auto", "mini", "prime"],     logo: "/logos/ola.png" },
    { provider: "InDrive", vehicles: ["cab"],                       logo: "/logos/indrive.png" },
  ];

  const options = [];

  for (const { provider, vehicles, logo } of providers) {
    for (const vehicleType of vehicles) {
      const result = calculateBaseFare(distance, duration, provider, vehicleType);
      if (!result) continue;

      const eta = Math.round(3 + Math.random() * 12);
      options.push({
        provider,
        vehicleType,
        fare: result.fare,
        currency: "INR",
        eta,
        distance: parseFloat(distance.toFixed(2)),
        duration: Math.round(duration),
        surgeMultiplier: result.surgeMultiplier,
        isSurge: result.isSurge,
        rating: parseFloat((3.8 + Math.random() * 1.2).toFixed(1)),
        logoUrl: logo,
        deepLink: `${provider.toLowerCase()}://ride?pickup=origin&drop=dest`,
        promotions: result.isSurge ? [] : ["10% off on first ride"],
      });
    }
  }

  return options.sort((a, b) => a.fare - b.fare);
};

// Haversine formula for distance
const haversineDistance = (lat1, lng1, lat2, lng2) => {
  const R = 6371;
  const dLat = ((lat2 - lat1) * Math.PI) / 180;
  const dLng = ((lng2 - lng1) * Math.PI) / 180;
  const a =
    Math.sin(dLat / 2) ** 2 +
    Math.cos((lat1 * Math.PI) / 180) *
      Math.cos((lat2 * Math.PI) / 180) *
      Math.sin(dLng / 2) ** 2;
  return R * 2 * Math.atan2(Math.sqrt(a), Math.sqrt(1 - a));
};

// @desc    Compare fares across providers
// @route   POST /api/rides/compare
const compareRides = async (req, res) => {
  try {
    const { pickup, dropoff } = req.body;

    if (!pickup || !dropoff) {
      return res.status(400).json({
        success: false,
        message: "Pickup and dropoff locations are required",
      });
    }

    const distance = haversineDistance(
      pickup.lat, pickup.lng,
      dropoff.lat, dropoff.lng
    );
    const avgSpeedKmH = 25;
    const duration = (distance / avgSpeedKmH) * 60;

    const rideOptions = generateRideOptions(distance, duration);
    const cheapest = rideOptions[0];
    const mostExpensive = rideOptions[rideOptions.length - 1];
    const savings = mostExpensive.fare - cheapest.fare;

    // Save search to history if user is logged in
    if (req.user) {
      await SearchHistory.create({
        user: req.user._id,
        pickup,
        dropoff,
        distance,
        duration,
        rideOptions,
        savedAmount: savings,
      });
    }

    res.json({
      success: true,
      data: {
        pickup,
        dropoff,
        distance: parseFloat(distance.toFixed(2)),
        duration: Math.round(duration),
        rideOptions,
        summary: {
          cheapest: { provider: cheapest.provider, fare: cheapest.fare, vehicleType: cheapest.vehicleType },
          totalOptions: rideOptions.length,
          potentialSavings: savings,
        },
      },
    });
  } catch (error) {
    res.status(500).json({ success: false, message: error.message });
  }
};

// @desc    Get price prediction for a route
// @route   POST /api/rides/predict
const predictPrice = async (req, res) => {
  try {
    const { pickup, dropoff, scheduledTime } = req.body;

    const distance = haversineDistance(
      pickup.lat, pickup.lng,
      dropoff.lat, dropoff.lng
    );

    const hour = new Date(scheduledTime || Date.now()).getHours();
    const isPeakHour = (hour >= 8 && hour <= 10) || (hour >= 17 && hour <= 20);
    const surgeChance = isPeakHour ? "High (60-80%)" : "Low (10-20%)";
    const recommendation = isPeakHour
      ? "Consider booking 30-45 mins earlier to avoid surge pricing"
      : "Current time is ideal for booking. Fares are stable.";

    const predictions = ["Uber", "Rapido", "Ola"].map((provider) => {
      const baseFare = Math.round(distance * 12 + 30);
      const minFare = Math.round(baseFare * 0.9);
      const maxFare = isPeakHour ? Math.round(baseFare * 1.5) : Math.round(baseFare * 1.1);

      return { provider, estimatedMin: minFare, estimatedMax: maxFare, confidence: isPeakHour ? "Medium" : "High" };
    });

    res.json({
      success: true,
      data: {
        distance: parseFloat(distance.toFixed(2)),
        scheduledTime,
        isPeakHour,
        surgeChance,
        recommendation,
        predictions,
      },
    });
  } catch (error) {
    res.status(500).json({ success: false, message: error.message });
  }
};

module.exports = { compareRides, predictPrice };
