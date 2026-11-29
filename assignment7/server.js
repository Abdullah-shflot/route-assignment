require('dotenv').config({ path: require('path').join(__dirname, '.env'), quiet: true });
const { connectDB } = require('./config/db');
const app = require('./app');
async function start() {
    await connectDB();
    const port = Number(process.env.PORT || 3007);
    return app.listen(port, () => console.log(`Server running on port ${port}!`));
}
if (require.main === module) start().catch(error => { console.error(error.message); process.exit(1); });
module.exports = { start, app };
