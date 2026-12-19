
const mysql = require("mysql2");

const db = mysql.createPool({
  host: process.env.DB_HOST || "localhost",
  port: Number(process.env.DB_PORT) || 3306,
  user: process.env.DB_USER || "root",
  password: process.env.DB_PASSWORD,
  database: process.env.DB_NAME,

  waitForConnections: true,
  connectionLimit: 10,
  queueLimit: 0,

  // MySQL 8 Authentication Fix
  ssl: false,
  enableKeepAlive: true,
  allowPublicKeyRetrieval: true
});

db.getConnection((err, connection) => {
  if (err) {
    console.error("MYSQL CONNECTION ERROR:", err.code, err.message);
    return;
  }

  console.log("MySQL Connected Successfully!");

  connection.release();
});

module.exports = db;
