
const express = require("express");
const fs = require("fs");
const path = require("path");
const PDFDocument = require("pdfkit");

const db = require("../db");
const authMiddleware = require("../middleware/authMiddleware");
const { transporter } = require("../config/mailer");

const router = express.Router();

const FONT_PATH = path.join(
  __dirname,
  "../fonts/NotoSansDevanagari.ttf"
);

const PDF_DIR = path.join(__dirname, "../private/noc");

// Generate NOC PDF
function generateNOCPdf({ clientName, email, signatureName, consentDate }) {
  return new Promise((resolve, reject) => {
    const doc = new PDFDocument({
      size: "A4",
      margin: 50,
      bufferPages: true,
    });

    const chunks = [];

    doc.on("data", (chunk) => chunks.push(chunk));
    doc.on("end", () => resolve(Buffer.concat(chunks)));
    doc.on("error", reject);

    if (!fs.existsSync(FONT_PATH)) {
      return reject(new Error("Hindi font file not found."));
    }

    doc.registerFont("Hindi", FONT_PATH);
    doc.font("Hindi");

    doc.fontSize(20).text("NOC एवं सहमति पत्र", {
      align: "center",
    });

    doc.moveDown();

    doc.fontSize(11).text(`नाम: ${clientName}`);
    doc.text(`ईमेल: ${email}`);
    doc.text(`सहमति की तारीख: ${consentDate}`);

    doc.moveDown();

    doc.fontSize(14).text("सहमति एवं घोषणा");

    doc.moveDown();

    doc.fontSize(11).text(
      "मैं अपनी इच्छा से इस प्रक्रिया में भाग लेने और उपलब्ध कराई गई जानकारी को समझने के बाद सहमति प्रदान करता/करती हूँ।"
    );

    doc.moveDown();

    doc.text(
      "यह दस्तावेज़ अभी प्रारंभिक तकनीकी ड्राफ्ट है। इसे अंतिम कानूनी NOC मानने से पहले संस्था द्वारा स्वीकृत वास्तविक नियम एवं शर्तें इसमें जोड़ी जानी आवश्यक हैं।"
    );

    doc.moveDown(2);

    doc.fontSize(12).text("डिजिटल हस्ताक्षर:");

    doc.moveDown();

    doc.fontSize(14).text(signatureName);

    doc.moveDown();

    doc.fontSize(9).text(
      "यह दस्तावेज़ डिजिटल रूप में तैयार किया गया है।"
    );

    doc.end();
  });
}

