const mongoose = require('mongoose');

const bookingSchema = new mongoose.Schema(
  {
    user:          { type: mongoose.Schema.Types.ObjectId, ref: 'User', required: true },
    flight:        { type: mongoose.Schema.Types.ObjectId, ref: 'Flight', required: true },
    passengerName: { type: String, required: true, trim: true },
    travelType:    { type: String, enum: ['domestic', 'international'], required: true },
    fare:          { type: Number, required: true },
    status:        { type: String, enum: ['confirmed', 'cancelled'], default: 'confirmed' },
    bookingRef:    { type: String, unique: true },
  },
  { timestamps: true }
);

// Auto-generate booking reference
bookingSchema.pre('save', function (next) {
  if (!this.bookingRef) {
    this.bookingRef = 'AST-' + Date.now().toString(36).toUpperCase();
  }
  next();
});

module.exports = mongoose.model('Booking', bookingSchema);
