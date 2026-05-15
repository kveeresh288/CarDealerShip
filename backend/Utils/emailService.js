const nodemailer = require("nodemailer");

const createTransporter = () => {
  return nodemailer.createTransport({
    service: "gmail",
    auth: {
      user: process.env.GMAIL_USER,
      pass: process.env.GMAIL_APP_PASSWORD,
    },
  });
};

const sendOtpEmail = async (to, otp, userName) => {
  if (!process.env.GMAIL_USER || !process.env.GMAIL_APP_PASSWORD) return;
  const transporter = createTransporter();
  await transporter.sendMail({
    from: `"CarDealership Security" <${process.env.GMAIL_USER}>`,
    to,
    subject: "Your Login Verification Code",
    html: `
      <div style="font-family:Arial,sans-serif;max-width:480px;margin:auto;border:1px solid #e2e8f0;border-radius:8px;overflow:hidden">
        <div style="background:#1572D3;padding:24px;text-align:center">
          <h1 style="color:#fff;margin:0;font-size:22px">CarDealership</h1>
        </div>
        <div style="padding:32px">
          <h2 style="color:#1a202c;margin-top:0">Verification Code</h2>
          <p style="color:#4a5568">Hi <strong>${userName}</strong>, use the code below to complete your sign-in:</p>
          <div style="background:#f7fafc;border:2px dashed #1572D3;border-radius:8px;text-align:center;padding:20px;margin:24px 0">
            <span style="font-size:36px;font-weight:700;letter-spacing:8px;color:#1572D3">${otp}</span>
          </div>
          <p style="color:#718096;font-size:13px">This code expires in <strong>5 minutes</strong>. Do not share it with anyone.</p>
        </div>
      </div>`,
  });
};

const sendWelcomeEmail = async (to, userName, userType) => {
  if (!process.env.GMAIL_USER || !process.env.GMAIL_APP_PASSWORD) return;
  const transporter = createTransporter();
  await transporter.sendMail({
    from: `"CarDealership" <${process.env.GMAIL_USER}>`,
    to,
    subject: `Welcome to CarDealership, ${userName}!`,
    html: `
      <div style="font-family:Arial,sans-serif;max-width:480px;margin:auto;border:1px solid #e2e8f0;border-radius:8px;overflow:hidden">
        <div style="background:#1572D3;padding:24px;text-align:center">
          <h1 style="color:#fff;margin:0;font-size:22px">CarDealership</h1>
        </div>
        <div style="padding:32px">
          <h2 style="color:#1a202c;margin-top:0">Welcome, ${userName}!</h2>
          <p style="color:#4a5568">Your <strong>${userType}</strong> account has been created successfully.</p>
          <p style="color:#4a5568">You can now sign in and start using the platform.</p>
          <p style="color:#718096;font-size:13px;margin-top:24px">If you did not create this account, please contact support immediately.</p>
        </div>
      </div>`,
  });
};

const sendPasswordChangedEmail = async (to, userName) => {
  if (!process.env.GMAIL_USER || !process.env.GMAIL_APP_PASSWORD) return;
  const transporter = createTransporter();
  await transporter.sendMail({
    from: `"CarDealership Security" <${process.env.GMAIL_USER}>`,
    to,
    subject: "Your Password Has Been Changed",
    html: `
      <div style="font-family:Arial,sans-serif;max-width:480px;margin:auto;border:1px solid #e2e8f0;border-radius:8px;overflow:hidden">
        <div style="background:#1572D3;padding:24px;text-align:center">
          <h1 style="color:#fff;margin:0;font-size:22px">CarDealership</h1>
        </div>
        <div style="padding:32px">
          <h2 style="color:#1a202c;margin-top:0">Password Changed</h2>
          <p style="color:#4a5568">Hi <strong>${userName}</strong>, your account password was changed successfully.</p>
          <p style="color:#e53e3e;font-weight:600">If you did not make this change, contact support immediately.</p>
          <p style="color:#718096;font-size:13px;margin-top:24px">This is an automated security notification from CarDealership.</p>
        </div>
      </div>`,
  });
};

module.exports = { sendOtpEmail, sendWelcomeEmail, sendPasswordChangedEmail };
