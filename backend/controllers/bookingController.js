const Booking = require('../models/Booking');
const Flight  = require('../models/Flight');

// GET /api/bookings  (current user's bookings)
const getMyBookings = async (req, res) => {
  try {
    const bookings = await Booking.find({ user: req.user._id })
      .populate('flight')
      .sort('-createdAt');
    res.json(bookings);
  } catch (err) {
    res.status(500).json({ message: err.message });
  }
};

// POST /api/bookings
const createBooking = async (req, res) => {
  try {
    const { flightId, passengerName } = req.body;

    if (!flightId || !passengerName)
      return res.status(400).json({ message: 'flightId and passengerName are required' });

    const flight = await Flight.findById(flightId);
    if (!flight) return res.status(404).json({ message: 'Flight not found' });

    if (flight.seatsBooked >= flight.seatsTotal)
      return res.status(400).json({ message: 'No seats available on this flight' });

    const booking = await Booking.create({
      user:          req.user._id,
      flight:        flight._id,
      passengerName,
      travelType:    flight.type,
      fare:          flight.price,
    });

    // Increment seats booked
    await Flight.findByIdAndUpdate(flightId, { $inc: { seatsBooked: 1 } });

    const populated = await booking.populate('flight');
    res.status(201).json(populated);
  } catch (err) {
    res.status(500).json({ message: err.message });
  }
};

// DELETE /api/bookings/:id  (cancel)
const cancelBooking = async (req, res) => {
  try {
    const booking = await Booking.findOne({ _id: req.params.id, user: req.user._id });
    if (!booking) return res.status(404).json({ message: 'Booking not found' });
    if (booking.status === 'cancelled')
      return res.status(400).json({ message: 'Booking already cancelled' });

    booking.status = 'cancelled';
    await booking.save();

    // Release the seat
    await Flight.findByIdAndUpdate(booking.flight, { $inc: { seatsBooked: -1 } });

    res.json({ message: 'Booking cancelled', booking });
  } catch (err) {
    res.status(500).json({ message: err.message });
  }
};

module.exports = { getMyBookings, createBooking, cancelBooking };
