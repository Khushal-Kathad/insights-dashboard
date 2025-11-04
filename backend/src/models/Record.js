const mongoose = require('mongoose');

// flexible schema: accepts whatever fields are in JSON
const RecordSchema = new mongoose.Schema({}, { strict: false });

module.exports = mongoose.model('Record', RecordSchema);
