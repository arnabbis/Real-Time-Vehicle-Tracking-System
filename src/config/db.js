const mongoose = require("mongoose");
const mongodb_url = process.env.DB_URL || "mongodb+srv://amit_singh:kya_hal_hai_tere@cluster0.jpqo2bq.mongodb.net/REAL_TIME_VEHICLE_TRACKING"
let connection = null;

async function connectMongodb(){
    try{
        if (mongoose.connection.readyState === 1) {
            return mongoose.connection;
        }

        if (!connection) {
            connection = mongoose.connect(process.env.DB_URL, {
                maxPoolSize: 10,
                minPoolSize: 2,
                serverSelectionTimeoutMS: 5000
            });
        }

        await connection;

        console.log("MongoDB Connected Successfully");

        return mongoose.connection;

    }catch(err){
        connection = null;
        console.log("Error While Connecting Db...",err);
        throw err;
    }
}

module.exports = {connectMongodb}