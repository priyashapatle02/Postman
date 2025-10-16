require('dotenv').config();
const mysql = require('mysql2');

if (process.env.NODE_ENV === 'test') {
  console.log("Skipping DB connection for test environment");
  module.exports = {};
} else {
  const db = mysql.createPool({
    host: process.env.DB_HOST,
    user: process.env.DB_USER,
    password: process.env.DB_PASS,
    database: process.env.DB_NAME,
  });

  db.getConnection((err, connection) => {
    if (err) {
      console.error("DB Connection Failed:", err);
    } else {
      console.log("Connected to MySQL database!");
      connection.release();
    }
  });

  module.exports = db;
}
