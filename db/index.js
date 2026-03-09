const mysql = require('mysql2/promise');


const db = mysql.createPool({
  host: 'localhost',
  user: 'root',
  password: '0603@Wrt.com',
  database: 'my_db_01'
});

module.exports = db;