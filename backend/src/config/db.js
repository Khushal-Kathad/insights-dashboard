const mongoose = require("mongoose");

async function connect(uri = process.env.MONGO_URI){
    console.log("MONGO_URI:", process.env.MONGO_URI);
    try {
        await mongoose.connect(uri , {useNewUrlParser: true, useUnifiedTopology: true});
        console.log("database is connected")
    } catch (err) {
        console.error("database connection error", err);
        process.exit(1);
    }
}


module.exports = {connect};