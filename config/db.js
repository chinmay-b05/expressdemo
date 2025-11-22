const mysql = require("mysql2/promise");
require("dotenv").config();
//pool->collection or group of already opened db connections
//creating connection pool
const pool = mysql.createPool({
  host: process.env.DB_HOST,
  user: process.env.DB_USER,
  password: process.env.DB_PASS,
  database: process.env.DB_NAME,
  waitForConnections: true,
  connectionLimit: 10,
});
//test connection
pool
  .getConnection()
  .then((conn) => {
    console.log("Connecton done successfully");
    conn.release(); //release connection back to pool
  })
  .catch((err) => {
    console.error("conection failed:", err.message);
  });
module.exports = pool;
