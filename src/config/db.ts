
import mysql from 'mysql2/promise';

const dbConfig = {
    host: 'localhost',
    port:   3306,
    user: 'root',
    password: 'Amber8104!',
    database: 'bsit21',
    waitForConnections: true,
    connectionLimit: 10,
    queueLimit: 0,
};

const pool: mysql.Pool = mysql.createPool(dbConfig);

export default pool;
