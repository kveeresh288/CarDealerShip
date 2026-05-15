const crypto = require("crypto");
const OtpSession = require("../Models/otpSessionSchema");
const Buyer = require("../Models/buyerSchema");
const Dealer = require("../Models/dealerSchema");
const { catchAsyncErrors } = require("../Middleware/catchAsyncErrors");
const ErrorHandler = require("../Utils/ErrorHandler");
const {
  generateAccessToken,
  generateRefreshToken,
  generateUserTypeToken,
} = require("../Utils/tokenUtilityFunctions");
const { removePassword } = require("../Utils/removePassword");

exports.verifyOtp = catchAsyncErrors(async (req, res, next) => {
  const { sessionToken, otp } = req.body;

  if (!sessionToken || !otp) {
    return next(new ErrorHandler("Session token and OTP are required", 400));
  }

  const session = await OtpSession.findOne({ sessionToken });
  if (!session) {
    return next(new ErrorHandler("Invalid or expired session. Please sign in again.", 401));
  }

  if (new Date() > session.expiresAt) {
    await session.deleteOne();
    return next(new ErrorHandler("OTP has expired. Please sign in again.", 401));
  }

  if (session.otp !== otp.trim()) {
    return next(new ErrorHandler("Incorrect OTP. Please try again.", 401));
  }

  await session.deleteOne();

  const { userId, userType } = session;

  let user;
  if (userType === "Buyer") {
    user = await Buyer.findById(userId).populate({
      path: "chat",
      options: { sort: { updatedAt: -1 } },
      populate: [
        { path: "messages", options: { sort: { createdAt: 1 } } },
        { path: "car_id", select: "image.main.url" },
        { path: "bargain", options: { sort: { createdAt: 1 } } },
      ],
    });
  } else {
    user = await Dealer.findById(userId).populate({
      path: "chat",
      options: { sort: { updatedAt: -1 } },
      populate: [
        { path: "messages", options: { sort: { createdAt: 1 } } },
        { path: "car_id", select: "image.main.url" },
        { path: "bargain", options: { sort: { createdAt: 1 } } },
      ],
    });
  }

  if (!user) {
    return next(new ErrorHandler("User not found", 404));
  }

  const accessToken = generateAccessToken(userId);
  const refreshToken = generateRefreshToken(userId);
  const userTypeToken = generateUserTypeToken(userType);
  const userWithoutPassword = removePassword(user.toObject());

  const responseKey = userType === "Buyer" ? "buyer" : "dealer";

  return res.status(200).json({
    message: `${userType} signed in successfully`,
    [responseKey]: userWithoutPassword,
    accessToken,
    refreshToken,
    userType: userTypeToken,
  });
});

// Helper used by buyer/dealer controllers
exports.createOtpSession = async (userId, userType) => {
  const otp = String(Math.floor(100000 + Math.random() * 900000));
  const sessionToken = crypto.randomBytes(32).toString("hex");
  const expiresAt = new Date(Date.now() + 5 * 60 * 1000);

  await OtpSession.create({ sessionToken, userId, userType, otp, expiresAt });
  return { otp, sessionToken };
};
