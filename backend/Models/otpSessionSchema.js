const mongoose = require("mongoose");

const otpSessionSchema = new mongoose.Schema({
  sessionToken: { type: String, required: true, unique: true, index: true },
  userId:       { type: mongoose.Schema.Types.ObjectId, required: true },
  userType:     { type: String, enum: ["Buyer", "Dealer"], required: true },
  otp:          { type: String, required: true },
  expiresAt:    { type: Date, required: true, index: { expires: 0 } },
});

module.exports = mongoose.model("OtpSession", otpSessionSchema);
