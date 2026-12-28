const jwt = require("jsonwebtoken");
const express = require("express");
const bcrypt = require("bcryptjs");
const crypto = require("crypto");
const nodemailer = require("nodemailer");
const db = require("../db");

const router = express.Router();

const transporter = nodemailer.createTransport({
  host: "smtp.gmail.com",
  port: 465,
  secure: true,

  auth: {
    user: process.env.EMAIL_USER,
    pass: process.env.EMAIL_APP_PASSWORD,
  },

  connectionTimeout: 20000,
  greetingTimeout: 20000,
  socketTimeout: 30000,
});


// RESEND REGISTERED USER EMAIL OTP
router.post("/resend-verification-otp", async (req, res) => {
  try {
    const clientId = Number(req.body.client_id);
    const email = String(req.body.email || "").trim().toLowerCase();

    if (!Number.isInteger(clientId) || clientId <= 0 || !email) {
      return res.status(400).json({
        success: false,
        message: "Valid client ID and email are required.",
      });
    }

    const [clients] = await db.promise().query(
      `SELECT id, email, registration_status
       FROM clients
       WHERE id = ? AND email = ?
       LIMIT 1`,
      [clientId, email]
    );

    if (clients.length === 0) {
      return res.status(404).json({
        success: false,
        message: "Account not found.",
      });
    }

    if (clients[0].registration_status === "verified") {
      return res.status(409).json({
        success: false,
        message: "Email is already verified. Please login.",
      });
    }

    // Prevent repeated OTP requests within 60 seconds.
    const [latest] = await db.promise().query(
      `SELECT created_at
       FROM email_otp_verifications
       WHERE client_id = ?
       ORDER BY id DESC
       LIMIT 1`,
      [clientId]
    );

    if (latest.length > 0) {
      const lastSent = new Date(latest[0].created_at).getTime();

      if (Date.now() - lastSent < 60 * 1000) {
        return res.status(429).json({
          success: false,
          message: "Please wait 60 seconds before requesting another OTP.",
        });
      }
    }

    const otp = crypto.randomInt(100000, 1000000).toString();

    const otpHash = crypto
      .createHash("sha256")
      .update(otp)
      .digest("hex");

    const expiresAt = new Date(Date.now() + 5 * 60 * 1000);

    await db.promise().query(
      `INSERT INTO email_otp_verifications
       (client_id, otp_hash, expires_at)
       VALUES (?, ?, ?)`,
      [clientId, otpHash, expiresAt]
    );

    await transporter.sendMail({
      from: `"Tere Haath Mein Meri Kaynat" <${process.env.EMAIL_USER}>`,
      to: email,
      subject: "Your New Email Verification OTP",
      text: `Your new verification OTP is ${otp}. It is valid for 5 minutes. Do not share it with anyone.`,
    });

    return res.json({
      success: true,
      message: "A new verification OTP has been sent to your email.",
    });

  } catch (error) {
    console.error("RESEND OTP ERROR:", error);
    return res.status(500).json({
      success: false,
      message: "Unable to resend OTP. Please try again.",
    });
  }
});



// ==========================================
// VISITOR EMAIL OTP - NO CLIENT ACCOUNT
// ==========================================

// SEND VISITOR OTP
router.post("/visitor/send-otp", async (req, res) => {
  try {
    const email = String(req.body.email || "").trim().toLowerCase();

    if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email)) {
      return res.status(400).json({
        success: false,
        message: "Please enter a valid email address.",
      });
    }

    // Generate secure 6-digit OTP
    const otp = crypto.randomInt(100000, 1000000).toString();

    const otpHash = crypto
      .createHash("sha256")
      .update(otp)
      .digest("hex");

    const expiresAt = new Date(Date.now() + 5 * 60 * 1000);

    // Store visitor OTP separately from client registrations
    await db.promise().query(
      `INSERT INTO visitor_email_verifications
       (email, otp_hash, expires_at)
       VALUES (?, ?, ?)`,
      [email, otpHash, expiresAt]
    );

    await transporter.sendMail({
      from: `"Tere Haath Mein Meri Kaynat" <${process.env.EMAIL_USER}>`,
      to: email,
      subject: "Your Website Access Verification OTP",
      text: `Your verification OTP is ${otp}. It is valid for 5 minutes. Do not share it with anyone.`,
    });

    return res.status(200).json({
      success: true,
      message: "Visitor verification OTP sent successfully.",
    });

  } catch (error) {
    console.error("VISITOR OTP SEND ERROR:", error.code, error.message);

    return res.status(500).json({
      success: false,
      message: "Unable to send verification OTP.",
    });
  }
});


