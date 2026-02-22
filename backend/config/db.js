
const mongoose = require('mongoose');

const connectDB = async () => {
    try {
        const conn = await mongoose.connect(process.env.MONGO_URI);
        console.log(`Mongodb Connected Successfully`);
    } catch (error) {
        console.error(`Connection Faild: ${error.message}`);
        process.exit(1);
    }
}

module.exports = connectDB;