// Submit consent and send NOC PDF
router.post("/submit", authMiddleware, async (req, res) => {
  let connection;
  let consentId;

  try {
    const {
      signatureName,
      signatureMode,
      signatureData,
      traineeObservation,
      generalConsent,
    } = req.body;

    const clientId = req.user.id;

    // Validate request
    if (!signatureName || !signatureName.trim()) {
      return res.status(400).json({
        success: false,
        message: "Signature name is required.",
      });
    }

    if (!["type", "draw"].includes(signatureMode)) {
      return res.status(400).json({
        success: false,
        message: "Invalid signature mode.",
      });
    }

    if (generalConsent !== true) {
      return res.status(400).json({
        success: false,
        message: "Please accept the consent before continuing.",
      });
    }

    if (!["yes", "no"].includes(traineeObservation)) {
      return res.status(400).json({
        success: false,
        message: "Please select trainee observation permission.",
      });
    }

    if (
      !signatureData ||
      typeof signatureData !== "string" ||
      signatureData.length > 1000000
    ) {
      return res.status(400).json({
        success: false,
        message: "Valid signature data is required.",
      });
    }

    // Get verified client
    const [clients] = await db.promise().query(
      `SELECT id, full_name, email
       FROM clients
       WHERE id = ? AND registration_status = 'verified'
       LIMIT 1`,
      [clientId]
    );

    if (!clients.length) {
      return res.status(403).json({
        success: false,
        message: "Verified client account not found.",
      });
    }

    const client = clients[0];

    // Check successful ₹100 registration payment
    const [payments] = await db.promise().query(
      `SELECT id
       FROM payment_records
       WHERE client_id = ?
         AND payment_type = 'registration'
         AND payment_status = 'success'
         AND amount = 100.00
       ORDER BY id DESC
       LIMIT 1`,
      [clientId]
    );

    if (!payments.length) {
      return res.status(403).json({
        success: false,
        message: "Please complete the ₹100 payment first.",
      });
    }

    // Find or create assessment
    connection = await db.promise().getConnection();
    await connection.beginTransaction();

    const [existingAssessments] = await connection.query(
      `SELECT id
       FROM assessments
       WHERE client_id = ?
       ORDER BY id DESC
       LIMIT 1
       FOR UPDATE`,
      [clientId]
    );

    let assessmentId;

    if (existingAssessments.length) {
      assessmentId = existingAssessments[0].id;
    } else {
      const [assessmentResult] = await connection.query(
        `INSERT INTO assessments (client_id, status)
         VALUES (?, 'draft')`,
        [clientId]
      );

      assessmentId = assessmentResult.insertId;
    }

    // Prevent duplicate consent
    const [existingConsent] = await connection.query(
      `SELECT id
       FROM consent_records
       WHERE assessment_id = ?
       LIMIT 1`,
      [assessmentId]
    );

    if (existingConsent.length) {
      await connection.rollback();

      return res.status(409).json({
        success: false,
        message: "Consent has already been submitted.",
      });
    }

    const [consentResult] = await connection.query(
      `INSERT INTO consent_records
       (
         client_id,
         assessment_id,
         consent_version,
         general_consent,
         trainee_observation,
         signature_name,
         signature_mode,
         signature_data,
         accepted_at,
         pdf_email_status
       )
       VALUES (?, ?, ?, ?, ?, ?, ?, ?, NOW(), 'pending')`,
      [
        clientId,
        assessmentId,
        "draft-v1",
        1,
        traineeObservation,
        signatureName.trim(),
        signatureMode,
        signatureData,
      ]
    );

    consentId = consentResult.insertId;

    await connection.commit();

    // Generate PDF
    const consentDate = new Date().toLocaleString("en-IN", {
      timeZone: "Asia/Kolkata",
    });

    const pdfBuffer = await generateNOCPdf({
      clientName: client.full_name,
      email: client.email,
      signatureName: signatureName.trim(),
      consentDate,
    });

    // Save PDF in private backend folder
    await fs.promises.mkdir(PDF_DIR, { recursive: true });

    const pdfFileName = `NOC-${clientId}-${consentId}.pdf`;
    const pdfPath = path.join(PDF_DIR, pdfFileName);

    await fs.promises.writeFile(pdfPath, pdfBuffer);

    // Email PDF to verified client
    await transporter.sendMail({
      from: `"Tere Haath Mein Meri Kaynat" <${process.env.EMAIL_USER}>`,
      to: client.email,
      subject: "Your NOC Consent Document",
      text: "Your NOC consent document is attached. Please keep it for your records.",
      attachments: [
        {
          filename: pdfFileName,
          content: pdfBuffer,
          contentType: "application/pdf",
        },
      ],
    });

    // Update email status after successful sending
    await db.promise().query(
      `UPDATE consent_records
       SET pdf_file_path = ?,
           pdf_email_status = 'sent',
           pdf_email_sent_at = NOW()
       WHERE id = ? AND client_id = ?`,
      [pdfPath, consentId, clientId]
    );

    return res.status(200).json({
      success: true,
      message: "NOC signed and emailed successfully.",
      assessmentId,
      consentId,
      assessmentUnlocked: true,
    });

  } catch (error) {
    console.error("CONSENT ERROR:", error);

    if (connection) {
      try {
        await connection.rollback();
      } catch (rollbackError) {
        console.error("ROLLBACK ERROR:", rollbackError.message);
      }
    }

    // Mark email failure if consent was already saved
    if (consentId) {
      try {
        await db.promise().query(
          `UPDATE consent_records
           SET pdf_email_status = 'failed'
           WHERE id = ?`,
          [consentId]
        );
      } catch (updateError) {
        console.error("CONSENT STATUS ERROR:", updateError.message);
      }
    }

    return res.status(500).json({
      success: false,
      message: "NOC processing failed. Please contact support.",
    });

  } finally {
    if (connection) {
      connection.release();
    }
  }
});

module.exports = router;
