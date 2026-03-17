const mongoose = require('mongoose');

const flightSchema = new mongoose.Schema(
  {
    flightNumber: { type: Number, required: true, unique: true },
    name:         { type: String, required: true },
    origin:       { type: String, required: true, default: 'Hyderabad' },
    destination:  { type: String, required: true },
    type:         { type: String, enum: ['domestic', 'international'], required: true },
    price:        { type: Number, required: true },
    date:         { type: String, required: true },
    time:         { type: String, required: true },
    seatsTotal:   { type: Number, default: 180 },
    seatsBooked:  { type: Number, default: 0 },
  },
  { timestamps: true }
);

flightSchema.virtual('seatsAvailable').get(function () {
  return this.seatsTotal - this.seatsBooked;
});

module.exports = mongoose.model('Flight', flightSchema);
