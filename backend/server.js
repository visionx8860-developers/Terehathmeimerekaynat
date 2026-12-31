
const dotenv = require("dotenv");
dotenv.config();

const express = require("express");
const cors = require("cors");
const helmet = require("helmet");
const rateLimit = require("express-rate-limit");

const db = require("./db");
const authRoutes = require("./routes/auth");
const consentRoutes = require("./routes/consent");
const { transporter } = require("./config/mailer");

const app = express();

app.set("trust proxy", 1);

// 1. Allowed frontend domains
const allowedOrigins = [
  "http://localhost:5173",
  "http://127.0.0.1:5173",
  "https://terehaathmeinmerikaynat.com",
  "https://www.terehaathmeinmerikaynat.com",
  "https://terehaathmeinmerikaynat-drab.vercel.app"
];

console.log("ALLOWED CORS ORIGINS:", allowedOrigins);

// 2. CORS configuration
const corsOptions = {
  origin: function (origin, callback) {
    if (!origin || allowedOrigins.includes(origin)) {
      return callback(null, true);
    }

    console.error("CORS BLOCKED ORIGIN:", origin);
    return callback(new Error("Origin not allowed by CORS"));
  },

  methods: [
    "GET",
    "POST",
    "PUT",
    "PATCH",
    "DELETE",
    "OPTIONS"
  ],

  allowedHeaders: [
    "Content-Type",
    "Authorization",
    "Accept"
  ],

  credentials: true,
  optionsSuccessStatus: 204
};

// 3. CORS MUST BE FIRST
app.use(cors(corsOptions));

// Explicit OPTIONS preflight handling
app.options(/.*/, cors(corsOptions));

// 4. Security
app.use(helmet());

// 5. Parse JSON
app.use(express.json({ limit: "5mb" }));


// 4. Rate limiter - Before API routes
app.use(
  rateLimit({
    windowMs: 15 * 60 * 1000,
    limit: 100,
    message: {
      success: false,
      message: "Too many requests. Please try again later.",
    },
  })
);

// 5. Auth routes
app.use("/api/auth", authRoutes);

// 6. Consent routes
app.use("/api/consent", consentRoutes);

// 7. Email SMTP test
app.get("/api/email-test", async (req, res) => {
  try {
    await transporter.verify();

    res.json({
      success: true,
      message: "Email SMTP connection successful!",
    });
  } catch (error) {
    console.error("EMAIL ERROR:", error.message);

    res.status(500).json({
      success: false,
      message: "Email SMTP connection failed.",
    });
  }
});

// 7. Home API
app.get("/", (req, res) => {
  res.json({
    success: true,
    message: "Tere Haath Mein Meri Kaynat API is running!",
  });
});

// 8. Database health check
app.get("/api/health", (req, res) => {
  db.query("SELECT DATABASE() AS database_name", (error, results) => {
    if (error) {
      console.error("MYSQL ERROR:", error.code, error.message);

      return res.status(500).json({
        success: false,
        message: "Database connection failed",
        error: error.code,
      });
    }

    res.json({
      success: true,
      message: "Backend and MySQL connected successfully!",
      database: results[0].database_name,
    });
  });
});

// 9. Start server
const PORT = process.env.PORT || 5000;

app.listen(PORT, () => {
  console.log(`Backend running on port ${PORT}`);
});
