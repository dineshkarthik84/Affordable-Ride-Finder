const express = require("express");
const { compareRides, predictPrice } = require("../controllers/rideController");
const { protect } = require("../middleware/authMiddleware");

const router = express.Router();

// Compare is accessible without auth but saves history if logged in
router.post("/compare", (req, res, next) => {
  const authHeader = req.headers.authorization;
  if (authHeader && authHeader.startsWith("Bearer")) {
    return protect(req, res, () => compareRides(req, res));
  }
  compareRides(req, res);
});

router.post("/predict", predictPrice);

module.exports = router;
