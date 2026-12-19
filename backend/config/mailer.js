
const nodemailer = require("nodemailer");

const transporter = nodemailer.createTransport({
  service: "gmail",
  auth: {
    user: process.env.EMAIL_USER,
    pass: process.env.EMAIL_APP_PASSWORD,
  },
});

async function sendOTPEmail(email, otp) {
  return transporter.sendMail({
    from: `"Tere Haath Mein Meri Kaynat" <${process.env.EMAIL_USER}>`,
    to: email,
    subject: "Email Verification OTP",
    text: `Your verification OTP is ${otp}. It is valid for 5 minutes. Please do not share it with anyone.`,
    html: `
      <div style="font-family:Arial,sans-serif;max-width:500px;margin:auto;padding:25px">
        <h2 style="color:#111B52">Tere Haath Mein Meri Kaynat</h2>
        <p>Your email verification OTP is:</p>
        <h1 style="letter-spacing:8px;color:#D6A52A">${otp}</h1>
        <p>This OTP is valid for 5 minutes.</p>
        <p>Please do not share this OTP with anyone.</p>
      </div>
    `,
  });
}

module.exports = { transporter, sendOTPEmail };
