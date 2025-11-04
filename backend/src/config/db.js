const mongoose = require("mongoose");

async function connect(uri = process.env.MONGO_URI || 'mongodb://localhost:27017/insightsdb'){
    try {
        await mongoose.connect(uri , {useNewUrlParser: true, useUnifiedTopology: true});
        console.log("database is connected")
    } catch (err) {
        console.error("database connection error", err);
        process.exit(1);
    }
}


module.exports = {connect};