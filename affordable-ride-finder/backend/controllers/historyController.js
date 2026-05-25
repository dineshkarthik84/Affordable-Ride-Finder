const SearchHistory = require("../models/Ride");

// @desc    Get user search history
// @route   GET /api/history
const getHistory = async (req, res) => {
  try {
    const page = parseInt(req.query.page) || 1;
    const limit = parseInt(req.query.limit) || 10;
    const skip = (page - 1) * limit;

    const history = await SearchHistory.find({ user: req.user._id })
      .sort({ searchedAt: -1 })
      .skip(skip)
      .limit(limit)
      .select("-rideOptions");

    const total = await SearchHistory.countDocuments({ user: req.user._id });

    res.json({
      success: true,
      data: history,
      pagination: { page, limit, total, pages: Math.ceil(total / limit) },
    });
  } catch (error) {
    res.status(500).json({ success: false, message: error.message });
  }
};

// @desc    Get stats/savings for user
// @route   GET /api/history/stats
const getStats = async (req, res) => {
  try {
    const stats = await SearchHistory.aggregate([
      { $match: { user: req.user._id } },
      {
        $group: {
          _id: null,
          totalSearches: { $sum: 1 },
          totalSavings: { $sum: "$savedAmount" },
          avgSavings: { $avg: "$savedAmount" },
          totalDistance: { $sum: "$distance" },
        },
      },
    ]);

    const providerUsage = await SearchHistory.aggregate([
      { $match: { user: req.user._id, selectedProvider: { $ne: null } } },
      { $group: { _id: "$selectedProvider", count: { $sum: 1 } } },
      { $sort: { count: -1 } },
    ]);

    res.json({
      success: true,
      data: {
        summary: stats[0] || { totalSearches: 0, totalSavings: 0, avgSavings: 0, totalDistance: 0 },
        providerUsage,
      },
    });
  } catch (error) {
    res.status(500).json({ success: false, message: error.message });
  }
};

// @desc    Delete history entry
// @route   DELETE /api/history/:id
const deleteHistoryEntry = async (req, res) => {
  try {
    await SearchHistory.findOneAndDelete({ _id: req.params.id, user: req.user._id });
    res.json({ success: true, message: "History entry deleted" });
  } catch (error) {
    res.status(500).json({ success: false, message: error.message });
  }
};

module.exports = { getHistory, getStats, deleteHistoryEntry };
