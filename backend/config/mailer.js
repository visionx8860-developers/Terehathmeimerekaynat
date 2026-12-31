
const { Resend } = require("resend");

if (!process.env.RESEND_API_KEY) {
  throw new Error("RESEND_API_KEY is missing");
}

const resend = new Resend(process.env.RESEND_API_KEY);

const from = process.env.RESEND_FROM_EMAIL;

if (!from) {
  throw new Error("RESEND_FROM_EMAIL is missing");
}

// Send OTP Email
async function sendOTPEmail(email, otp, subject = "Email Verification OTP") {
  const { data, error } = await resend.emails.send({
    from,
    to: [email],
    subject,
    html: `
      <div style="font-family:Arial;padding:25px">
        <h2>Tere Haath Mein Meri Kaynat</h2>
        <h1 style="color:#D6A52A">${otp}</h1>
        <p>OTP valid for 5 minutes.</p>
      </div>
    `,
    text: `Your OTP is ${otp}. Valid for 5 minutes.`
  });

  if (error) {
    console.error("RESEND OTP ERROR:", error);
    throw new Error(error.message);
  }

  console.log("OTP EMAIL SENT:", data?.id);
  return data;
}

// Send NOC PDF Email
async function sendNOCEmail(email, pdfBuffer, fileName) {
  const { data, error } = await resend.emails.send({
    from,
    to: [email],
    subject: "Your NOC Consent Document",
    text: "Your NOC consent document is attached.",
    attachments: [
      {
        filename: fileName,
        content: pdfBuffer.toString("base64")
      }
    ]
  });

  if (error) {
    console.error("RESEND NOC ERROR:", error);
    throw new Error(error.message);
  }

  console.log("NOC EMAIL SENT:", data?.id);
  return data;
}

module.exports = {
  sendOTPEmail,
  sendNOCEmail
};
