const User = require("../models/User");

// @desc    Update user preferences
// @route   PUT /api/user/preferences
const updatePreferences = async (req, res) => {
  try {
    const { prioritize, vehicleTypes, notifications } = req.body;

    const user = await User.findByIdAndUpdate(
      req.user._id,
      {
        preferences: {
          prioritize: prioritize || req.user.preferences.prioritize,
          vehicleTypes: vehicleTypes || req.user.preferences.vehicleTypes,
          notifications: notifications !== undefined ? notifications : req.user.preferences.notifications,
        },
      },
      { new: true, runValidators: true }
    );

    res.json({ success: true, message: "Preferences updated", preferences: user.preferences });
  } catch (error) {
    res.status(500).json({ success: false, message: error.message });
  }
};

// @desc    Save a location
// @route   POST /api/user/locations
const saveLocation = async (req, res) => {
  try {
    const { label, address, lat, lng } = req.body;

    const user = await User.findByIdAndUpdate(
      req.user._id,
      { $push: { savedLocations: { label, address, lat, lng } } },
      { new: true }
    );

    res.json({ success: true, message: "Location saved", savedLocations: user.savedLocations });
  } catch (error) {
    res.status(500).json({ success: false, message: error.message });
  }
};

// @desc    Delete a saved location
// @route   DELETE /api/user/locations/:id
const deleteLocation = async (req, res) => {
  try {
    const user = await User.findByIdAndUpdate(
      req.user._id,
      { $pull: { savedLocations: { _id: req.params.id } } },
      { new: true }
    );

    res.json({ success: true, message: "Location removed", savedLocations: user.savedLocations });
  } catch (error) {
    res.status(500).json({ success: false, message: error.message });
  }
};

// @desc    Update profile
// @route   PUT /api/user/profile
const updateProfile = async (req, res) => {
  try {
    const { name, phone } = req.body;

    const user = await User.findByIdAndUpdate(
      req.user._id,
      { name, phone },
      { new: true, runValidators: true }
    );

    res.json({
      success: true,
      message: "Profile updated",
      user: { id: user._id, name: user.name, email: user.email, phone: user.phone },
    });
  } catch (error) {
    res.status(500).json({ success: false, message: error.message });
  }
};

module.exports = { updatePreferences, saveLocation, deleteLocation, updateProfile };
