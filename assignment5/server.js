require('dotenv').config({ path: require('path').join(__dirname, '.env'), quiet: true });
const mysql = require('mysql2/promise');
const { sequelize } = require('./models');
const app = require('./app');
async function start() {
    const connection = await mysql.createConnection({
        host: process.env.DB_HOST || '127.0.0.1', port: Number(process.env.DB_PORT || 3306),
        user: process.env.DB_USER || 'root', password: process.env.DB_PASSWORD || ''
    });
    try {
        await connection.query('CREATE DATABASE IF NOT EXISTS ??', [process.env.DB_NAME || 'seq_db']);
    } finally { await connection.end(); }
    await sequelize.sync();
    const port = Number(process.env.PORT || 3005);
    return app.listen(port, () => console.log(`Sequelize server running on port ${port}!`));
}
if (require.main === module) start().catch(error => { console.error(error.message); process.exit(1); });
module.exports = { start, app, sequelize };