// VERIFY VISITOR OTP
router.post("/visitor/verify-otp", async (req, res) => {
  try {
    const email = String(req.body.email || "").trim().toLowerCase();
    const otp = String(req.body.otp || "");

    if (
      !/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email) ||
      !/^[0-9]{6}$/.test(otp)
    ) {
      return res.status(400).json({
        success: false,
        message: "Valid email and 6-digit OTP are required.",
      });
    }

    const [records] = await db.promise().query(
      `SELECT * FROM visitor_email_verifications
       WHERE email = ?
       AND verified_at IS NULL
       ORDER BY id DESC
       LIMIT 1`,
      [email]
    );

    if (records.length === 0) {
      return res.status(400).json({
        success: false,
        message: "OTP not found. Please request a new OTP.",
      });
    }

    const record = records[0];

    if (new Date(record.expires_at).getTime() <= Date.now()) {
      return res.status(400).json({
        success: false,
        message: "OTP expired. Please request a new OTP.",
      });
    }

    if (record.attempts >= 5) {
      return res.status(429).json({
        success: false,
        message: "Maximum OTP attempts reached. Request a new OTP.",
      });
    }

    const submittedHash = crypto
      .createHash("sha256")
      .update(otp)
      .digest("hex");

    if (submittedHash !== record.otp_hash) {
      await db.promise().query(
        `UPDATE visitor_email_verifications
         SET attempts = attempts + 1
         WHERE id = ?`,
        [record.id]
      );

      return res.status(400).json({
        success: false,
        message: "Incorrect OTP.",
      });
    }

    await db.promise().query(
      `UPDATE visitor_email_verifications
       SET verified_at = NOW()
       WHERE id = ?`,
      [record.id]
    );

    return res.status(200).json({
      success: true,
      message: "Visitor email verified successfully.",
    });

  } catch (error) {
    console.error("VISITOR OTP VERIFY ERROR:", error.code, error.message);

    return res.status(500).json({
      success: false,
      message: "Visitor email verification failed.",
    });
  }
});


// REGISTER CLIENT + SEND EMAIL OTP
router.post("/register", async (req, res) => {
  try {
    const { full_name, email, mobile, password } = req.body;

    if (!full_name || !email || !mobile || !password) {
      return res.status(400).json({
        success: false,
        message: "All fields are required.",
      });
    }

    const cleanName = full_name.trim();
    const cleanEmail = email.trim().toLowerCase();
    const cleanMobile = mobile.trim();

    if (cleanName.length < 2 || cleanName.length > 150) {
      return res.status(400).json({
        success: false,
        message: "Invalid full name.",
      });
    }

    if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(cleanEmail)) {
      return res.status(400).json({
        success: false,
        message: "Invalid email address.",
      });
    }

    if (!/^[0-9]{10,20}$/.test(cleanMobile)) {
      return res.status(400).json({
        success: false,
        message: "Invalid mobile number.",
      });
    }

    if (password.length < 8) {
      return res.status(400).json({
        success: false,
        message: "Password must be at least 8 characters.",
      });
    }

    const [existing] = await db.promise().query(
      "SELECT id FROM clients WHERE email = ? OR mobile = ? LIMIT 1",
      [cleanEmail, cleanMobile]
    );

    if (existing.length > 0) {
      return res.status(409).json({
        success: false,
        message: "Email or mobile number already registered.",
      });
    }

    const passwordHash = await bcrypt.hash(password, 12);

    const [result] = await db.promise().query(
      `INSERT INTO clients
       (full_name, email, mobile, password_hash, registration_status)
       VALUES (?, ?, ?, ?, 'pending')`,
      [cleanName, cleanEmail, cleanMobile, passwordHash]
    );

    const clientId = result.insertId;

    // Generate 6-digit OTP
    const otp = crypto.randomInt(100000, 1000000).toString();

    // Store only OTP hash
    const otpHash = crypto
      .createHash("sha256")
      .update(otp)
      .digest("hex");

    const expiresAt = new Date(Date.now() + 5 * 60 * 1000);

    await db.promise().query(
      `INSERT INTO email_otp_verifications
       (client_id, otp_hash, expires_at)
       VALUES (?, ?, ?)`,
      [clientId, otpHash, expiresAt]
    );

    // Send OTP email
    await transporter.sendMail({
      from: `"Tere Haath Mein Meri Kaynat" <${process.env.EMAIL_USER}>`,
      to: cleanEmail,
      subject: "Your Email Verification OTP",
      text: `Your OTP is ${otp}. It is valid for 5 minutes. Do not share it with anyone.`,
    });

    return res.status(201).json({
      success: true,
      message: "Registration successful. OTP sent to your email.",
      client: {
        id: clientId,
        full_name: cleanName,
        email: cleanEmail,
        registration_status: "pending",
      },
    });

  } catch (error) {
    console.error("REGISTRATION ERROR:", error.code, error.message);

    return res.status(500).json({
      success: false,
      message: "Registration or email delivery failed.",
    });
  }
});


