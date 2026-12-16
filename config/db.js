
const mysql = require('mysql2/promise');
require('dotenv').config();

const requiredEnv = ['DB_HOST', 'DB_USER', 'DB_NAME'];
for (const key of requiredEnv) {
    if (!process.env[key]) {
        throw new Error(`Missing required environment variable: ${key}`);
    }
}

const pool = mysql.createPool({
    host: process.env.DB_HOST,
    user: process.env.DB_USER,
    password: process.env.DB_PASSWORD || '',
    database: process.env.DB_NAME,
    waitForConnections: true,
    connectionLimit: 10,
    queueLimit: 0,
});

pool.on('connection', (connection) => {
    console.log('MySQL: new connection established');
});

pool.on('release', (connection) => {
    console.log('MySQL: connection released');
});

pool.on('error', (err) => {
    console.error('MySQL pool error:', err.message);
});

async function testConnection() {
    let connection;
    try {
        connection = await pool.getConnection();
        await connection.query('SELECT 1');
        console.log('MySQL Connected Successfully!');
        return true;
    } catch (error) {
        console.error('Database Connection Failed:', error.message);
        throw error;
    } finally {
        if (connection) connection.release();
    }
}

module.exports = pool;
module.exports.testConnection = testConnection;
