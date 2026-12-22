
const mysql = require("mysql2");

const databaseUrl = process.env.MYSQL_URL;

if (!databaseUrl) {
  throw new Error("MYSQL_URL environment variable is missing.");
}

const db = mysql.createPool(databaseUrl);

db.getConnection((err, connection) => {
  if (err) {
    console.error("MYSQL CONNECTION ERROR:", err.code, err.message);
    return;
  }

  console.log("Railway MySQL Connected Successfully!");

  connection.release();
});

module.exports = db;
