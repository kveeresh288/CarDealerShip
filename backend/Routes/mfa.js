const express = require("express");
const { verifyOtp } = require("../Controller/mfaController");

const router = express.Router();

router.post("/verify-otp", verifyOtp);

module.exports = router;
