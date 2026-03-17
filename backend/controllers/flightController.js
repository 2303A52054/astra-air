const Flight = require('../models/Flight');

// Seed data — runs once if collection is empty
const SEED_FLIGHTS = [
  { flightNumber:1001, name:'Flight 01', destination:'Chennai',   type:'domestic',      price:1500,  date:'01 Aug', time:'10:00' },
  { flightNumber:1002, name:'Flight 02', destination:'Goa',       type:'domestic',      price:2500,  date:'02 Aug', time:'15:00' },
  { flightNumber:1003, name:'Flight 03', destination:'Delhi',     type:'domestic',      price:7000,  date:'03 Aug', time:'14:00' },
  { flightNumber:1004, name:'Flight 04', destination:'Mumbai',    type:'domestic',      price:5500,  date:'04 Aug', time:'19:00' },
  { flightNumber:1005, name:'Flight 05', destination:'Kerala',    type:'domestic',      price:3500,  date:'05 Aug', time:'11:00' },
  { flightNumber:1006, name:'Flight 06', destination:'USA',       type:'international', price:90000, date:'06 Aug', time:'09:00' },
  { flightNumber:1007, name:'Flight 07', destination:'Bangkok',   type:'international', price:50000, date:'04 Aug', time:'15:30' },
  { flightNumber:1008, name:'Flight 08', destination:'Singapore', type:'international', price:60000, date:'08 Aug', time:'16:40' },
  { flightNumber:1009, name:'Flight 09', destination:'Germany',   type:'international', price:80000, date:'04 Aug', time:'19:55' },
  { flightNumber:1010, name:'Flight 10', destination:'Sri Lanka', type:'international', price:15000, date:'02 Aug', time:'15:15' },
];

// GET /api/flights
const getFlights = async (req, res) => {
  try {
    let flights = await Flight.find().sort('flightNumber');

    // Auto-seed on first run
    if (flights.length === 0) {
      flights = await Flight.insertMany(SEED_FLIGHTS);
    }

    res.json(flights);
  } catch (err) {
    res.status(500).json({ message: err.message });
  }
};

// GET /api/flights/:id
const getFlightById = async (req, res) => {
  try {
    const flight = await Flight.findById(req.params.id);
    if (!flight) return res.status(404).json({ message: 'Flight not found' });
    res.json(flight);
  } catch (err) {
    res.status(500).json({ message: err.message });
  }
};

module.exports = { getFlights, getFlightById };
