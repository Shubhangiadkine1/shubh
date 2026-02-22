const mongoose = require('mongoose');

const AccountSchema = new mongoose.Schema({
    accountNumber: {
        type: String,
        required: true,
        unique: true
    },
    accountType: {
        type: String,
        enum: ['savings', 'current'],
        default: 'savings',
        required: true
    },
    userId: {
        type: mongoose.Schema.Types.ObjectId,
        ref: 'User',
        required: true
    },
    balance: {
        type: Number,
        default: 0,
        min: 0
    },
    status: {
        type: String,
        enum: ['pending', 'active', 'suspended','closed'],
        default: 'pending'
    },
    currency: {
        type: String,
        default: 'INR'
    },
    dailyTransferLimit: {
        type: Number,
        default: 50000
    },
    createdAt: {
        type: Date,
        default: Date.now
    }
});

module.exports = mongoose.model('Account', AccountSchema);