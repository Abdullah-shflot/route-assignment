const { MongoClient } = require('mongodb');
const client = new MongoClient(process.env.MONGO_URI || 'mongodb://127.0.0.1:27017');
let db;
async function connectDB() {
    await client.connect();
    db = client.db(process.env.DB_NAME || 'assignment7');
    console.log('MongoDB connected');
}
function getDB() { return db; }
module.exports = { connectDB, getDB, client };