// VERIFY EMAIL OTP
router.post("/verify-email", async (req, res) => {
  try {
    const { client_id, otp } = req.body;

    if (!client_id || !/^[0-9]{6}$/.test(String(otp || ""))) {
      return res.status(400).json({
        success: false,
        message: "Valid client ID and 6-digit OTP are required.",
      });
    }

    const [records] = await db.promise().query(
      `SELECT * FROM email_otp_verifications
       WHERE client_id = ?
       AND verified_at IS NULL
       ORDER BY id DESC
       LIMIT 1`,
      [client_id]
    );

    if (records.length === 0) {
      return res.status(400).json({
        success: false,
        message: "OTP not found. Please register again or request a new OTP.",
      });
    }

    const record = records[0];

    if (new Date(record.expires_at).getTime() <= Date.now()) {
      return res.status(400).json({
        success: false,
        message: "OTP expired. Please request a new OTP.",
      });
    }

    if (record.attempts >= 5) {
      return res.status(429).json({
        success: false,
        message: "Maximum OTP attempts reached.",
      });
    }

    const submittedHash = crypto
      .createHash("sha256")
      .update(String(otp))
      .digest("hex");

    if (submittedHash !== record.otp_hash) {
      await db.promise().query(
        "UPDATE email_otp_verifications SET attempts = attempts + 1 WHERE id = ?",
        [record.id]
      );

      return res.status(400).json({
        success: false,
        message: "Incorrect OTP.",
      });
    }

    await db.promise().query(
      "UPDATE email_otp_verifications SET verified_at = NOW() WHERE id = ?",
      [record.id]
    );

    await db.promise().query(
      "UPDATE clients SET registration_status = 'verified' WHERE id = ?",
      [client_id]
    );

    return res.json({
      success: true,
      message: "Email verified successfully!",
      registration_status: "verified",
    });

  } catch (error) {
    console.error("OTP VERIFY ERROR:", error.code, error.message);

    return res.status(500).json({
      success: false,
      message: "OTP verification failed.",
    });
  }
});



// ==========================================
// CLIENT LOGIN
// ==========================================

router.post("/login", async (req, res) => {
  try {
    const email = String(req.body.email || "").trim().toLowerCase();
    const password = String(req.body.password || "");

    if (!email || !password) {
      return res.status(400).json({
        success: false,
        message: "Email and password are required.",
      });
    }

    const [users] = await db.promise().query(
      `SELECT id, full_name, email, mobile,
              password_hash, registration_status
       FROM clients
       WHERE email = ?
       LIMIT 1`,
      [email]
    );

    if (users.length === 0) {
      return res.status(401).json({
        success: false,
        message: "Invalid email or password.",
      });
    }

    const user = users[0];

console.log("LOGIN DEBUG:", {
  emailFound: !!user.email,
  registrationStatus: user.registration_status,
  hashExists: !!user.password_hash,
  hashLength: user.password_hash?.length,
  passwordLength: password.length,
});

const passwordMatch = await bcrypt.compare(
  password,
  user.password_hash
);

console.log("PASSWORD MATCH:", passwordMatch);

    if (!passwordMatch) {
      return res.status(401).json({
        success: false,
        message: "Invalid email or password.",
      });
    }

    if (user.registration_status !== "verified") {
      return res.status(403).json({
        success: false,
        message: "Please verify your email before login.",
      });
    }

    if (!process.env.JWT_SECRET) {
      throw new Error("JWT_SECRET is missing in backend .env");
    }

    const token = jwt.sign(
      {
        id: user.id,
        email: user.email,
      },
      process.env.JWT_SECRET,
      { expiresIn: "7d" }
    );

    return res.status(200).json({
      success: true,
      message: "Login successful.",
      token,
      client: {
        id: user.id,
        full_name: user.full_name,
        email: user.email,
        mobile: user.mobile,
        registration_status: user.registration_status,
      },
    });

  } catch (error) {
    console.error("LOGIN ERROR:", error.message);

    return res.status(500).json({
      success: false,
      message: "Login failed. Please try again.",
    });
  }
});



module.exports = router;
