// backend/createAdmin.js
const mongoose = require('mongoose');
const bcrypt = require('bcryptjs');
require('dotenv').config();
const connectDB = require('./config/db');
// User Model (थेट इथेच डिफाईन करा)
const userSchema = new mongoose.Schema({
    name: String,
    email: String,
    password: String,
    role: { type: String, default: 'user' },
    profilePhoto: String,
    createdAt: { type: Date, default: Date.now }
});

const User = mongoose.model('User', userSchema);

async function createAdmin() {
    try {
        await connectDB();
        const adminData = {
            name: 'Admin User',
            email: 'admin@bank.com',
            password: 'Admin@123',
            role: 'admin',
            profilePhoto: 'https://i.postimg.cc/W30yHxsg/young-bearded-man-with-striped-shirt.jpg'
        };

        const existingAdmin = await User.findOne({ email: adminData.email });
        if (existingAdmin) {
            console.log('Admin already exists with email');
            console.log('Email:', adminData.email);
            console.log('Password:', adminData.password);
            process.exit(0);
        }

        const salt = await bcrypt.genSalt(10);
        const hashedPassword = await bcrypt.hash(adminData.password, salt);
        
        const admin = new User({
            ...adminData,
            password: hashedPassword
        });

        await admin.save();
        console.log('✅ अॅडमिन यशस्वीरित्या तयार झाला!');
        console.log('📧 Email:', adminData.email);
        console.log('🔑 Password:', adminData.password);
        
        process.exit(0);
    } catch (error) {
        console.error('❌ Error:', error);
        process.exit(1);
    }
}

createAdmin();