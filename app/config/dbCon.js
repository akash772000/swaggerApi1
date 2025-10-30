// MongoDb connection file
const mongoose = require('mongoose');
const Connection= async () => {
    try {
        const con= await mongoose.connect(process.env.MONGO_URL)
        if(con) console.log("MongoDB connected successfully");
        }
    catch (error) {
        console.log("MongoDB connection failed", error);
    }       
    
}

module.exports = Connection;