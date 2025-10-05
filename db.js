const mysql = require('mysql2/promise');

const pool = mysql.createPool({
    host: 'localhost',
    user: 'root',
    password: '',
    database: 'Calificaciones',
    port: 3307,
});

// const promisePool = pool.promise();

module.exports = pool;