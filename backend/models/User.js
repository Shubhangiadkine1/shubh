const mongoose = require('mongoose');
const bcrypt = require('bcryptjs');

const UserSchema = new mongoose.Schema({
    name: {
        type: String,
        required: [true, 'नाव आवश्यक आहे']
    },
    email: {
        type: String,
        required: [true, 'ईमेल आवश्यक आहे'],
        unique: true,
        lowercase: true,
        match: [/^\S+@\S+\.\S+$/, 'कृपया वैध ईमेल द्या']
    },
    password: {
        type: String,
        required: [true, 'पासवर्ड आवश्यक आहे'],
        minlength: 6,
        select: false // जेव्हा यूजर डेटा मागवाल तेव्हा पासवर्ड default ने येणार नाही.
    },
    aadharNumber: {
        type: String,
        unique: true,
        sparse: true 
    },
    panNumber: {
        type: String,
        unique: true,
        sparse: true
    },
    isAadharVerified: {
        type: Boolean,
        default: false
    },
     profilePhoto: {
        type: String, 
        default: ''
    },
    aadharPhoto: {
        type: String, 
        default: ''
    },
    panPhoto: {
        type: String, 
        default: ''
    },
    isPanVerified: {
        type: Boolean,
        default: false
    },
    role: {
        type: String,
        enum: ['user', 'admin'],
        default: 'user'
    },
    isApprovedByAdmin: {   // ADMIN ने यूजरला अप्रूव केले की नाही?
        type: Boolean,
        default: false
    },
    createdAt: {
        type: Date,
        default: Date.now
    }
});


UserSchema.methods.matchPassword = async function(enteredPassword) {
    return await bcrypt.compare(enteredPassword, this.password);
}

module.exports = mongoose.model('User', UserSchema);