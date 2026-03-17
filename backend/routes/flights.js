const express = require('express');
const router  = express.Router();
const { getFlights, getFlightById } = require('../controllers/flightController');
const { protect } = require('../middleware/auth');

router.get('/',    protect, getFlights);
router.get('/:id', protect, getFlightById);

module.exports = router;
