const mongoose = require('mongoose');

const mongoURI = "mongodb+srv://himanshu12323930:12323930@cluster0.opt8bud.mongodb.net/";

const connectToMongo = async () => {
    try {
        await mongoose.connect(mongoURI);
        console.log("Connected to MongoDB successfully");
    } catch (error) {
        console.error("Error connecting to MongoDB:", error);
        
    }
};

module.exports = connectToMongo;
