const mongoose = require("mongoose");

const rideOptionSchema = new mongoose.Schema({
  provider: {
    type: String,
    required: true,
    enum: ["Uber", "Rapido", "Ola", "InDrive"],
  },
  vehicleType: { type: String, required: true },
  fare: { type: Number, required: true },
  currency: { type: String, default: "INR" },
  eta: { type: Number, required: true }, // in minutes
  distance: { type: Number, required: true }, // in km
  duration: { type: Number, required: true }, // in minutes
  surgeMultiplier: { type: Number, default: 1.0 },
  isSurge: { type: Boolean, default: false },
  rating: { type: Number, min: 0, max: 5 },
  logoUrl: { type: String },
  deepLink: { type: String },
  promotions: [{ type: String }],
});

const searchHistorySchema = new mongoose.Schema(
  {
    user: {
      type: mongoose.Schema.Types.ObjectId,
      ref: "User",
      required: true,
    },
    pickup: {
      address: { type: String, required: true },
      lat: { type: Number, required: true },
      lng: { type: Number, required: true },
    },
    dropoff: {
      address: { type: String, required: true },
      lat: { type: Number, required: true },
      lng: { type: Number, required: true },
    },
    distance: { type: Number },
    duration: { type: Number },
    rideOptions: [rideOptionSchema],
    selectedProvider: { type: String },
    selectedFare: { type: Number },
    savedAmount: { type: Number, default: 0 },
    searchedAt: { type: Date, default: Date.now },
  },
  { timestamps: true }
);

// Index for faster queries
searchHistorySchema.index({ user: 1, searchedAt: -1 });

module.exports = mongoose.model("SearchHistory", searchHistorySchema);
