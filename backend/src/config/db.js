// backend/src/config/db.js (temporary debug version)
const mongoose = require('mongoose');

async function connect(uri = process.env.MONGO_URI) {
    try {
        console.log('Attempting Mongo connection to:', uri);
        await mongoose.connect(uri, { useNewUrlParser: true, useUnifiedTopology: true });
        console.log('✅ MongoDB connected');
        console.log('Connected DB name:', mongoose.connection.name);
        console.log('Connected host:', mongoose.connection.host);
    } catch (err) {
        console.error('MongoDB connection error', err);
        process.exit(1);
    }
}

module.exports = { connect };
