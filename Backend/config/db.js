const mongoose = require('mongoose');

const connectDB = async (req, res) => {
    try {
        await mongoose.connect(process.env.MONGO_URI);
        console.log("MongoDB Connected Succesfully");
    } catch (error) {
        console.log("Error in Connecting MongoDB", error);
    }
}

module.exports = connectDB;