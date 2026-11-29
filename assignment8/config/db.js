const mongoose = require('mongoose');
async function connectDB() {
    await mongoose.connect(process.env.MONGO_URI || 'mongodb://127.0.0.1:27017', {
        dbName: process.env.DB_NAME || 'assignment8'
    });
    console.log('MongoDB connected');
}
module.exports = connectDB;
