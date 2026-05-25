const express = require("express");
const { updatePreferences, saveLocation, deleteLocation, updateProfile } = require("../controllers/userController");
const { protect } = require("../middleware/authMiddleware");

const router = express.Router();

router.use(protect); // all user routes require auth

router.put("/profile", updateProfile);
router.put("/preferences", updatePreferences);
router.post("/locations", saveLocation);
router.delete("/locations/:id", deleteLocation);

module.exports = router;
