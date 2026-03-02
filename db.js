const mysql = require('mysql2');

const pool = mysql.createPool({
  host: 'localhost',
  user: 'root',      
  password: '12345',
  database: 'sys', 
  waitForConnections: true,
  connectionLimit: 10
});

module.exports = pool.promise();