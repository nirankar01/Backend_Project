
const mongoose = require('mongoose');
require('dotenv').config()

const connected_db = async () => {
    try {
        const mongoURL = process.env.MONGODB_URL;

        if (!mongoURL) {
            throw new Error('MONGODB_URL is missing. Check your .env file.');
        }

        await mongoose.connect(mongoURL);

        console.log('DB connection successfully');
    } catch (error) {
        console.error('DB Connection Error:', error.message);
    } 
};

module.exports = connected_db;
